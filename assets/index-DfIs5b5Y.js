(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function $x(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Jd={exports:{}},Sa={},Qd={exports:{}},vt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x0;function n1(){if(x0)return vt;x0=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),v=Symbol.iterator;function g(U){return U===null||typeof U!="object"?null:(U=v&&U[v]||U["@@iterator"],typeof U=="function"?U:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,T={};function y(U,ie,De){this.props=U,this.context=ie,this.refs=T,this.updater=De||_}y.prototype.isReactComponent={},y.prototype.setState=function(U,ie){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,ie,"setState")},y.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function S(){}S.prototype=y.prototype;function w(U,ie,De){this.props=U,this.context=ie,this.refs=T,this.updater=De||_}var L=w.prototype=new S;L.constructor=w,E(L,y.prototype),L.isPureReactComponent=!0;var b=Array.isArray,D=Object.prototype.hasOwnProperty,N={current:null},M={key:!0,ref:!0,__self:!0,__source:!0};function C(U,ie,De){var re,ge={},Me=null,Fe=null;if(ie!=null)for(re in ie.ref!==void 0&&(Fe=ie.ref),ie.key!==void 0&&(Me=""+ie.key),ie)D.call(ie,re)&&!M.hasOwnProperty(re)&&(ge[re]=ie[re]);var ve=arguments.length-2;if(ve===1)ge.children=De;else if(1<ve){for(var Ve=Array(ve),Mt=0;Mt<ve;Mt++)Ve[Mt]=arguments[Mt+2];ge.children=Ve}if(U&&U.defaultProps)for(re in ve=U.defaultProps,ve)ge[re]===void 0&&(ge[re]=ve[re]);return{$$typeof:n,type:U,key:Me,ref:Fe,props:ge,_owner:N.current}}function z(U,ie){return{$$typeof:n,type:U.type,key:ie,ref:U.ref,props:U.props,_owner:U._owner}}function k(U){return typeof U=="object"&&U!==null&&U.$$typeof===n}function G(U){var ie={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(De){return ie[De]})}var $=/\/+/g;function le(U,ie){return typeof U=="object"&&U!==null&&U.key!=null?G(""+U.key):ie.toString(36)}function V(U,ie,De,re,ge){var Me=typeof U;(Me==="undefined"||Me==="boolean")&&(U=null);var Fe=!1;if(U===null)Fe=!0;else switch(Me){case"string":case"number":Fe=!0;break;case"object":switch(U.$$typeof){case n:case e:Fe=!0}}if(Fe)return Fe=U,ge=ge(Fe),U=re===""?"."+le(Fe,0):re,b(ge)?(De="",U!=null&&(De=U.replace($,"$&/")+"/"),V(ge,ie,De,"",function(Mt){return Mt})):ge!=null&&(k(ge)&&(ge=z(ge,De+(!ge.key||Fe&&Fe.key===ge.key?"":(""+ge.key).replace($,"$&/")+"/")+U)),ie.push(ge)),1;if(Fe=0,re=re===""?".":re+":",b(U))for(var ve=0;ve<U.length;ve++){Me=U[ve];var Ve=re+le(Me,ve);Fe+=V(Me,ie,De,Ve,ge)}else if(Ve=g(U),typeof Ve=="function")for(U=Ve.call(U),ve=0;!(Me=U.next()).done;)Me=Me.value,Ve=re+le(Me,ve++),Fe+=V(Me,ie,De,Ve,ge);else if(Me==="object")throw ie=String(U),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return Fe}function q(U,ie,De){if(U==null)return U;var re=[],ge=0;return V(U,re,"","",function(Me){return ie.call(De,Me,ge++)}),re}function ue(U){if(U._status===-1){var ie=U._result;ie=ie(),ie.then(function(De){(U._status===0||U._status===-1)&&(U._status=1,U._result=De)},function(De){(U._status===0||U._status===-1)&&(U._status=2,U._result=De)}),U._status===-1&&(U._status=0,U._result=ie)}if(U._status===1)return U._result.default;throw U._result}var j={current:null},J={transition:null},K={ReactCurrentDispatcher:j,ReactCurrentBatchConfig:J,ReactCurrentOwner:N};function Z(){throw Error("act(...) is not supported in production builds of React.")}return vt.Children={map:q,forEach:function(U,ie,De){q(U,function(){ie.apply(this,arguments)},De)},count:function(U){var ie=0;return q(U,function(){ie++}),ie},toArray:function(U){return q(U,function(ie){return ie})||[]},only:function(U){if(!k(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},vt.Component=y,vt.Fragment=t,vt.Profiler=o,vt.PureComponent=w,vt.StrictMode=r,vt.Suspense=f,vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=K,vt.act=Z,vt.cloneElement=function(U,ie,De){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var re=E({},U.props),ge=U.key,Me=U.ref,Fe=U._owner;if(ie!=null){if(ie.ref!==void 0&&(Me=ie.ref,Fe=N.current),ie.key!==void 0&&(ge=""+ie.key),U.type&&U.type.defaultProps)var ve=U.type.defaultProps;for(Ve in ie)D.call(ie,Ve)&&!M.hasOwnProperty(Ve)&&(re[Ve]=ie[Ve]===void 0&&ve!==void 0?ve[Ve]:ie[Ve])}var Ve=arguments.length-2;if(Ve===1)re.children=De;else if(1<Ve){ve=Array(Ve);for(var Mt=0;Mt<Ve;Mt++)ve[Mt]=arguments[Mt+2];re.children=ve}return{$$typeof:n,type:U.type,key:ge,ref:Me,props:re,_owner:Fe}},vt.createContext=function(U){return U={$$typeof:u,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:l,_context:U},U.Consumer=U},vt.createElement=C,vt.createFactory=function(U){var ie=C.bind(null,U);return ie.type=U,ie},vt.createRef=function(){return{current:null}},vt.forwardRef=function(U){return{$$typeof:d,render:U}},vt.isValidElement=k,vt.lazy=function(U){return{$$typeof:m,_payload:{_status:-1,_result:U},_init:ue}},vt.memo=function(U,ie){return{$$typeof:h,type:U,compare:ie===void 0?null:ie}},vt.startTransition=function(U){var ie=J.transition;J.transition={};try{U()}finally{J.transition=ie}},vt.unstable_act=Z,vt.useCallback=function(U,ie){return j.current.useCallback(U,ie)},vt.useContext=function(U){return j.current.useContext(U)},vt.useDebugValue=function(){},vt.useDeferredValue=function(U){return j.current.useDeferredValue(U)},vt.useEffect=function(U,ie){return j.current.useEffect(U,ie)},vt.useId=function(){return j.current.useId()},vt.useImperativeHandle=function(U,ie,De){return j.current.useImperativeHandle(U,ie,De)},vt.useInsertionEffect=function(U,ie){return j.current.useInsertionEffect(U,ie)},vt.useLayoutEffect=function(U,ie){return j.current.useLayoutEffect(U,ie)},vt.useMemo=function(U,ie){return j.current.useMemo(U,ie)},vt.useReducer=function(U,ie,De){return j.current.useReducer(U,ie,De)},vt.useRef=function(U){return j.current.useRef(U)},vt.useState=function(U){return j.current.useState(U)},vt.useSyncExternalStore=function(U,ie,De){return j.current.useSyncExternalStore(U,ie,De)},vt.useTransition=function(){return j.current.useTransition()},vt.version="18.3.1",vt}var _0;function tp(){return _0||(_0=1,Qd.exports=n1()),Qd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y0;function i1(){if(y0)return Sa;y0=1;var n=tp(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,f,h){var m,v={},g=null,_=null;h!==void 0&&(g=""+h),f.key!==void 0&&(g=""+f.key),f.ref!==void 0&&(_=f.ref);for(m in f)r.call(f,m)&&!l.hasOwnProperty(m)&&(v[m]=f[m]);if(d&&d.defaultProps)for(m in f=d.defaultProps,f)v[m]===void 0&&(v[m]=f[m]);return{$$typeof:e,type:d,key:g,ref:_,props:v,_owner:o.current}}return Sa.Fragment=t,Sa.jsx=u,Sa.jsxs=u,Sa}var S0;function r1(){return S0||(S0=1,Jd.exports=i1()),Jd.exports}var F=r1(),Te=tp();const Qr=$x(Te);var lu={},ef={exports:{}},Kn={},tf={exports:{}},nf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M0;function s1(){return M0||(M0=1,(function(n){function e(J,K){var Z=J.length;J.push(K);e:for(;0<Z;){var U=Z-1>>>1,ie=J[U];if(0<o(ie,K))J[U]=K,J[Z]=ie,Z=U;else break e}}function t(J){return J.length===0?null:J[0]}function r(J){if(J.length===0)return null;var K=J[0],Z=J.pop();if(Z!==K){J[0]=Z;e:for(var U=0,ie=J.length,De=ie>>>1;U<De;){var re=2*(U+1)-1,ge=J[re],Me=re+1,Fe=J[Me];if(0>o(ge,Z))Me<ie&&0>o(Fe,ge)?(J[U]=Fe,J[Me]=Z,U=Me):(J[U]=ge,J[re]=Z,U=re);else if(Me<ie&&0>o(Fe,Z))J[U]=Fe,J[Me]=Z,U=Me;else break e}}return K}function o(J,K){var Z=J.sortIndex-K.sortIndex;return Z!==0?Z:J.id-K.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;n.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();n.unstable_now=function(){return u.now()-d}}var f=[],h=[],m=1,v=null,g=3,_=!1,E=!1,T=!1,y=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(J){for(var K=t(h);K!==null;){if(K.callback===null)r(h);else if(K.startTime<=J)r(h),K.sortIndex=K.expirationTime,e(f,K);else break;K=t(h)}}function b(J){if(T=!1,L(J),!E)if(t(f)!==null)E=!0,ue(D);else{var K=t(h);K!==null&&j(b,K.startTime-J)}}function D(J,K){E=!1,T&&(T=!1,S(C),C=-1),_=!0;var Z=g;try{for(L(K),v=t(f);v!==null&&(!(v.expirationTime>K)||J&&!G());){var U=v.callback;if(typeof U=="function"){v.callback=null,g=v.priorityLevel;var ie=U(v.expirationTime<=K);K=n.unstable_now(),typeof ie=="function"?v.callback=ie:v===t(f)&&r(f),L(K)}else r(f);v=t(f)}if(v!==null)var De=!0;else{var re=t(h);re!==null&&j(b,re.startTime-K),De=!1}return De}finally{v=null,g=Z,_=!1}}var N=!1,M=null,C=-1,z=5,k=-1;function G(){return!(n.unstable_now()-k<z)}function $(){if(M!==null){var J=n.unstable_now();k=J;var K=!0;try{K=M(!0,J)}finally{K?le():(N=!1,M=null)}}else N=!1}var le;if(typeof w=="function")le=function(){w($)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,q=V.port2;V.port1.onmessage=$,le=function(){q.postMessage(null)}}else le=function(){y($,0)};function ue(J){M=J,N||(N=!0,le())}function j(J,K){C=y(function(){J(n.unstable_now())},K)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(J){J.callback=null},n.unstable_continueExecution=function(){E||_||(E=!0,ue(D))},n.unstable_forceFrameRate=function(J){0>J||125<J?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<J?Math.floor(1e3/J):5},n.unstable_getCurrentPriorityLevel=function(){return g},n.unstable_getFirstCallbackNode=function(){return t(f)},n.unstable_next=function(J){switch(g){case 1:case 2:case 3:var K=3;break;default:K=g}var Z=g;g=K;try{return J()}finally{g=Z}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(J,K){switch(J){case 1:case 2:case 3:case 4:case 5:break;default:J=3}var Z=g;g=J;try{return K()}finally{g=Z}},n.unstable_scheduleCallback=function(J,K,Z){var U=n.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?U+Z:U):Z=U,J){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=Z+ie,J={id:m++,callback:K,priorityLevel:J,startTime:Z,expirationTime:ie,sortIndex:-1},Z>U?(J.sortIndex=Z,e(h,J),t(f)===null&&J===t(h)&&(T?(S(C),C=-1):T=!0,j(b,Z-U))):(J.sortIndex=ie,e(f,J),E||_||(E=!0,ue(D))),J},n.unstable_shouldYield=G,n.unstable_wrapCallback=function(J){var K=g;return function(){var Z=g;g=K;try{return J.apply(this,arguments)}finally{g=Z}}}})(nf)),nf}var E0;function o1(){return E0||(E0=1,tf.exports=s1()),tf.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T0;function a1(){if(T0)return Kn;T0=1;var n=tp(),e=o1();function t(i){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+i,a=1;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(i,s){u(i,s),u(i+"Capture",s)}function u(i,s){for(o[i]=s,i=0;i<s.length;i++)r.add(s[i])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},v={};function g(i){return f.call(v,i)?!0:f.call(m,i)?!1:h.test(i)?v[i]=!0:(m[i]=!0,!1)}function _(i,s,a,c){if(a!==null&&a.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function E(i,s,a,c){if(s===null||typeof s>"u"||_(i,s,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function T(i,s,a,c,p,x,A){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=c,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=i,this.type=s,this.sanitizeURL=x,this.removeEmptyString=A}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){y[i]=new T(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var s=i[0];y[s]=new T(s,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){y[i]=new T(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){y[i]=new T(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){y[i]=new T(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){y[i]=new T(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){y[i]=new T(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){y[i]=new T(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){y[i]=new T(i,5,!1,i.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function w(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var s=i.replace(S,w);y[s]=new T(s,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var s=i.replace(S,w);y[s]=new T(s,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var s=i.replace(S,w);y[s]=new T(s,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){y[i]=new T(i,1,!1,i.toLowerCase(),null,!1,!1)}),y.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){y[i]=new T(i,1,!1,i.toLowerCase(),null,!0,!0)});function L(i,s,a,c){var p=y.hasOwnProperty(s)?y[s]:null;(p!==null?p.type!==0:c||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(E(s,a,p,c)&&(a=null),c||p===null?g(s)&&(a===null?i.removeAttribute(s):i.setAttribute(s,""+a)):p.mustUseProperty?i[p.propertyName]=a===null?p.type===3?!1:"":a:(s=p.attributeName,c=p.attributeNamespace,a===null?i.removeAttribute(s):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,c?i.setAttributeNS(c,s,a):i.setAttribute(s,a))))}var b=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,D=Symbol.for("react.element"),N=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),z=Symbol.for("react.profiler"),k=Symbol.for("react.provider"),G=Symbol.for("react.context"),$=Symbol.for("react.forward_ref"),le=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),q=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),j=Symbol.for("react.offscreen"),J=Symbol.iterator;function K(i){return i===null||typeof i!="object"?null:(i=J&&i[J]||i["@@iterator"],typeof i=="function"?i:null)}var Z=Object.assign,U;function ie(i){if(U===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);U=s&&s[1]||""}return`
`+U+i}var De=!1;function re(i,s){if(!i||De)return"";De=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(ce){var c=ce}Reflect.construct(i,[],s)}else{try{s.call()}catch(ce){c=ce}i.call(s.prototype)}else{try{throw Error()}catch(ce){c=ce}i()}}catch(ce){if(ce&&c&&typeof ce.stack=="string"){for(var p=ce.stack.split(`
`),x=c.stack.split(`
`),A=p.length-1,O=x.length-1;1<=A&&0<=O&&p[A]!==x[O];)O--;for(;1<=A&&0<=O;A--,O--)if(p[A]!==x[O]){if(A!==1||O!==1)do if(A--,O--,0>O||p[A]!==x[O]){var W=`
`+p[A].replace(" at new "," at ");return i.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",i.displayName)),W}while(1<=A&&0<=O);break}}}finally{De=!1,Error.prepareStackTrace=a}return(i=i?i.displayName||i.name:"")?ie(i):""}function ge(i){switch(i.tag){case 5:return ie(i.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return i=re(i.type,!1),i;case 11:return i=re(i.type.render,!1),i;case 1:return i=re(i.type,!0),i;default:return""}}function Me(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case M:return"Fragment";case N:return"Portal";case z:return"Profiler";case C:return"StrictMode";case le:return"Suspense";case V:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case G:return(i.displayName||"Context")+".Consumer";case k:return(i._context.displayName||"Context")+".Provider";case $:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case q:return s=i.displayName||null,s!==null?s:Me(i.type)||"Memo";case ue:s=i._payload,i=i._init;try{return Me(i(s))}catch{}}return null}function Fe(i){var s=i.type;switch(i.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=s.render,i=i.displayName||i.name||"",s.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(s);case 8:return s===C?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function ve(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function Ve(i){var s=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function Mt(i){var s=Ve(i)?"checked":"value",a=Object.getOwnPropertyDescriptor(i.constructor.prototype,s),c=""+i[s];if(!i.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,x=a.set;return Object.defineProperty(i,s,{configurable:!0,get:function(){return p.call(this)},set:function(A){c=""+A,x.call(this,A)}}),Object.defineProperty(i,s,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(A){c=""+A},stopTracking:function(){i._valueTracker=null,delete i[s]}}}}function et(i){i._valueTracker||(i._valueTracker=Mt(i))}function Tt(i){if(!i)return!1;var s=i._valueTracker;if(!s)return!0;var a=s.getValue(),c="";return i&&(c=Ve(i)?i.checked?"true":"false":i.value),i=c,i!==a?(s.setValue(i),!0):!1}function wt(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function pt(i,s){var a=s.checked;return Z({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??i._wrapperState.initialChecked})}function on(i,s){var a=s.defaultValue==null?"":s.defaultValue,c=s.checked!=null?s.checked:s.defaultChecked;a=ve(s.value!=null?s.value:a),i._wrapperState={initialChecked:c,initialValue:a,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function Zt(i,s){s=s.checked,s!=null&&L(i,"checked",s,!1)}function gn(i,s){Zt(i,s);var a=ve(s.value),c=s.type;if(a!=null)c==="number"?(a===0&&i.value===""||i.value!=a)&&(i.value=""+a):i.value!==""+a&&(i.value=""+a);else if(c==="submit"||c==="reset"){i.removeAttribute("value");return}s.hasOwnProperty("value")?Wn(i,s.type,a):s.hasOwnProperty("defaultValue")&&Wn(i,s.type,ve(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(i.defaultChecked=!!s.defaultChecked)}function Ft(i,s,a){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var c=s.type;if(!(c!=="submit"&&c!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+i._wrapperState.initialValue,a||s===i.value||(i.value=s),i.defaultValue=s}a=i.name,a!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,a!==""&&(i.name=a)}function Wn(i,s,a){(s!=="number"||wt(i.ownerDocument)!==i)&&(a==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+a&&(i.defaultValue=""+a))}var Vt=Array.isArray;function un(i,s,a,c){if(i=i.options,s){s={};for(var p=0;p<a.length;p++)s["$"+a[p]]=!0;for(a=0;a<i.length;a++)p=s.hasOwnProperty("$"+i[a].value),i[a].selected!==p&&(i[a].selected=p),p&&c&&(i[a].defaultSelected=!0)}else{for(a=""+ve(a),s=null,p=0;p<i.length;p++){if(i[p].value===a){i[p].selected=!0,c&&(i[p].defaultSelected=!0);return}s!==null||i[p].disabled||(s=i[p])}s!==null&&(s.selected=!0)}}function bn(i,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return Z({},s,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function kn(i,s){var a=s.value;if(a==null){if(a=s.children,s=s.defaultValue,a!=null){if(s!=null)throw Error(t(92));if(Vt(a)){if(1<a.length)throw Error(t(93));a=a[0]}s=a}s==null&&(s=""),a=s}i._wrapperState={initialValue:ve(a)}}function Y(i,s){var a=ve(s.value),c=ve(s.defaultValue);a!=null&&(a=""+a,a!==i.value&&(i.value=a),s.defaultValue==null&&i.defaultValue!==a&&(i.defaultValue=a)),c!=null&&(i.defaultValue=""+c)}function Bn(i){var s=i.textContent;s===i._wrapperState.initialValue&&s!==""&&s!==null&&(i.value=s)}function Nt(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Dt(i,s){return i==null||i==="http://www.w3.org/1999/xhtml"?Nt(s):i==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var Ie,Jt=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,a,c,p){MSApp.execUnsafeLocalFunction(function(){return i(s,a,c,p)})}:i})(function(i,s){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=s;else{for(Ie=Ie||document.createElement("div"),Ie.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=Ie.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;s.firstChild;)i.appendChild(s.firstChild)}});function Qe(i,s){if(s){var a=i.firstChild;if(a&&a===i.lastChild&&a.nodeType===3){a.nodeValue=s;return}}i.textContent=s}var it={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},I=["Webkit","ms","Moz","O"];Object.keys(it).forEach(function(i){I.forEach(function(s){s=s+i.charAt(0).toUpperCase()+i.substring(1),it[s]=it[i]})});function R(i,s,a){return s==null||typeof s=="boolean"||s===""?"":a||typeof s!="number"||s===0||it.hasOwnProperty(i)&&it[i]?(""+s).trim():s+"px"}function te(i,s){i=i.style;for(var a in s)if(s.hasOwnProperty(a)){var c=a.indexOf("--")===0,p=R(a,s[a],c);a==="float"&&(a="cssFloat"),c?i.setProperty(a,p):i[a]=p}}var Se=Z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function me(i,s){if(s){if(Se[i]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function Ce(i,s){if(i.indexOf("-")===-1)return typeof s.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Le=null;function fe(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var he=null,Ae=null,B=null;function pe(i){if(i=oa(i)){if(typeof he!="function")throw Error(t(280));var s=i.stateNode;s&&(s=El(s),he(i.stateNode,i.type,s))}}function de(i){Ae?B?B.push(i):B=[i]:Ae=i}function Pe(){if(Ae){var i=Ae,s=B;if(B=Ae=null,pe(i),s)for(i=0;i<s.length;i++)pe(s[i])}}function we(i,s){return i(s)}function be(){}var $e=!1;function dt(i,s,a){if($e)return i(s,a);$e=!0;try{return we(i,s,a)}finally{$e=!1,(Ae!==null||B!==null)&&(be(),Pe())}}function ye(i,s){var a=i.stateNode;if(a===null)return null;var c=El(a);if(c===null)return null;a=c[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(i=i.type,c=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!c;break e;default:i=!1}if(i)return null;if(a&&typeof a!="function")throw Error(t(231,s,typeof a));return a}var Je=!1;if(d)try{var ot={};Object.defineProperty(ot,"passive",{get:function(){Je=!0}}),window.addEventListener("test",ot,ot),window.removeEventListener("test",ot,ot)}catch{Je=!1}function ke(i,s,a,c,p,x,A,O,W){var ce=Array.prototype.slice.call(arguments,3);try{s.apply(a,ce)}catch(_e){this.onError(_e)}}var yt=!1,jt=null,ei=!1,Ls=null,zo={onError:function(i){yt=!0,jt=i}};function Mc(i,s,a,c,p,x,A,O,W){yt=!1,jt=null,ke.apply(zo,arguments)}function rl(i,s,a,c,p,x,A,O,W){if(Mc.apply(this,arguments),yt){if(yt){var ce=jt;yt=!1,jt=null}else throw Error(t(198));ei||(ei=!0,Ls=ce)}}function ki(i){var s=i,a=i;if(i.alternate)for(;s.return;)s=s.return;else{i=s;do s=i,(s.flags&4098)!==0&&(a=s.return),i=s.return;while(i)}return s.tag===3?a:null}function Bi(i){if(i.tag===13){var s=i.memoizedState;if(s===null&&(i=i.alternate,i!==null&&(s=i.memoizedState)),s!==null)return s.dehydrated}return null}function Ds(i){if(ki(i)!==i)throw Error(t(188))}function sl(i){var s=i.alternate;if(!s){if(s=ki(i),s===null)throw Error(t(188));return s!==i?null:i}for(var a=i,c=s;;){var p=a.return;if(p===null)break;var x=p.alternate;if(x===null){if(c=p.return,c!==null){a=c;continue}break}if(p.child===x.child){for(x=p.child;x;){if(x===a)return Ds(p),i;if(x===c)return Ds(p),s;x=x.sibling}throw Error(t(188))}if(a.return!==c.return)a=p,c=x;else{for(var A=!1,O=p.child;O;){if(O===a){A=!0,a=p,c=x;break}if(O===c){A=!0,c=p,a=x;break}O=O.sibling}if(!A){for(O=x.child;O;){if(O===a){A=!0,a=x,c=p;break}if(O===c){A=!0,c=x,a=p;break}O=O.sibling}if(!A)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?i:s}function Vo(i){return i=sl(i),i!==null?rs(i):null}function rs(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var s=rs(i);if(s!==null)return s;i=i.sibling}return null}var Ho=e.unstable_scheduleCallback,Go=e.unstable_cancelCallback,ss=e.unstable_shouldYield,Ec=e.unstable_requestPaint,Ht=e.unstable_now,ol=e.unstable_getCurrentPriorityLevel,Wo=e.unstable_ImmediatePriority,al=e.unstable_UserBlockingPriority,Ns=e.unstable_NormalPriority,ll=e.unstable_LowPriority,P=e.unstable_IdlePriority,H=null,oe=null;function ee(i){if(oe&&typeof oe.onCommitFiberRoot=="function")try{oe.onCommitFiberRoot(H,i,void 0,(i.current.flags&128)===128)}catch{}}var Q=Math.clz32?Math.clz32:Ne,Ue=Math.log,He=Math.LN2;function Ne(i){return i>>>=0,i===0?32:31-(Ue(i)/He|0)|0}var Oe=64,We=4194304;function rt(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function ht(i,s){var a=i.pendingLanes;if(a===0)return 0;var c=0,p=i.suspendedLanes,x=i.pingedLanes,A=a&268435455;if(A!==0){var O=A&~p;O!==0?c=rt(O):(x&=A,x!==0&&(c=rt(x)))}else A=a&~p,A!==0?c=rt(A):x!==0&&(c=rt(x));if(c===0)return 0;if(s!==0&&s!==c&&(s&p)===0&&(p=c&-c,x=s&-s,p>=x||p===16&&(x&4194240)!==0))return s;if((c&4)!==0&&(c|=a&16),s=i.entangledLanes,s!==0)for(i=i.entanglements,s&=c;0<s;)a=31-Q(s),p=1<<a,c|=i[a],s&=~p;return c}function Xe(i,s){switch(i){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gt(i,s){for(var a=i.suspendedLanes,c=i.pingedLanes,p=i.expirationTimes,x=i.pendingLanes;0<x;){var A=31-Q(x),O=1<<A,W=p[A];W===-1?((O&a)===0||(O&c)!==0)&&(p[A]=Xe(O,s)):W<=s&&(i.expiredLanes|=O),x&=~O}}function Gt(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function Pt(){var i=Oe;return Oe<<=1,(Oe&4194240)===0&&(Oe=64),i}function Ct(i){for(var s=[],a=0;31>a;a++)s.push(i);return s}function Qt(i,s,a){i.pendingLanes|=s,s!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,s=31-Q(s),i[s]=a}function je(i,s){var a=i.pendingLanes&~s;i.pendingLanes=s,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=s,i.mutableReadLanes&=s,i.entangledLanes&=s,s=i.entanglements;var c=i.eventTimes;for(i=i.expirationTimes;0<a;){var p=31-Q(a),x=1<<p;s[p]=0,c[p]=-1,i[p]=-1,a&=~x}}function cn(i,s){var a=i.entangledLanes|=s;for(i=i.entanglements;a;){var c=31-Q(a),p=1<<c;p&s|i[c]&s&&(i[c]|=s),a&=~p}}var Ke=0;function zi(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var dn,wr,Ti,Vi,xt,nn=!1,Pn=[],At=null,It=null,vn=null,Ar=new Map,Xo=new Map,Rr=[],TS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function tm(i,s){switch(i){case"focusin":case"focusout":At=null;break;case"dragenter":case"dragleave":It=null;break;case"mouseover":case"mouseout":vn=null;break;case"pointerover":case"pointerout":Ar.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xo.delete(s.pointerId)}}function jo(i,s,a,c,p,x){return i===null||i.nativeEvent!==x?(i={blockedOn:s,domEventName:a,eventSystemFlags:c,nativeEvent:x,targetContainers:[p]},s!==null&&(s=oa(s),s!==null&&wr(s)),i):(i.eventSystemFlags|=c,s=i.targetContainers,p!==null&&s.indexOf(p)===-1&&s.push(p),i)}function wS(i,s,a,c,p){switch(s){case"focusin":return At=jo(At,i,s,a,c,p),!0;case"dragenter":return It=jo(It,i,s,a,c,p),!0;case"mouseover":return vn=jo(vn,i,s,a,c,p),!0;case"pointerover":var x=p.pointerId;return Ar.set(x,jo(Ar.get(x)||null,i,s,a,c,p)),!0;case"gotpointercapture":return x=p.pointerId,Xo.set(x,jo(Xo.get(x)||null,i,s,a,c,p)),!0}return!1}function nm(i){var s=os(i.target);if(s!==null){var a=ki(s);if(a!==null){if(s=a.tag,s===13){if(s=Bi(a),s!==null){i.blockedOn=s,xt(i.priority,function(){Ti(a)});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){i.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}i.blockedOn=null}function ul(i){if(i.blockedOn!==null)return!1;for(var s=i.targetContainers;0<s.length;){var a=wc(i.domEventName,i.eventSystemFlags,s[0],i.nativeEvent);if(a===null){a=i.nativeEvent;var c=new a.constructor(a.type,a);Le=c,a.target.dispatchEvent(c),Le=null}else return s=oa(a),s!==null&&wr(s),i.blockedOn=a,!1;s.shift()}return!0}function im(i,s,a){ul(i)&&a.delete(s)}function AS(){nn=!1,At!==null&&ul(At)&&(At=null),It!==null&&ul(It)&&(It=null),vn!==null&&ul(vn)&&(vn=null),Ar.forEach(im),Xo.forEach(im)}function Yo(i,s){i.blockedOn===s&&(i.blockedOn=null,nn||(nn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,AS)))}function qo(i){function s(p){return Yo(p,i)}if(0<Pn.length){Yo(Pn[0],i);for(var a=1;a<Pn.length;a++){var c=Pn[a];c.blockedOn===i&&(c.blockedOn=null)}}for(At!==null&&Yo(At,i),It!==null&&Yo(It,i),vn!==null&&Yo(vn,i),Ar.forEach(s),Xo.forEach(s),a=0;a<Rr.length;a++)c=Rr[a],c.blockedOn===i&&(c.blockedOn=null);for(;0<Rr.length&&(a=Rr[0],a.blockedOn===null);)nm(a),a.blockedOn===null&&Rr.shift()}var Is=b.ReactCurrentBatchConfig,cl=!0;function RS(i,s,a,c){var p=Ke,x=Is.transition;Is.transition=null;try{Ke=1,Tc(i,s,a,c)}finally{Ke=p,Is.transition=x}}function CS(i,s,a,c){var p=Ke,x=Is.transition;Is.transition=null;try{Ke=4,Tc(i,s,a,c)}finally{Ke=p,Is.transition=x}}function Tc(i,s,a,c){if(cl){var p=wc(i,s,a,c);if(p===null)Hc(i,s,c,dl,a),tm(i,c);else if(wS(p,i,s,a,c))c.stopPropagation();else if(tm(i,c),s&4&&-1<TS.indexOf(i)){for(;p!==null;){var x=oa(p);if(x!==null&&dn(x),x=wc(i,s,a,c),x===null&&Hc(i,s,c,dl,a),x===p)break;p=x}p!==null&&c.stopPropagation()}else Hc(i,s,c,null,a)}}var dl=null;function wc(i,s,a,c){if(dl=null,i=fe(c),i=os(i),i!==null)if(s=ki(i),s===null)i=null;else if(a=s.tag,a===13){if(i=Bi(s),i!==null)return i;i=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;i=null}else s!==i&&(i=null);return dl=i,null}function rm(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ol()){case Wo:return 1;case al:return 4;case Ns:case ll:return 16;case P:return 536870912;default:return 16}default:return 16}}var Cr=null,Ac=null,fl=null;function sm(){if(fl)return fl;var i,s=Ac,a=s.length,c,p="value"in Cr?Cr.value:Cr.textContent,x=p.length;for(i=0;i<a&&s[i]===p[i];i++);var A=a-i;for(c=1;c<=A&&s[a-c]===p[x-c];c++);return fl=p.slice(i,1<c?1-c:void 0)}function hl(i){var s=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&s===13&&(i=13)):i=s,i===10&&(i=13),32<=i||i===13?i:0}function pl(){return!0}function om(){return!1}function ti(i){function s(a,c,p,x,A){this._reactName=a,this._targetInst=p,this.type=c,this.nativeEvent=x,this.target=A,this.currentTarget=null;for(var O in i)i.hasOwnProperty(O)&&(a=i[O],this[O]=a?a(x):x[O]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?pl:om,this.isPropagationStopped=om,this}return Z(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=pl)},persist:function(){},isPersistent:pl}),s}var Us={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rc=ti(Us),$o=Z({},Us,{view:0,detail:0}),bS=ti($o),Cc,bc,Ko,ml=Z({},$o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Lc,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Ko&&(Ko&&i.type==="mousemove"?(Cc=i.screenX-Ko.screenX,bc=i.screenY-Ko.screenY):bc=Cc=0,Ko=i),Cc)},movementY:function(i){return"movementY"in i?i.movementY:bc}}),am=ti(ml),PS=Z({},ml,{dataTransfer:0}),LS=ti(PS),DS=Z({},$o,{relatedTarget:0}),Pc=ti(DS),NS=Z({},Us,{animationName:0,elapsedTime:0,pseudoElement:0}),IS=ti(NS),US=Z({},Us,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),FS=ti(US),OS=Z({},Us,{data:0}),lm=ti(OS),kS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},BS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function VS(i){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(i):(i=zS[i])?!!s[i]:!1}function Lc(){return VS}var HS=Z({},$o,{key:function(i){if(i.key){var s=kS[i.key]||i.key;if(s!=="Unidentified")return s}return i.type==="keypress"?(i=hl(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?BS[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Lc,charCode:function(i){return i.type==="keypress"?hl(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?hl(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),GS=ti(HS),WS=Z({},ml,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),um=ti(WS),XS=Z({},$o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Lc}),jS=ti(XS),YS=Z({},Us,{propertyName:0,elapsedTime:0,pseudoElement:0}),qS=ti(YS),$S=Z({},ml,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),KS=ti($S),ZS=[9,13,27,32],Dc=d&&"CompositionEvent"in window,Zo=null;d&&"documentMode"in document&&(Zo=document.documentMode);var JS=d&&"TextEvent"in window&&!Zo,cm=d&&(!Dc||Zo&&8<Zo&&11>=Zo),dm=" ",fm=!1;function hm(i,s){switch(i){case"keyup":return ZS.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pm(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var Fs=!1;function QS(i,s){switch(i){case"compositionend":return pm(s);case"keypress":return s.which!==32?null:(fm=!0,dm);case"textInput":return i=s.data,i===dm&&fm?null:i;default:return null}}function eM(i,s){if(Fs)return i==="compositionend"||!Dc&&hm(i,s)?(i=sm(),fl=Ac=Cr=null,Fs=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return cm&&s.locale!=="ko"?null:s.data;default:return null}}var tM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mm(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s==="input"?!!tM[i.type]:s==="textarea"}function gm(i,s,a,c){de(c),s=yl(s,"onChange"),0<s.length&&(a=new Rc("onChange","change",null,a,c),i.push({event:a,listeners:s}))}var Jo=null,Qo=null;function nM(i){Im(i,0)}function gl(i){var s=Vs(i);if(Tt(s))return i}function iM(i,s){if(i==="change")return s}var vm=!1;if(d){var Nc;if(d){var Ic="oninput"in document;if(!Ic){var xm=document.createElement("div");xm.setAttribute("oninput","return;"),Ic=typeof xm.oninput=="function"}Nc=Ic}else Nc=!1;vm=Nc&&(!document.documentMode||9<document.documentMode)}function _m(){Jo&&(Jo.detachEvent("onpropertychange",ym),Qo=Jo=null)}function ym(i){if(i.propertyName==="value"&&gl(Qo)){var s=[];gm(s,Qo,i,fe(i)),dt(nM,s)}}function rM(i,s,a){i==="focusin"?(_m(),Jo=s,Qo=a,Jo.attachEvent("onpropertychange",ym)):i==="focusout"&&_m()}function sM(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return gl(Qo)}function oM(i,s){if(i==="click")return gl(s)}function aM(i,s){if(i==="input"||i==="change")return gl(s)}function lM(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}var wi=typeof Object.is=="function"?Object.is:lM;function ea(i,s){if(wi(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var a=Object.keys(i),c=Object.keys(s);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var p=a[c];if(!f.call(s,p)||!wi(i[p],s[p]))return!1}return!0}function Sm(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function Mm(i,s){var a=Sm(i);i=0;for(var c;a;){if(a.nodeType===3){if(c=i+a.textContent.length,i<=s&&c>=s)return{node:a,offset:s-i};i=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Sm(a)}}function Em(i,s){return i&&s?i===s?!0:i&&i.nodeType===3?!1:s&&s.nodeType===3?Em(i,s.parentNode):"contains"in i?i.contains(s):i.compareDocumentPosition?!!(i.compareDocumentPosition(s)&16):!1:!1}function Tm(){for(var i=window,s=wt();s instanceof i.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)i=s.contentWindow;else break;s=wt(i.document)}return s}function Uc(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s&&(s==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||s==="textarea"||i.contentEditable==="true")}function uM(i){var s=Tm(),a=i.focusedElem,c=i.selectionRange;if(s!==a&&a&&a.ownerDocument&&Em(a.ownerDocument.documentElement,a)){if(c!==null&&Uc(a)){if(s=c.start,i=c.end,i===void 0&&(i=s),"selectionStart"in a)a.selectionStart=s,a.selectionEnd=Math.min(i,a.value.length);else if(i=(s=a.ownerDocument||document)&&s.defaultView||window,i.getSelection){i=i.getSelection();var p=a.textContent.length,x=Math.min(c.start,p);c=c.end===void 0?x:Math.min(c.end,p),!i.extend&&x>c&&(p=c,c=x,x=p),p=Mm(a,x);var A=Mm(a,c);p&&A&&(i.rangeCount!==1||i.anchorNode!==p.node||i.anchorOffset!==p.offset||i.focusNode!==A.node||i.focusOffset!==A.offset)&&(s=s.createRange(),s.setStart(p.node,p.offset),i.removeAllRanges(),x>c?(i.addRange(s),i.extend(A.node,A.offset)):(s.setEnd(A.node,A.offset),i.addRange(s)))}}for(s=[],i=a;i=i.parentNode;)i.nodeType===1&&s.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<s.length;a++)i=s[a],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var cM=d&&"documentMode"in document&&11>=document.documentMode,Os=null,Fc=null,ta=null,Oc=!1;function wm(i,s,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Oc||Os==null||Os!==wt(c)||(c=Os,"selectionStart"in c&&Uc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),ta&&ea(ta,c)||(ta=c,c=yl(Fc,"onSelect"),0<c.length&&(s=new Rc("onSelect","select",null,s,a),i.push({event:s,listeners:c}),s.target=Os)))}function vl(i,s){var a={};return a[i.toLowerCase()]=s.toLowerCase(),a["Webkit"+i]="webkit"+s,a["Moz"+i]="moz"+s,a}var ks={animationend:vl("Animation","AnimationEnd"),animationiteration:vl("Animation","AnimationIteration"),animationstart:vl("Animation","AnimationStart"),transitionend:vl("Transition","TransitionEnd")},kc={},Am={};d&&(Am=document.createElement("div").style,"AnimationEvent"in window||(delete ks.animationend.animation,delete ks.animationiteration.animation,delete ks.animationstart.animation),"TransitionEvent"in window||delete ks.transitionend.transition);function xl(i){if(kc[i])return kc[i];if(!ks[i])return i;var s=ks[i],a;for(a in s)if(s.hasOwnProperty(a)&&a in Am)return kc[i]=s[a];return i}var Rm=xl("animationend"),Cm=xl("animationiteration"),bm=xl("animationstart"),Pm=xl("transitionend"),Lm=new Map,Dm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function br(i,s){Lm.set(i,s),l(s,[i])}for(var Bc=0;Bc<Dm.length;Bc++){var zc=Dm[Bc],dM=zc.toLowerCase(),fM=zc[0].toUpperCase()+zc.slice(1);br(dM,"on"+fM)}br(Rm,"onAnimationEnd"),br(Cm,"onAnimationIteration"),br(bm,"onAnimationStart"),br("dblclick","onDoubleClick"),br("focusin","onFocus"),br("focusout","onBlur"),br(Pm,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var na="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hM=new Set("cancel close invalid load scroll toggle".split(" ").concat(na));function Nm(i,s,a){var c=i.type||"unknown-event";i.currentTarget=a,rl(c,s,void 0,i),i.currentTarget=null}function Im(i,s){s=(s&4)!==0;for(var a=0;a<i.length;a++){var c=i[a],p=c.event;c=c.listeners;e:{var x=void 0;if(s)for(var A=c.length-1;0<=A;A--){var O=c[A],W=O.instance,ce=O.currentTarget;if(O=O.listener,W!==x&&p.isPropagationStopped())break e;Nm(p,O,ce),x=W}else for(A=0;A<c.length;A++){if(O=c[A],W=O.instance,ce=O.currentTarget,O=O.listener,W!==x&&p.isPropagationStopped())break e;Nm(p,O,ce),x=W}}}if(ei)throw i=Ls,ei=!1,Ls=null,i}function kt(i,s){var a=s[qc];a===void 0&&(a=s[qc]=new Set);var c=i+"__bubble";a.has(c)||(Um(s,i,2,!1),a.add(c))}function Vc(i,s,a){var c=0;s&&(c|=4),Um(a,i,c,s)}var _l="_reactListening"+Math.random().toString(36).slice(2);function ia(i){if(!i[_l]){i[_l]=!0,r.forEach(function(a){a!=="selectionchange"&&(hM.has(a)||Vc(a,!1,i),Vc(a,!0,i))});var s=i.nodeType===9?i:i.ownerDocument;s===null||s[_l]||(s[_l]=!0,Vc("selectionchange",!1,s))}}function Um(i,s,a,c){switch(rm(s)){case 1:var p=RS;break;case 4:p=CS;break;default:p=Tc}a=p.bind(null,s,a,i),p=void 0,!Je||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(p=!0),c?p!==void 0?i.addEventListener(s,a,{capture:!0,passive:p}):i.addEventListener(s,a,!0):p!==void 0?i.addEventListener(s,a,{passive:p}):i.addEventListener(s,a,!1)}function Hc(i,s,a,c,p){var x=c;if((s&1)===0&&(s&2)===0&&c!==null)e:for(;;){if(c===null)return;var A=c.tag;if(A===3||A===4){var O=c.stateNode.containerInfo;if(O===p||O.nodeType===8&&O.parentNode===p)break;if(A===4)for(A=c.return;A!==null;){var W=A.tag;if((W===3||W===4)&&(W=A.stateNode.containerInfo,W===p||W.nodeType===8&&W.parentNode===p))return;A=A.return}for(;O!==null;){if(A=os(O),A===null)return;if(W=A.tag,W===5||W===6){c=x=A;continue e}O=O.parentNode}}c=c.return}dt(function(){var ce=x,_e=fe(a),Ee=[];e:{var xe=Lm.get(i);if(xe!==void 0){var ze=Rc,Ye=i;switch(i){case"keypress":if(hl(a)===0)break e;case"keydown":case"keyup":ze=GS;break;case"focusin":Ye="focus",ze=Pc;break;case"focusout":Ye="blur",ze=Pc;break;case"beforeblur":case"afterblur":ze=Pc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ze=am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ze=LS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ze=jS;break;case Rm:case Cm:case bm:ze=IS;break;case Pm:ze=qS;break;case"scroll":ze=bS;break;case"wheel":ze=KS;break;case"copy":case"cut":case"paste":ze=FS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ze=um}var qe=(s&4)!==0,rn=!qe&&i==="scroll",ne=qe?xe!==null?xe+"Capture":null:xe;qe=[];for(var X=ce,ae;X!==null;){ae=X;var Re=ae.stateNode;if(ae.tag===5&&Re!==null&&(ae=Re,ne!==null&&(Re=ye(X,ne),Re!=null&&qe.push(ra(X,Re,ae)))),rn)break;X=X.return}0<qe.length&&(xe=new ze(xe,Ye,null,a,_e),Ee.push({event:xe,listeners:qe}))}}if((s&7)===0){e:{if(xe=i==="mouseover"||i==="pointerover",ze=i==="mouseout"||i==="pointerout",xe&&a!==Le&&(Ye=a.relatedTarget||a.fromElement)&&(os(Ye)||Ye[ir]))break e;if((ze||xe)&&(xe=_e.window===_e?_e:(xe=_e.ownerDocument)?xe.defaultView||xe.parentWindow:window,ze?(Ye=a.relatedTarget||a.toElement,ze=ce,Ye=Ye?os(Ye):null,Ye!==null&&(rn=ki(Ye),Ye!==rn||Ye.tag!==5&&Ye.tag!==6)&&(Ye=null)):(ze=null,Ye=ce),ze!==Ye)){if(qe=am,Re="onMouseLeave",ne="onMouseEnter",X="mouse",(i==="pointerout"||i==="pointerover")&&(qe=um,Re="onPointerLeave",ne="onPointerEnter",X="pointer"),rn=ze==null?xe:Vs(ze),ae=Ye==null?xe:Vs(Ye),xe=new qe(Re,X+"leave",ze,a,_e),xe.target=rn,xe.relatedTarget=ae,Re=null,os(_e)===ce&&(qe=new qe(ne,X+"enter",Ye,a,_e),qe.target=ae,qe.relatedTarget=rn,Re=qe),rn=Re,ze&&Ye)t:{for(qe=ze,ne=Ye,X=0,ae=qe;ae;ae=Bs(ae))X++;for(ae=0,Re=ne;Re;Re=Bs(Re))ae++;for(;0<X-ae;)qe=Bs(qe),X--;for(;0<ae-X;)ne=Bs(ne),ae--;for(;X--;){if(qe===ne||ne!==null&&qe===ne.alternate)break t;qe=Bs(qe),ne=Bs(ne)}qe=null}else qe=null;ze!==null&&Fm(Ee,xe,ze,qe,!1),Ye!==null&&rn!==null&&Fm(Ee,rn,Ye,qe,!0)}}e:{if(xe=ce?Vs(ce):window,ze=xe.nodeName&&xe.nodeName.toLowerCase(),ze==="select"||ze==="input"&&xe.type==="file")var Ze=iM;else if(mm(xe))if(vm)Ze=aM;else{Ze=sM;var tt=rM}else(ze=xe.nodeName)&&ze.toLowerCase()==="input"&&(xe.type==="checkbox"||xe.type==="radio")&&(Ze=oM);if(Ze&&(Ze=Ze(i,ce))){gm(Ee,Ze,a,_e);break e}tt&&tt(i,xe,ce),i==="focusout"&&(tt=xe._wrapperState)&&tt.controlled&&xe.type==="number"&&Wn(xe,"number",xe.value)}switch(tt=ce?Vs(ce):window,i){case"focusin":(mm(tt)||tt.contentEditable==="true")&&(Os=tt,Fc=ce,ta=null);break;case"focusout":ta=Fc=Os=null;break;case"mousedown":Oc=!0;break;case"contextmenu":case"mouseup":case"dragend":Oc=!1,wm(Ee,a,_e);break;case"selectionchange":if(cM)break;case"keydown":case"keyup":wm(Ee,a,_e)}var nt;if(Dc)e:{switch(i){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else Fs?hm(i,a)&&(at="onCompositionEnd"):i==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(cm&&a.locale!=="ko"&&(Fs||at!=="onCompositionStart"?at==="onCompositionEnd"&&Fs&&(nt=sm()):(Cr=_e,Ac="value"in Cr?Cr.value:Cr.textContent,Fs=!0)),tt=yl(ce,at),0<tt.length&&(at=new lm(at,i,null,a,_e),Ee.push({event:at,listeners:tt}),nt?at.data=nt:(nt=pm(a),nt!==null&&(at.data=nt)))),(nt=JS?QS(i,a):eM(i,a))&&(ce=yl(ce,"onBeforeInput"),0<ce.length&&(_e=new lm("onBeforeInput","beforeinput",null,a,_e),Ee.push({event:_e,listeners:ce}),_e.data=nt))}Im(Ee,s)})}function ra(i,s,a){return{instance:i,listener:s,currentTarget:a}}function yl(i,s){for(var a=s+"Capture",c=[];i!==null;){var p=i,x=p.stateNode;p.tag===5&&x!==null&&(p=x,x=ye(i,a),x!=null&&c.unshift(ra(i,x,p)),x=ye(i,s),x!=null&&c.push(ra(i,x,p))),i=i.return}return c}function Bs(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function Fm(i,s,a,c,p){for(var x=s._reactName,A=[];a!==null&&a!==c;){var O=a,W=O.alternate,ce=O.stateNode;if(W!==null&&W===c)break;O.tag===5&&ce!==null&&(O=ce,p?(W=ye(a,x),W!=null&&A.unshift(ra(a,W,O))):p||(W=ye(a,x),W!=null&&A.push(ra(a,W,O)))),a=a.return}A.length!==0&&i.push({event:s,listeners:A})}var pM=/\r\n?/g,mM=/\u0000|\uFFFD/g;function Om(i){return(typeof i=="string"?i:""+i).replace(pM,`
`).replace(mM,"")}function Sl(i,s,a){if(s=Om(s),Om(i)!==s&&a)throw Error(t(425))}function Ml(){}var Gc=null,Wc=null;function Xc(i,s){return i==="textarea"||i==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var jc=typeof setTimeout=="function"?setTimeout:void 0,gM=typeof clearTimeout=="function"?clearTimeout:void 0,km=typeof Promise=="function"?Promise:void 0,vM=typeof queueMicrotask=="function"?queueMicrotask:typeof km<"u"?function(i){return km.resolve(null).then(i).catch(xM)}:jc;function xM(i){setTimeout(function(){throw i})}function Yc(i,s){var a=s,c=0;do{var p=a.nextSibling;if(i.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(c===0){i.removeChild(p),qo(s);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=p}while(a);qo(s)}function Pr(i){for(;i!=null;i=i.nextSibling){var s=i.nodeType;if(s===1||s===3)break;if(s===8){if(s=i.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return i}function Bm(i){i=i.previousSibling;for(var s=0;i;){if(i.nodeType===8){var a=i.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return i;s--}else a==="/$"&&s++}i=i.previousSibling}return null}var zs=Math.random().toString(36).slice(2),Hi="__reactFiber$"+zs,sa="__reactProps$"+zs,ir="__reactContainer$"+zs,qc="__reactEvents$"+zs,_M="__reactListeners$"+zs,yM="__reactHandles$"+zs;function os(i){var s=i[Hi];if(s)return s;for(var a=i.parentNode;a;){if(s=a[ir]||a[Hi]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(i=Bm(i);i!==null;){if(a=i[Hi])return a;i=Bm(i)}return s}i=a,a=i.parentNode}return null}function oa(i){return i=i[Hi]||i[ir],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function Vs(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function El(i){return i[sa]||null}var $c=[],Hs=-1;function Lr(i){return{current:i}}function Bt(i){0>Hs||(i.current=$c[Hs],$c[Hs]=null,Hs--)}function Ot(i,s){Hs++,$c[Hs]=i.current,i.current=s}var Dr={},Ln=Lr(Dr),Xn=Lr(!1),as=Dr;function Gs(i,s){var a=i.type.contextTypes;if(!a)return Dr;var c=i.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===s)return c.__reactInternalMemoizedMaskedChildContext;var p={},x;for(x in a)p[x]=s[x];return c&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=s,i.__reactInternalMemoizedMaskedChildContext=p),p}function jn(i){return i=i.childContextTypes,i!=null}function Tl(){Bt(Xn),Bt(Ln)}function zm(i,s,a){if(Ln.current!==Dr)throw Error(t(168));Ot(Ln,s),Ot(Xn,a)}function Vm(i,s,a){var c=i.stateNode;if(s=s.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var p in c)if(!(p in s))throw Error(t(108,Fe(i)||"Unknown",p));return Z({},a,c)}function wl(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||Dr,as=Ln.current,Ot(Ln,i),Ot(Xn,Xn.current),!0}function Hm(i,s,a){var c=i.stateNode;if(!c)throw Error(t(169));a?(i=Vm(i,s,as),c.__reactInternalMemoizedMergedChildContext=i,Bt(Xn),Bt(Ln),Ot(Ln,i)):Bt(Xn),Ot(Xn,a)}var rr=null,Al=!1,Kc=!1;function Gm(i){rr===null?rr=[i]:rr.push(i)}function SM(i){Al=!0,Gm(i)}function Nr(){if(!Kc&&rr!==null){Kc=!0;var i=0,s=Ke;try{var a=rr;for(Ke=1;i<a.length;i++){var c=a[i];do c=c(!0);while(c!==null)}rr=null,Al=!1}catch(p){throw rr!==null&&(rr=rr.slice(i+1)),Ho(Wo,Nr),p}finally{Ke=s,Kc=!1}}return null}var Ws=[],Xs=0,Rl=null,Cl=0,di=[],fi=0,ls=null,sr=1,or="";function us(i,s){Ws[Xs++]=Cl,Ws[Xs++]=Rl,Rl=i,Cl=s}function Wm(i,s,a){di[fi++]=sr,di[fi++]=or,di[fi++]=ls,ls=i;var c=sr;i=or;var p=32-Q(c)-1;c&=~(1<<p),a+=1;var x=32-Q(s)+p;if(30<x){var A=p-p%5;x=(c&(1<<A)-1).toString(32),c>>=A,p-=A,sr=1<<32-Q(s)+p|a<<p|c,or=x+i}else sr=1<<x|a<<p|c,or=i}function Zc(i){i.return!==null&&(us(i,1),Wm(i,1,0))}function Jc(i){for(;i===Rl;)Rl=Ws[--Xs],Ws[Xs]=null,Cl=Ws[--Xs],Ws[Xs]=null;for(;i===ls;)ls=di[--fi],di[fi]=null,or=di[--fi],di[fi]=null,sr=di[--fi],di[fi]=null}var ni=null,ii=null,Wt=!1,Ai=null;function Xm(i,s){var a=gi(5,null,null,0);a.elementType="DELETED",a.stateNode=s,a.return=i,s=i.deletions,s===null?(i.deletions=[a],i.flags|=16):s.push(a)}function jm(i,s){switch(i.tag){case 5:var a=i.type;return s=s.nodeType!==1||a.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(i.stateNode=s,ni=i,ii=Pr(s.firstChild),!0):!1;case 6:return s=i.pendingProps===""||s.nodeType!==3?null:s,s!==null?(i.stateNode=s,ni=i,ii=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(a=ls!==null?{id:sr,overflow:or}:null,i.memoizedState={dehydrated:s,treeContext:a,retryLane:1073741824},a=gi(18,null,null,0),a.stateNode=s,a.return=i,i.child=a,ni=i,ii=null,!0):!1;default:return!1}}function Qc(i){return(i.mode&1)!==0&&(i.flags&128)===0}function ed(i){if(Wt){var s=ii;if(s){var a=s;if(!jm(i,s)){if(Qc(i))throw Error(t(418));s=Pr(a.nextSibling);var c=ni;s&&jm(i,s)?Xm(c,a):(i.flags=i.flags&-4097|2,Wt=!1,ni=i)}}else{if(Qc(i))throw Error(t(418));i.flags=i.flags&-4097|2,Wt=!1,ni=i}}}function Ym(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;ni=i}function bl(i){if(i!==ni)return!1;if(!Wt)return Ym(i),Wt=!0,!1;var s;if((s=i.tag!==3)&&!(s=i.tag!==5)&&(s=i.type,s=s!=="head"&&s!=="body"&&!Xc(i.type,i.memoizedProps)),s&&(s=ii)){if(Qc(i))throw qm(),Error(t(418));for(;s;)Xm(i,s),s=Pr(s.nextSibling)}if(Ym(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,s=0;i;){if(i.nodeType===8){var a=i.data;if(a==="/$"){if(s===0){ii=Pr(i.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++}i=i.nextSibling}ii=null}}else ii=ni?Pr(i.stateNode.nextSibling):null;return!0}function qm(){for(var i=ii;i;)i=Pr(i.nextSibling)}function js(){ii=ni=null,Wt=!1}function td(i){Ai===null?Ai=[i]:Ai.push(i)}var MM=b.ReactCurrentBatchConfig;function aa(i,s,a){if(i=a.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,i));var p=c,x=""+i;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===x?s.ref:(s=function(A){var O=p.refs;A===null?delete O[x]:O[x]=A},s._stringRef=x,s)}if(typeof i!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,i))}return i}function Pl(i,s){throw i=Object.prototype.toString.call(s),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i))}function $m(i){var s=i._init;return s(i._payload)}function Km(i){function s(ne,X){if(i){var ae=ne.deletions;ae===null?(ne.deletions=[X],ne.flags|=16):ae.push(X)}}function a(ne,X){if(!i)return null;for(;X!==null;)s(ne,X),X=X.sibling;return null}function c(ne,X){for(ne=new Map;X!==null;)X.key!==null?ne.set(X.key,X):ne.set(X.index,X),X=X.sibling;return ne}function p(ne,X){return ne=Vr(ne,X),ne.index=0,ne.sibling=null,ne}function x(ne,X,ae){return ne.index=ae,i?(ae=ne.alternate,ae!==null?(ae=ae.index,ae<X?(ne.flags|=2,X):ae):(ne.flags|=2,X)):(ne.flags|=1048576,X)}function A(ne){return i&&ne.alternate===null&&(ne.flags|=2),ne}function O(ne,X,ae,Re){return X===null||X.tag!==6?(X=jd(ae,ne.mode,Re),X.return=ne,X):(X=p(X,ae),X.return=ne,X)}function W(ne,X,ae,Re){var Ze=ae.type;return Ze===M?_e(ne,X,ae.props.children,Re,ae.key):X!==null&&(X.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ue&&$m(Ze)===X.type)?(Re=p(X,ae.props),Re.ref=aa(ne,X,ae),Re.return=ne,Re):(Re=eu(ae.type,ae.key,ae.props,null,ne.mode,Re),Re.ref=aa(ne,X,ae),Re.return=ne,Re)}function ce(ne,X,ae,Re){return X===null||X.tag!==4||X.stateNode.containerInfo!==ae.containerInfo||X.stateNode.implementation!==ae.implementation?(X=Yd(ae,ne.mode,Re),X.return=ne,X):(X=p(X,ae.children||[]),X.return=ne,X)}function _e(ne,X,ae,Re,Ze){return X===null||X.tag!==7?(X=vs(ae,ne.mode,Re,Ze),X.return=ne,X):(X=p(X,ae),X.return=ne,X)}function Ee(ne,X,ae){if(typeof X=="string"&&X!==""||typeof X=="number")return X=jd(""+X,ne.mode,ae),X.return=ne,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case D:return ae=eu(X.type,X.key,X.props,null,ne.mode,ae),ae.ref=aa(ne,null,X),ae.return=ne,ae;case N:return X=Yd(X,ne.mode,ae),X.return=ne,X;case ue:var Re=X._init;return Ee(ne,Re(X._payload),ae)}if(Vt(X)||K(X))return X=vs(X,ne.mode,ae,null),X.return=ne,X;Pl(ne,X)}return null}function xe(ne,X,ae,Re){var Ze=X!==null?X.key:null;if(typeof ae=="string"&&ae!==""||typeof ae=="number")return Ze!==null?null:O(ne,X,""+ae,Re);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case D:return ae.key===Ze?W(ne,X,ae,Re):null;case N:return ae.key===Ze?ce(ne,X,ae,Re):null;case ue:return Ze=ae._init,xe(ne,X,Ze(ae._payload),Re)}if(Vt(ae)||K(ae))return Ze!==null?null:_e(ne,X,ae,Re,null);Pl(ne,ae)}return null}function ze(ne,X,ae,Re,Ze){if(typeof Re=="string"&&Re!==""||typeof Re=="number")return ne=ne.get(ae)||null,O(X,ne,""+Re,Ze);if(typeof Re=="object"&&Re!==null){switch(Re.$$typeof){case D:return ne=ne.get(Re.key===null?ae:Re.key)||null,W(X,ne,Re,Ze);case N:return ne=ne.get(Re.key===null?ae:Re.key)||null,ce(X,ne,Re,Ze);case ue:var tt=Re._init;return ze(ne,X,ae,tt(Re._payload),Ze)}if(Vt(Re)||K(Re))return ne=ne.get(ae)||null,_e(X,ne,Re,Ze,null);Pl(X,Re)}return null}function Ye(ne,X,ae,Re){for(var Ze=null,tt=null,nt=X,at=X=0,yn=null;nt!==null&&at<ae.length;at++){nt.index>at?(yn=nt,nt=null):yn=nt.sibling;var Rt=xe(ne,nt,ae[at],Re);if(Rt===null){nt===null&&(nt=yn);break}i&&nt&&Rt.alternate===null&&s(ne,nt),X=x(Rt,X,at),tt===null?Ze=Rt:tt.sibling=Rt,tt=Rt,nt=yn}if(at===ae.length)return a(ne,nt),Wt&&us(ne,at),Ze;if(nt===null){for(;at<ae.length;at++)nt=Ee(ne,ae[at],Re),nt!==null&&(X=x(nt,X,at),tt===null?Ze=nt:tt.sibling=nt,tt=nt);return Wt&&us(ne,at),Ze}for(nt=c(ne,nt);at<ae.length;at++)yn=ze(nt,ne,at,ae[at],Re),yn!==null&&(i&&yn.alternate!==null&&nt.delete(yn.key===null?at:yn.key),X=x(yn,X,at),tt===null?Ze=yn:tt.sibling=yn,tt=yn);return i&&nt.forEach(function(Hr){return s(ne,Hr)}),Wt&&us(ne,at),Ze}function qe(ne,X,ae,Re){var Ze=K(ae);if(typeof Ze!="function")throw Error(t(150));if(ae=Ze.call(ae),ae==null)throw Error(t(151));for(var tt=Ze=null,nt=X,at=X=0,yn=null,Rt=ae.next();nt!==null&&!Rt.done;at++,Rt=ae.next()){nt.index>at?(yn=nt,nt=null):yn=nt.sibling;var Hr=xe(ne,nt,Rt.value,Re);if(Hr===null){nt===null&&(nt=yn);break}i&&nt&&Hr.alternate===null&&s(ne,nt),X=x(Hr,X,at),tt===null?Ze=Hr:tt.sibling=Hr,tt=Hr,nt=yn}if(Rt.done)return a(ne,nt),Wt&&us(ne,at),Ze;if(nt===null){for(;!Rt.done;at++,Rt=ae.next())Rt=Ee(ne,Rt.value,Re),Rt!==null&&(X=x(Rt,X,at),tt===null?Ze=Rt:tt.sibling=Rt,tt=Rt);return Wt&&us(ne,at),Ze}for(nt=c(ne,nt);!Rt.done;at++,Rt=ae.next())Rt=ze(nt,ne,at,Rt.value,Re),Rt!==null&&(i&&Rt.alternate!==null&&nt.delete(Rt.key===null?at:Rt.key),X=x(Rt,X,at),tt===null?Ze=Rt:tt.sibling=Rt,tt=Rt);return i&&nt.forEach(function(t1){return s(ne,t1)}),Wt&&us(ne,at),Ze}function rn(ne,X,ae,Re){if(typeof ae=="object"&&ae!==null&&ae.type===M&&ae.key===null&&(ae=ae.props.children),typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case D:e:{for(var Ze=ae.key,tt=X;tt!==null;){if(tt.key===Ze){if(Ze=ae.type,Ze===M){if(tt.tag===7){a(ne,tt.sibling),X=p(tt,ae.props.children),X.return=ne,ne=X;break e}}else if(tt.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ue&&$m(Ze)===tt.type){a(ne,tt.sibling),X=p(tt,ae.props),X.ref=aa(ne,tt,ae),X.return=ne,ne=X;break e}a(ne,tt);break}else s(ne,tt);tt=tt.sibling}ae.type===M?(X=vs(ae.props.children,ne.mode,Re,ae.key),X.return=ne,ne=X):(Re=eu(ae.type,ae.key,ae.props,null,ne.mode,Re),Re.ref=aa(ne,X,ae),Re.return=ne,ne=Re)}return A(ne);case N:e:{for(tt=ae.key;X!==null;){if(X.key===tt)if(X.tag===4&&X.stateNode.containerInfo===ae.containerInfo&&X.stateNode.implementation===ae.implementation){a(ne,X.sibling),X=p(X,ae.children||[]),X.return=ne,ne=X;break e}else{a(ne,X);break}else s(ne,X);X=X.sibling}X=Yd(ae,ne.mode,Re),X.return=ne,ne=X}return A(ne);case ue:return tt=ae._init,rn(ne,X,tt(ae._payload),Re)}if(Vt(ae))return Ye(ne,X,ae,Re);if(K(ae))return qe(ne,X,ae,Re);Pl(ne,ae)}return typeof ae=="string"&&ae!==""||typeof ae=="number"?(ae=""+ae,X!==null&&X.tag===6?(a(ne,X.sibling),X=p(X,ae),X.return=ne,ne=X):(a(ne,X),X=jd(ae,ne.mode,Re),X.return=ne,ne=X),A(ne)):a(ne,X)}return rn}var Ys=Km(!0),Zm=Km(!1),Ll=Lr(null),Dl=null,qs=null,nd=null;function id(){nd=qs=Dl=null}function rd(i){var s=Ll.current;Bt(Ll),i._currentValue=s}function sd(i,s,a){for(;i!==null;){var c=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,c!==null&&(c.childLanes|=s)):c!==null&&(c.childLanes&s)!==s&&(c.childLanes|=s),i===a)break;i=i.return}}function $s(i,s){Dl=i,nd=qs=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&s)!==0&&(Yn=!0),i.firstContext=null)}function hi(i){var s=i._currentValue;if(nd!==i)if(i={context:i,memoizedValue:s,next:null},qs===null){if(Dl===null)throw Error(t(308));qs=i,Dl.dependencies={lanes:0,firstContext:i}}else qs=qs.next=i;return s}var cs=null;function od(i){cs===null?cs=[i]:cs.push(i)}function Jm(i,s,a,c){var p=s.interleaved;return p===null?(a.next=a,od(s)):(a.next=p.next,p.next=a),s.interleaved=a,ar(i,c)}function ar(i,s){i.lanes|=s;var a=i.alternate;for(a!==null&&(a.lanes|=s),a=i,i=i.return;i!==null;)i.childLanes|=s,a=i.alternate,a!==null&&(a.childLanes|=s),a=i,i=i.return;return a.tag===3?a.stateNode:null}var Ir=!1;function ad(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Qm(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function lr(i,s){return{eventTime:i,lane:s,tag:0,payload:null,callback:null,next:null}}function Ur(i,s,a){var c=i.updateQueue;if(c===null)return null;if(c=c.shared,(Et&2)!==0){var p=c.pending;return p===null?s.next=s:(s.next=p.next,p.next=s),c.pending=s,ar(i,a)}return p=c.interleaved,p===null?(s.next=s,od(c)):(s.next=p.next,p.next=s),c.interleaved=s,ar(i,a)}function Nl(i,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194240)!==0)){var c=s.lanes;c&=i.pendingLanes,a|=c,s.lanes=a,cn(i,a)}}function eg(i,s){var a=i.updateQueue,c=i.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var p=null,x=null;if(a=a.firstBaseUpdate,a!==null){do{var A={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};x===null?p=x=A:x=x.next=A,a=a.next}while(a!==null);x===null?p=x=s:x=x.next=s}else p=x=s;a={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:x,shared:c.shared,effects:c.effects},i.updateQueue=a;return}i=a.lastBaseUpdate,i===null?a.firstBaseUpdate=s:i.next=s,a.lastBaseUpdate=s}function Il(i,s,a,c){var p=i.updateQueue;Ir=!1;var x=p.firstBaseUpdate,A=p.lastBaseUpdate,O=p.shared.pending;if(O!==null){p.shared.pending=null;var W=O,ce=W.next;W.next=null,A===null?x=ce:A.next=ce,A=W;var _e=i.alternate;_e!==null&&(_e=_e.updateQueue,O=_e.lastBaseUpdate,O!==A&&(O===null?_e.firstBaseUpdate=ce:O.next=ce,_e.lastBaseUpdate=W))}if(x!==null){var Ee=p.baseState;A=0,_e=ce=W=null,O=x;do{var xe=O.lane,ze=O.eventTime;if((c&xe)===xe){_e!==null&&(_e=_e.next={eventTime:ze,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var Ye=i,qe=O;switch(xe=s,ze=a,qe.tag){case 1:if(Ye=qe.payload,typeof Ye=="function"){Ee=Ye.call(ze,Ee,xe);break e}Ee=Ye;break e;case 3:Ye.flags=Ye.flags&-65537|128;case 0:if(Ye=qe.payload,xe=typeof Ye=="function"?Ye.call(ze,Ee,xe):Ye,xe==null)break e;Ee=Z({},Ee,xe);break e;case 2:Ir=!0}}O.callback!==null&&O.lane!==0&&(i.flags|=64,xe=p.effects,xe===null?p.effects=[O]:xe.push(O))}else ze={eventTime:ze,lane:xe,tag:O.tag,payload:O.payload,callback:O.callback,next:null},_e===null?(ce=_e=ze,W=Ee):_e=_e.next=ze,A|=xe;if(O=O.next,O===null){if(O=p.shared.pending,O===null)break;xe=O,O=xe.next,xe.next=null,p.lastBaseUpdate=xe,p.shared.pending=null}}while(!0);if(_e===null&&(W=Ee),p.baseState=W,p.firstBaseUpdate=ce,p.lastBaseUpdate=_e,s=p.shared.interleaved,s!==null){p=s;do A|=p.lane,p=p.next;while(p!==s)}else x===null&&(p.shared.lanes=0);hs|=A,i.lanes=A,i.memoizedState=Ee}}function tg(i,s,a){if(i=s.effects,s.effects=null,i!==null)for(s=0;s<i.length;s++){var c=i[s],p=c.callback;if(p!==null){if(c.callback=null,c=a,typeof p!="function")throw Error(t(191,p));p.call(c)}}}var la={},Gi=Lr(la),ua=Lr(la),ca=Lr(la);function ds(i){if(i===la)throw Error(t(174));return i}function ld(i,s){switch(Ot(ca,s),Ot(ua,i),Ot(Gi,la),i=s.nodeType,i){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:Dt(null,"");break;default:i=i===8?s.parentNode:s,s=i.namespaceURI||null,i=i.tagName,s=Dt(s,i)}Bt(Gi),Ot(Gi,s)}function Ks(){Bt(Gi),Bt(ua),Bt(ca)}function ng(i){ds(ca.current);var s=ds(Gi.current),a=Dt(s,i.type);s!==a&&(Ot(ua,i),Ot(Gi,a))}function ud(i){ua.current===i&&(Bt(Gi),Bt(ua))}var Yt=Lr(0);function Ul(i){for(var s=i;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var cd=[];function dd(){for(var i=0;i<cd.length;i++)cd[i]._workInProgressVersionPrimary=null;cd.length=0}var Fl=b.ReactCurrentDispatcher,fd=b.ReactCurrentBatchConfig,fs=0,qt=null,fn=null,xn=null,Ol=!1,da=!1,fa=0,EM=0;function Dn(){throw Error(t(321))}function hd(i,s){if(s===null)return!1;for(var a=0;a<s.length&&a<i.length;a++)if(!wi(i[a],s[a]))return!1;return!0}function pd(i,s,a,c,p,x){if(fs=x,qt=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Fl.current=i===null||i.memoizedState===null?RM:CM,i=a(c,p),da){x=0;do{if(da=!1,fa=0,25<=x)throw Error(t(301));x+=1,xn=fn=null,s.updateQueue=null,Fl.current=bM,i=a(c,p)}while(da)}if(Fl.current=zl,s=fn!==null&&fn.next!==null,fs=0,xn=fn=qt=null,Ol=!1,s)throw Error(t(300));return i}function md(){var i=fa!==0;return fa=0,i}function Wi(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?qt.memoizedState=xn=i:xn=xn.next=i,xn}function pi(){if(fn===null){var i=qt.alternate;i=i!==null?i.memoizedState:null}else i=fn.next;var s=xn===null?qt.memoizedState:xn.next;if(s!==null)xn=s,fn=i;else{if(i===null)throw Error(t(310));fn=i,i={memoizedState:fn.memoizedState,baseState:fn.baseState,baseQueue:fn.baseQueue,queue:fn.queue,next:null},xn===null?qt.memoizedState=xn=i:xn=xn.next=i}return xn}function ha(i,s){return typeof s=="function"?s(i):s}function gd(i){var s=pi(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var c=fn,p=c.baseQueue,x=a.pending;if(x!==null){if(p!==null){var A=p.next;p.next=x.next,x.next=A}c.baseQueue=p=x,a.pending=null}if(p!==null){x=p.next,c=c.baseState;var O=A=null,W=null,ce=x;do{var _e=ce.lane;if((fs&_e)===_e)W!==null&&(W=W.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),c=ce.hasEagerState?ce.eagerState:i(c,ce.action);else{var Ee={lane:_e,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};W===null?(O=W=Ee,A=c):W=W.next=Ee,qt.lanes|=_e,hs|=_e}ce=ce.next}while(ce!==null&&ce!==x);W===null?A=c:W.next=O,wi(c,s.memoizedState)||(Yn=!0),s.memoizedState=c,s.baseState=A,s.baseQueue=W,a.lastRenderedState=c}if(i=a.interleaved,i!==null){p=i;do x=p.lane,qt.lanes|=x,hs|=x,p=p.next;while(p!==i)}else p===null&&(a.lanes=0);return[s.memoizedState,a.dispatch]}function vd(i){var s=pi(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var c=a.dispatch,p=a.pending,x=s.memoizedState;if(p!==null){a.pending=null;var A=p=p.next;do x=i(x,A.action),A=A.next;while(A!==p);wi(x,s.memoizedState)||(Yn=!0),s.memoizedState=x,s.baseQueue===null&&(s.baseState=x),a.lastRenderedState=x}return[x,c]}function ig(){}function rg(i,s){var a=qt,c=pi(),p=s(),x=!wi(c.memoizedState,p);if(x&&(c.memoizedState=p,Yn=!0),c=c.queue,xd(ag.bind(null,a,c,i),[i]),c.getSnapshot!==s||x||xn!==null&&xn.memoizedState.tag&1){if(a.flags|=2048,pa(9,og.bind(null,a,c,p,s),void 0,null),_n===null)throw Error(t(349));(fs&30)!==0||sg(a,s,p)}return p}function sg(i,s,a){i.flags|=16384,i={getSnapshot:s,value:a},s=qt.updateQueue,s===null?(s={lastEffect:null,stores:null},qt.updateQueue=s,s.stores=[i]):(a=s.stores,a===null?s.stores=[i]:a.push(i))}function og(i,s,a,c){s.value=a,s.getSnapshot=c,lg(s)&&ug(i)}function ag(i,s,a){return a(function(){lg(s)&&ug(i)})}function lg(i){var s=i.getSnapshot;i=i.value;try{var a=s();return!wi(i,a)}catch{return!0}}function ug(i){var s=ar(i,1);s!==null&&Pi(s,i,1,-1)}function cg(i){var s=Wi();return typeof i=="function"&&(i=i()),s.memoizedState=s.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:i},s.queue=i,i=i.dispatch=AM.bind(null,qt,i),[s.memoizedState,i]}function pa(i,s,a,c){return i={tag:i,create:s,destroy:a,deps:c,next:null},s=qt.updateQueue,s===null?(s={lastEffect:null,stores:null},qt.updateQueue=s,s.lastEffect=i.next=i):(a=s.lastEffect,a===null?s.lastEffect=i.next=i:(c=a.next,a.next=i,i.next=c,s.lastEffect=i)),i}function dg(){return pi().memoizedState}function kl(i,s,a,c){var p=Wi();qt.flags|=i,p.memoizedState=pa(1|s,a,void 0,c===void 0?null:c)}function Bl(i,s,a,c){var p=pi();c=c===void 0?null:c;var x=void 0;if(fn!==null){var A=fn.memoizedState;if(x=A.destroy,c!==null&&hd(c,A.deps)){p.memoizedState=pa(s,a,x,c);return}}qt.flags|=i,p.memoizedState=pa(1|s,a,x,c)}function fg(i,s){return kl(8390656,8,i,s)}function xd(i,s){return Bl(2048,8,i,s)}function hg(i,s){return Bl(4,2,i,s)}function pg(i,s){return Bl(4,4,i,s)}function mg(i,s){if(typeof s=="function")return i=i(),s(i),function(){s(null)};if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function gg(i,s,a){return a=a!=null?a.concat([i]):null,Bl(4,4,mg.bind(null,s,i),a)}function _d(){}function vg(i,s){var a=pi();s=s===void 0?null:s;var c=a.memoizedState;return c!==null&&s!==null&&hd(s,c[1])?c[0]:(a.memoizedState=[i,s],i)}function xg(i,s){var a=pi();s=s===void 0?null:s;var c=a.memoizedState;return c!==null&&s!==null&&hd(s,c[1])?c[0]:(i=i(),a.memoizedState=[i,s],i)}function _g(i,s,a){return(fs&21)===0?(i.baseState&&(i.baseState=!1,Yn=!0),i.memoizedState=a):(wi(a,s)||(a=Pt(),qt.lanes|=a,hs|=a,i.baseState=!0),s)}function TM(i,s){var a=Ke;Ke=a!==0&&4>a?a:4,i(!0);var c=fd.transition;fd.transition={};try{i(!1),s()}finally{Ke=a,fd.transition=c}}function yg(){return pi().memoizedState}function wM(i,s,a){var c=Br(i);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Sg(i))Mg(s,a);else if(a=Jm(i,s,a,c),a!==null){var p=Vn();Pi(a,i,c,p),Eg(a,s,c)}}function AM(i,s,a){var c=Br(i),p={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Sg(i))Mg(s,p);else{var x=i.alternate;if(i.lanes===0&&(x===null||x.lanes===0)&&(x=s.lastRenderedReducer,x!==null))try{var A=s.lastRenderedState,O=x(A,a);if(p.hasEagerState=!0,p.eagerState=O,wi(O,A)){var W=s.interleaved;W===null?(p.next=p,od(s)):(p.next=W.next,W.next=p),s.interleaved=p;return}}catch{}finally{}a=Jm(i,s,p,c),a!==null&&(p=Vn(),Pi(a,i,c,p),Eg(a,s,c))}}function Sg(i){var s=i.alternate;return i===qt||s!==null&&s===qt}function Mg(i,s){da=Ol=!0;var a=i.pending;a===null?s.next=s:(s.next=a.next,a.next=s),i.pending=s}function Eg(i,s,a){if((a&4194240)!==0){var c=s.lanes;c&=i.pendingLanes,a|=c,s.lanes=a,cn(i,a)}}var zl={readContext:hi,useCallback:Dn,useContext:Dn,useEffect:Dn,useImperativeHandle:Dn,useInsertionEffect:Dn,useLayoutEffect:Dn,useMemo:Dn,useReducer:Dn,useRef:Dn,useState:Dn,useDebugValue:Dn,useDeferredValue:Dn,useTransition:Dn,useMutableSource:Dn,useSyncExternalStore:Dn,useId:Dn,unstable_isNewReconciler:!1},RM={readContext:hi,useCallback:function(i,s){return Wi().memoizedState=[i,s===void 0?null:s],i},useContext:hi,useEffect:fg,useImperativeHandle:function(i,s,a){return a=a!=null?a.concat([i]):null,kl(4194308,4,mg.bind(null,s,i),a)},useLayoutEffect:function(i,s){return kl(4194308,4,i,s)},useInsertionEffect:function(i,s){return kl(4,2,i,s)},useMemo:function(i,s){var a=Wi();return s=s===void 0?null:s,i=i(),a.memoizedState=[i,s],i},useReducer:function(i,s,a){var c=Wi();return s=a!==void 0?a(s):s,c.memoizedState=c.baseState=s,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:s},c.queue=i,i=i.dispatch=wM.bind(null,qt,i),[c.memoizedState,i]},useRef:function(i){var s=Wi();return i={current:i},s.memoizedState=i},useState:cg,useDebugValue:_d,useDeferredValue:function(i){return Wi().memoizedState=i},useTransition:function(){var i=cg(!1),s=i[0];return i=TM.bind(null,i[1]),Wi().memoizedState=i,[s,i]},useMutableSource:function(){},useSyncExternalStore:function(i,s,a){var c=qt,p=Wi();if(Wt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=s(),_n===null)throw Error(t(349));(fs&30)!==0||sg(c,s,a)}p.memoizedState=a;var x={value:a,getSnapshot:s};return p.queue=x,fg(ag.bind(null,c,x,i),[i]),c.flags|=2048,pa(9,og.bind(null,c,x,a,s),void 0,null),a},useId:function(){var i=Wi(),s=_n.identifierPrefix;if(Wt){var a=or,c=sr;a=(c&~(1<<32-Q(c)-1)).toString(32)+a,s=":"+s+"R"+a,a=fa++,0<a&&(s+="H"+a.toString(32)),s+=":"}else a=EM++,s=":"+s+"r"+a.toString(32)+":";return i.memoizedState=s},unstable_isNewReconciler:!1},CM={readContext:hi,useCallback:vg,useContext:hi,useEffect:xd,useImperativeHandle:gg,useInsertionEffect:hg,useLayoutEffect:pg,useMemo:xg,useReducer:gd,useRef:dg,useState:function(){return gd(ha)},useDebugValue:_d,useDeferredValue:function(i){var s=pi();return _g(s,fn.memoizedState,i)},useTransition:function(){var i=gd(ha)[0],s=pi().memoizedState;return[i,s]},useMutableSource:ig,useSyncExternalStore:rg,useId:yg,unstable_isNewReconciler:!1},bM={readContext:hi,useCallback:vg,useContext:hi,useEffect:xd,useImperativeHandle:gg,useInsertionEffect:hg,useLayoutEffect:pg,useMemo:xg,useReducer:vd,useRef:dg,useState:function(){return vd(ha)},useDebugValue:_d,useDeferredValue:function(i){var s=pi();return fn===null?s.memoizedState=i:_g(s,fn.memoizedState,i)},useTransition:function(){var i=vd(ha)[0],s=pi().memoizedState;return[i,s]},useMutableSource:ig,useSyncExternalStore:rg,useId:yg,unstable_isNewReconciler:!1};function Ri(i,s){if(i&&i.defaultProps){s=Z({},s),i=i.defaultProps;for(var a in i)s[a]===void 0&&(s[a]=i[a]);return s}return s}function yd(i,s,a,c){s=i.memoizedState,a=a(c,s),a=a==null?s:Z({},s,a),i.memoizedState=a,i.lanes===0&&(i.updateQueue.baseState=a)}var Vl={isMounted:function(i){return(i=i._reactInternals)?ki(i)===i:!1},enqueueSetState:function(i,s,a){i=i._reactInternals;var c=Vn(),p=Br(i),x=lr(c,p);x.payload=s,a!=null&&(x.callback=a),s=Ur(i,x,p),s!==null&&(Pi(s,i,p,c),Nl(s,i,p))},enqueueReplaceState:function(i,s,a){i=i._reactInternals;var c=Vn(),p=Br(i),x=lr(c,p);x.tag=1,x.payload=s,a!=null&&(x.callback=a),s=Ur(i,x,p),s!==null&&(Pi(s,i,p,c),Nl(s,i,p))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var a=Vn(),c=Br(i),p=lr(a,c);p.tag=2,s!=null&&(p.callback=s),s=Ur(i,p,c),s!==null&&(Pi(s,i,c,a),Nl(s,i,c))}};function Tg(i,s,a,c,p,x,A){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(c,x,A):s.prototype&&s.prototype.isPureReactComponent?!ea(a,c)||!ea(p,x):!0}function wg(i,s,a){var c=!1,p=Dr,x=s.contextType;return typeof x=="object"&&x!==null?x=hi(x):(p=jn(s)?as:Ln.current,c=s.contextTypes,x=(c=c!=null)?Gs(i,p):Dr),s=new s(a,x),i.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Vl,i.stateNode=s,s._reactInternals=i,c&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=p,i.__reactInternalMemoizedMaskedChildContext=x),s}function Ag(i,s,a,c){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,c),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,c),s.state!==i&&Vl.enqueueReplaceState(s,s.state,null)}function Sd(i,s,a,c){var p=i.stateNode;p.props=a,p.state=i.memoizedState,p.refs={},ad(i);var x=s.contextType;typeof x=="object"&&x!==null?p.context=hi(x):(x=jn(s)?as:Ln.current,p.context=Gs(i,x)),p.state=i.memoizedState,x=s.getDerivedStateFromProps,typeof x=="function"&&(yd(i,s,x,a),p.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(s=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),s!==p.state&&Vl.enqueueReplaceState(p,p.state,null),Il(i,a,p,c),p.state=i.memoizedState),typeof p.componentDidMount=="function"&&(i.flags|=4194308)}function Zs(i,s){try{var a="",c=s;do a+=ge(c),c=c.return;while(c);var p=a}catch(x){p=`
Error generating stack: `+x.message+`
`+x.stack}return{value:i,source:s,stack:p,digest:null}}function Md(i,s,a){return{value:i,source:null,stack:a??null,digest:s??null}}function Ed(i,s){try{console.error(s.value)}catch(a){setTimeout(function(){throw a})}}var PM=typeof WeakMap=="function"?WeakMap:Map;function Rg(i,s,a){a=lr(-1,a),a.tag=3,a.payload={element:null};var c=s.value;return a.callback=function(){ql||(ql=!0,kd=c),Ed(i,s)},a}function Cg(i,s,a){a=lr(-1,a),a.tag=3;var c=i.type.getDerivedStateFromError;if(typeof c=="function"){var p=s.value;a.payload=function(){return c(p)},a.callback=function(){Ed(i,s)}}var x=i.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(a.callback=function(){Ed(i,s),typeof c!="function"&&(Or===null?Or=new Set([this]):Or.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})}),a}function bg(i,s,a){var c=i.pingCache;if(c===null){c=i.pingCache=new PM;var p=new Set;c.set(s,p)}else p=c.get(s),p===void 0&&(p=new Set,c.set(s,p));p.has(a)||(p.add(a),i=WM.bind(null,i,s,a),s.then(i,i))}function Pg(i){do{var s;if((s=i.tag===13)&&(s=i.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return i;i=i.return}while(i!==null);return null}function Lg(i,s,a,c,p){return(i.mode&1)===0?(i===s?i.flags|=65536:(i.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(s=lr(-1,1),s.tag=2,Ur(a,s,1))),a.lanes|=1),i):(i.flags|=65536,i.lanes=p,i)}var LM=b.ReactCurrentOwner,Yn=!1;function zn(i,s,a,c){s.child=i===null?Zm(s,null,a,c):Ys(s,i.child,a,c)}function Dg(i,s,a,c,p){a=a.render;var x=s.ref;return $s(s,p),c=pd(i,s,a,c,x,p),a=md(),i!==null&&!Yn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~p,ur(i,s,p)):(Wt&&a&&Zc(s),s.flags|=1,zn(i,s,c,p),s.child)}function Ng(i,s,a,c,p){if(i===null){var x=a.type;return typeof x=="function"&&!Xd(x)&&x.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(s.tag=15,s.type=x,Ig(i,s,x,c,p)):(i=eu(a.type,null,c,s,s.mode,p),i.ref=s.ref,i.return=s,s.child=i)}if(x=i.child,(i.lanes&p)===0){var A=x.memoizedProps;if(a=a.compare,a=a!==null?a:ea,a(A,c)&&i.ref===s.ref)return ur(i,s,p)}return s.flags|=1,i=Vr(x,c),i.ref=s.ref,i.return=s,s.child=i}function Ig(i,s,a,c,p){if(i!==null){var x=i.memoizedProps;if(ea(x,c)&&i.ref===s.ref)if(Yn=!1,s.pendingProps=c=x,(i.lanes&p)!==0)(i.flags&131072)!==0&&(Yn=!0);else return s.lanes=i.lanes,ur(i,s,p)}return Td(i,s,a,c,p)}function Ug(i,s,a){var c=s.pendingProps,p=c.children,x=i!==null?i.memoizedState:null;if(c.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(Qs,ri),ri|=a;else{if((a&1073741824)===0)return i=x!==null?x.baseLanes|a:a,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:i,cachePool:null,transitions:null},s.updateQueue=null,Ot(Qs,ri),ri|=i,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=x!==null?x.baseLanes:a,Ot(Qs,ri),ri|=c}else x!==null?(c=x.baseLanes|a,s.memoizedState=null):c=a,Ot(Qs,ri),ri|=c;return zn(i,s,p,a),s.child}function Fg(i,s){var a=s.ref;(i===null&&a!==null||i!==null&&i.ref!==a)&&(s.flags|=512,s.flags|=2097152)}function Td(i,s,a,c,p){var x=jn(a)?as:Ln.current;return x=Gs(s,x),$s(s,p),a=pd(i,s,a,c,x,p),c=md(),i!==null&&!Yn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~p,ur(i,s,p)):(Wt&&c&&Zc(s),s.flags|=1,zn(i,s,a,p),s.child)}function Og(i,s,a,c,p){if(jn(a)){var x=!0;wl(s)}else x=!1;if($s(s,p),s.stateNode===null)Gl(i,s),wg(s,a,c),Sd(s,a,c,p),c=!0;else if(i===null){var A=s.stateNode,O=s.memoizedProps;A.props=O;var W=A.context,ce=a.contextType;typeof ce=="object"&&ce!==null?ce=hi(ce):(ce=jn(a)?as:Ln.current,ce=Gs(s,ce));var _e=a.getDerivedStateFromProps,Ee=typeof _e=="function"||typeof A.getSnapshotBeforeUpdate=="function";Ee||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(O!==c||W!==ce)&&Ag(s,A,c,ce),Ir=!1;var xe=s.memoizedState;A.state=xe,Il(s,c,A,p),W=s.memoizedState,O!==c||xe!==W||Xn.current||Ir?(typeof _e=="function"&&(yd(s,a,_e,c),W=s.memoizedState),(O=Ir||Tg(s,a,O,c,xe,W,ce))?(Ee||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(s.flags|=4194308)):(typeof A.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=c,s.memoizedState=W),A.props=c,A.state=W,A.context=ce,c=O):(typeof A.componentDidMount=="function"&&(s.flags|=4194308),c=!1)}else{A=s.stateNode,Qm(i,s),O=s.memoizedProps,ce=s.type===s.elementType?O:Ri(s.type,O),A.props=ce,Ee=s.pendingProps,xe=A.context,W=a.contextType,typeof W=="object"&&W!==null?W=hi(W):(W=jn(a)?as:Ln.current,W=Gs(s,W));var ze=a.getDerivedStateFromProps;(_e=typeof ze=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(O!==Ee||xe!==W)&&Ag(s,A,c,W),Ir=!1,xe=s.memoizedState,A.state=xe,Il(s,c,A,p);var Ye=s.memoizedState;O!==Ee||xe!==Ye||Xn.current||Ir?(typeof ze=="function"&&(yd(s,a,ze,c),Ye=s.memoizedState),(ce=Ir||Tg(s,a,ce,c,xe,Ye,W)||!1)?(_e||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(c,Ye,W),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(c,Ye,W)),typeof A.componentDidUpdate=="function"&&(s.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof A.componentDidUpdate!="function"||O===i.memoizedProps&&xe===i.memoizedState||(s.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||O===i.memoizedProps&&xe===i.memoizedState||(s.flags|=1024),s.memoizedProps=c,s.memoizedState=Ye),A.props=c,A.state=Ye,A.context=W,c=ce):(typeof A.componentDidUpdate!="function"||O===i.memoizedProps&&xe===i.memoizedState||(s.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||O===i.memoizedProps&&xe===i.memoizedState||(s.flags|=1024),c=!1)}return wd(i,s,a,c,x,p)}function wd(i,s,a,c,p,x){Fg(i,s);var A=(s.flags&128)!==0;if(!c&&!A)return p&&Hm(s,a,!1),ur(i,s,x);c=s.stateNode,LM.current=s;var O=A&&typeof a.getDerivedStateFromError!="function"?null:c.render();return s.flags|=1,i!==null&&A?(s.child=Ys(s,i.child,null,x),s.child=Ys(s,null,O,x)):zn(i,s,O,x),s.memoizedState=c.state,p&&Hm(s,a,!0),s.child}function kg(i){var s=i.stateNode;s.pendingContext?zm(i,s.pendingContext,s.pendingContext!==s.context):s.context&&zm(i,s.context,!1),ld(i,s.containerInfo)}function Bg(i,s,a,c,p){return js(),td(p),s.flags|=256,zn(i,s,a,c),s.child}var Ad={dehydrated:null,treeContext:null,retryLane:0};function Rd(i){return{baseLanes:i,cachePool:null,transitions:null}}function zg(i,s,a){var c=s.pendingProps,p=Yt.current,x=!1,A=(s.flags&128)!==0,O;if((O=A)||(O=i!==null&&i.memoizedState===null?!1:(p&2)!==0),O?(x=!0,s.flags&=-129):(i===null||i.memoizedState!==null)&&(p|=1),Ot(Yt,p&1),i===null)return ed(s),i=s.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((s.mode&1)===0?s.lanes=1:i.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(A=c.children,i=c.fallback,x?(c=s.mode,x=s.child,A={mode:"hidden",children:A},(c&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=A):x=tu(A,c,0,null),i=vs(i,c,a,null),x.return=s,i.return=s,x.sibling=i,s.child=x,s.child.memoizedState=Rd(a),s.memoizedState=Ad,i):Cd(s,A));if(p=i.memoizedState,p!==null&&(O=p.dehydrated,O!==null))return DM(i,s,A,c,O,p,a);if(x){x=c.fallback,A=s.mode,p=i.child,O=p.sibling;var W={mode:"hidden",children:c.children};return(A&1)===0&&s.child!==p?(c=s.child,c.childLanes=0,c.pendingProps=W,s.deletions=null):(c=Vr(p,W),c.subtreeFlags=p.subtreeFlags&14680064),O!==null?x=Vr(O,x):(x=vs(x,A,a,null),x.flags|=2),x.return=s,c.return=s,c.sibling=x,s.child=c,c=x,x=s.child,A=i.child.memoizedState,A=A===null?Rd(a):{baseLanes:A.baseLanes|a,cachePool:null,transitions:A.transitions},x.memoizedState=A,x.childLanes=i.childLanes&~a,s.memoizedState=Ad,c}return x=i.child,i=x.sibling,c=Vr(x,{mode:"visible",children:c.children}),(s.mode&1)===0&&(c.lanes=a),c.return=s,c.sibling=null,i!==null&&(a=s.deletions,a===null?(s.deletions=[i],s.flags|=16):a.push(i)),s.child=c,s.memoizedState=null,c}function Cd(i,s){return s=tu({mode:"visible",children:s},i.mode,0,null),s.return=i,i.child=s}function Hl(i,s,a,c){return c!==null&&td(c),Ys(s,i.child,null,a),i=Cd(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function DM(i,s,a,c,p,x,A){if(a)return s.flags&256?(s.flags&=-257,c=Md(Error(t(422))),Hl(i,s,A,c)):s.memoizedState!==null?(s.child=i.child,s.flags|=128,null):(x=c.fallback,p=s.mode,c=tu({mode:"visible",children:c.children},p,0,null),x=vs(x,p,A,null),x.flags|=2,c.return=s,x.return=s,c.sibling=x,s.child=c,(s.mode&1)!==0&&Ys(s,i.child,null,A),s.child.memoizedState=Rd(A),s.memoizedState=Ad,x);if((s.mode&1)===0)return Hl(i,s,A,null);if(p.data==="$!"){if(c=p.nextSibling&&p.nextSibling.dataset,c)var O=c.dgst;return c=O,x=Error(t(419)),c=Md(x,c,void 0),Hl(i,s,A,c)}if(O=(A&i.childLanes)!==0,Yn||O){if(c=_n,c!==null){switch(A&-A){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(c.suspendedLanes|A))!==0?0:p,p!==0&&p!==x.retryLane&&(x.retryLane=p,ar(i,p),Pi(c,i,p,-1))}return Wd(),c=Md(Error(t(421))),Hl(i,s,A,c)}return p.data==="$?"?(s.flags|=128,s.child=i.child,s=XM.bind(null,i),p._reactRetry=s,null):(i=x.treeContext,ii=Pr(p.nextSibling),ni=s,Wt=!0,Ai=null,i!==null&&(di[fi++]=sr,di[fi++]=or,di[fi++]=ls,sr=i.id,or=i.overflow,ls=s),s=Cd(s,c.children),s.flags|=4096,s)}function Vg(i,s,a){i.lanes|=s;var c=i.alternate;c!==null&&(c.lanes|=s),sd(i.return,s,a)}function bd(i,s,a,c,p){var x=i.memoizedState;x===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:p}:(x.isBackwards=s,x.rendering=null,x.renderingStartTime=0,x.last=c,x.tail=a,x.tailMode=p)}function Hg(i,s,a){var c=s.pendingProps,p=c.revealOrder,x=c.tail;if(zn(i,s,c.children,a),c=Yt.current,(c&2)!==0)c=c&1|2,s.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&Vg(i,a,s);else if(i.tag===19)Vg(i,a,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}c&=1}if(Ot(Yt,c),(s.mode&1)===0)s.memoizedState=null;else switch(p){case"forwards":for(a=s.child,p=null;a!==null;)i=a.alternate,i!==null&&Ul(i)===null&&(p=a),a=a.sibling;a=p,a===null?(p=s.child,s.child=null):(p=a.sibling,a.sibling=null),bd(s,!1,p,a,x);break;case"backwards":for(a=null,p=s.child,s.child=null;p!==null;){if(i=p.alternate,i!==null&&Ul(i)===null){s.child=p;break}i=p.sibling,p.sibling=a,a=p,p=i}bd(s,!0,a,null,x);break;case"together":bd(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function Gl(i,s){(s.mode&1)===0&&i!==null&&(i.alternate=null,s.alternate=null,s.flags|=2)}function ur(i,s,a){if(i!==null&&(s.dependencies=i.dependencies),hs|=s.lanes,(a&s.childLanes)===0)return null;if(i!==null&&s.child!==i.child)throw Error(t(153));if(s.child!==null){for(i=s.child,a=Vr(i,i.pendingProps),s.child=a,a.return=s;i.sibling!==null;)i=i.sibling,a=a.sibling=Vr(i,i.pendingProps),a.return=s;a.sibling=null}return s.child}function NM(i,s,a){switch(s.tag){case 3:kg(s),js();break;case 5:ng(s);break;case 1:jn(s.type)&&wl(s);break;case 4:ld(s,s.stateNode.containerInfo);break;case 10:var c=s.type._context,p=s.memoizedProps.value;Ot(Ll,c._currentValue),c._currentValue=p;break;case 13:if(c=s.memoizedState,c!==null)return c.dehydrated!==null?(Ot(Yt,Yt.current&1),s.flags|=128,null):(a&s.child.childLanes)!==0?zg(i,s,a):(Ot(Yt,Yt.current&1),i=ur(i,s,a),i!==null?i.sibling:null);Ot(Yt,Yt.current&1);break;case 19:if(c=(a&s.childLanes)!==0,(i.flags&128)!==0){if(c)return Hg(i,s,a);s.flags|=128}if(p=s.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ot(Yt,Yt.current),c)break;return null;case 22:case 23:return s.lanes=0,Ug(i,s,a)}return ur(i,s,a)}var Gg,Pd,Wg,Xg;Gg=function(i,s){for(var a=s.child;a!==null;){if(a.tag===5||a.tag===6)i.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Pd=function(){},Wg=function(i,s,a,c){var p=i.memoizedProps;if(p!==c){i=s.stateNode,ds(Gi.current);var x=null;switch(a){case"input":p=pt(i,p),c=pt(i,c),x=[];break;case"select":p=Z({},p,{value:void 0}),c=Z({},c,{value:void 0}),x=[];break;case"textarea":p=bn(i,p),c=bn(i,c),x=[];break;default:typeof p.onClick!="function"&&typeof c.onClick=="function"&&(i.onclick=Ml)}me(a,c);var A;a=null;for(ce in p)if(!c.hasOwnProperty(ce)&&p.hasOwnProperty(ce)&&p[ce]!=null)if(ce==="style"){var O=p[ce];for(A in O)O.hasOwnProperty(A)&&(a||(a={}),a[A]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?x||(x=[]):(x=x||[]).push(ce,null));for(ce in c){var W=c[ce];if(O=p!=null?p[ce]:void 0,c.hasOwnProperty(ce)&&W!==O&&(W!=null||O!=null))if(ce==="style")if(O){for(A in O)!O.hasOwnProperty(A)||W&&W.hasOwnProperty(A)||(a||(a={}),a[A]="");for(A in W)W.hasOwnProperty(A)&&O[A]!==W[A]&&(a||(a={}),a[A]=W[A])}else a||(x||(x=[]),x.push(ce,a)),a=W;else ce==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,O=O?O.__html:void 0,W!=null&&O!==W&&(x=x||[]).push(ce,W)):ce==="children"?typeof W!="string"&&typeof W!="number"||(x=x||[]).push(ce,""+W):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(W!=null&&ce==="onScroll"&&kt("scroll",i),x||O===W||(x=[])):(x=x||[]).push(ce,W))}a&&(x=x||[]).push("style",a);var ce=x;(s.updateQueue=ce)&&(s.flags|=4)}},Xg=function(i,s,a,c){a!==c&&(s.flags|=4)};function ma(i,s){if(!Wt)switch(i.tailMode){case"hidden":s=i.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?i.tail=null:a.sibling=null;break;case"collapsed":a=i.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:c.sibling=null}}function Nn(i){var s=i.alternate!==null&&i.alternate.child===i.child,a=0,c=0;if(s)for(var p=i.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags&14680064,c|=p.flags&14680064,p.return=i,p=p.sibling;else for(p=i.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=i,p=p.sibling;return i.subtreeFlags|=c,i.childLanes=a,s}function IM(i,s,a){var c=s.pendingProps;switch(Jc(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Nn(s),null;case 1:return jn(s.type)&&Tl(),Nn(s),null;case 3:return c=s.stateNode,Ks(),Bt(Xn),Bt(Ln),dd(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(i===null||i.child===null)&&(bl(s)?s.flags|=4:i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,Ai!==null&&(Vd(Ai),Ai=null))),Pd(i,s),Nn(s),null;case 5:ud(s);var p=ds(ca.current);if(a=s.type,i!==null&&s.stateNode!=null)Wg(i,s,a,c,p),i.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!c){if(s.stateNode===null)throw Error(t(166));return Nn(s),null}if(i=ds(Gi.current),bl(s)){c=s.stateNode,a=s.type;var x=s.memoizedProps;switch(c[Hi]=s,c[sa]=x,i=(s.mode&1)!==0,a){case"dialog":kt("cancel",c),kt("close",c);break;case"iframe":case"object":case"embed":kt("load",c);break;case"video":case"audio":for(p=0;p<na.length;p++)kt(na[p],c);break;case"source":kt("error",c);break;case"img":case"image":case"link":kt("error",c),kt("load",c);break;case"details":kt("toggle",c);break;case"input":on(c,x),kt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!x.multiple},kt("invalid",c);break;case"textarea":kn(c,x),kt("invalid",c)}me(a,x),p=null;for(var A in x)if(x.hasOwnProperty(A)){var O=x[A];A==="children"?typeof O=="string"?c.textContent!==O&&(x.suppressHydrationWarning!==!0&&Sl(c.textContent,O,i),p=["children",O]):typeof O=="number"&&c.textContent!==""+O&&(x.suppressHydrationWarning!==!0&&Sl(c.textContent,O,i),p=["children",""+O]):o.hasOwnProperty(A)&&O!=null&&A==="onScroll"&&kt("scroll",c)}switch(a){case"input":et(c),Ft(c,x,!0);break;case"textarea":et(c),Bn(c);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(c.onclick=Ml)}c=p,s.updateQueue=c,c!==null&&(s.flags|=4)}else{A=p.nodeType===9?p:p.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=Nt(a)),i==="http://www.w3.org/1999/xhtml"?a==="script"?(i=A.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof c.is=="string"?i=A.createElement(a,{is:c.is}):(i=A.createElement(a),a==="select"&&(A=i,c.multiple?A.multiple=!0:c.size&&(A.size=c.size))):i=A.createElementNS(i,a),i[Hi]=s,i[sa]=c,Gg(i,s,!1,!1),s.stateNode=i;e:{switch(A=Ce(a,c),a){case"dialog":kt("cancel",i),kt("close",i),p=c;break;case"iframe":case"object":case"embed":kt("load",i),p=c;break;case"video":case"audio":for(p=0;p<na.length;p++)kt(na[p],i);p=c;break;case"source":kt("error",i),p=c;break;case"img":case"image":case"link":kt("error",i),kt("load",i),p=c;break;case"details":kt("toggle",i),p=c;break;case"input":on(i,c),p=pt(i,c),kt("invalid",i);break;case"option":p=c;break;case"select":i._wrapperState={wasMultiple:!!c.multiple},p=Z({},c,{value:void 0}),kt("invalid",i);break;case"textarea":kn(i,c),p=bn(i,c),kt("invalid",i);break;default:p=c}me(a,p),O=p;for(x in O)if(O.hasOwnProperty(x)){var W=O[x];x==="style"?te(i,W):x==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&Jt(i,W)):x==="children"?typeof W=="string"?(a!=="textarea"||W!=="")&&Qe(i,W):typeof W=="number"&&Qe(i,""+W):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(o.hasOwnProperty(x)?W!=null&&x==="onScroll"&&kt("scroll",i):W!=null&&L(i,x,W,A))}switch(a){case"input":et(i),Ft(i,c,!1);break;case"textarea":et(i),Bn(i);break;case"option":c.value!=null&&i.setAttribute("value",""+ve(c.value));break;case"select":i.multiple=!!c.multiple,x=c.value,x!=null?un(i,!!c.multiple,x,!1):c.defaultValue!=null&&un(i,!!c.multiple,c.defaultValue,!0);break;default:typeof p.onClick=="function"&&(i.onclick=Ml)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return Nn(s),null;case 6:if(i&&s.stateNode!=null)Xg(i,s,i.memoizedProps,c);else{if(typeof c!="string"&&s.stateNode===null)throw Error(t(166));if(a=ds(ca.current),ds(Gi.current),bl(s)){if(c=s.stateNode,a=s.memoizedProps,c[Hi]=s,(x=c.nodeValue!==a)&&(i=ni,i!==null))switch(i.tag){case 3:Sl(c.nodeValue,a,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&Sl(c.nodeValue,a,(i.mode&1)!==0)}x&&(s.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Hi]=s,s.stateNode=c}return Nn(s),null;case 13:if(Bt(Yt),c=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(Wt&&ii!==null&&(s.mode&1)!==0&&(s.flags&128)===0)qm(),js(),s.flags|=98560,x=!1;else if(x=bl(s),c!==null&&c.dehydrated!==null){if(i===null){if(!x)throw Error(t(318));if(x=s.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[Hi]=s}else js(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;Nn(s),x=!1}else Ai!==null&&(Vd(Ai),Ai=null),x=!0;if(!x)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=a,s):(c=c!==null,c!==(i!==null&&i.memoizedState!==null)&&c&&(s.child.flags|=8192,(s.mode&1)!==0&&(i===null||(Yt.current&1)!==0?hn===0&&(hn=3):Wd())),s.updateQueue!==null&&(s.flags|=4),Nn(s),null);case 4:return Ks(),Pd(i,s),i===null&&ia(s.stateNode.containerInfo),Nn(s),null;case 10:return rd(s.type._context),Nn(s),null;case 17:return jn(s.type)&&Tl(),Nn(s),null;case 19:if(Bt(Yt),x=s.memoizedState,x===null)return Nn(s),null;if(c=(s.flags&128)!==0,A=x.rendering,A===null)if(c)ma(x,!1);else{if(hn!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(A=Ul(i),A!==null){for(s.flags|=128,ma(x,!1),c=A.updateQueue,c!==null&&(s.updateQueue=c,s.flags|=4),s.subtreeFlags=0,c=a,a=s.child;a!==null;)x=a,i=c,x.flags&=14680066,A=x.alternate,A===null?(x.childLanes=0,x.lanes=i,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=A.childLanes,x.lanes=A.lanes,x.child=A.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=A.memoizedProps,x.memoizedState=A.memoizedState,x.updateQueue=A.updateQueue,x.type=A.type,i=A.dependencies,x.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),a=a.sibling;return Ot(Yt,Yt.current&1|2),s.child}i=i.sibling}x.tail!==null&&Ht()>eo&&(s.flags|=128,c=!0,ma(x,!1),s.lanes=4194304)}else{if(!c)if(i=Ul(A),i!==null){if(s.flags|=128,c=!0,a=i.updateQueue,a!==null&&(s.updateQueue=a,s.flags|=4),ma(x,!0),x.tail===null&&x.tailMode==="hidden"&&!A.alternate&&!Wt)return Nn(s),null}else 2*Ht()-x.renderingStartTime>eo&&a!==1073741824&&(s.flags|=128,c=!0,ma(x,!1),s.lanes=4194304);x.isBackwards?(A.sibling=s.child,s.child=A):(a=x.last,a!==null?a.sibling=A:s.child=A,x.last=A)}return x.tail!==null?(s=x.tail,x.rendering=s,x.tail=s.sibling,x.renderingStartTime=Ht(),s.sibling=null,a=Yt.current,Ot(Yt,c?a&1|2:a&1),s):(Nn(s),null);case 22:case 23:return Gd(),c=s.memoizedState!==null,i!==null&&i.memoizedState!==null!==c&&(s.flags|=8192),c&&(s.mode&1)!==0?(ri&1073741824)!==0&&(Nn(s),s.subtreeFlags&6&&(s.flags|=8192)):Nn(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function UM(i,s){switch(Jc(s),s.tag){case 1:return jn(s.type)&&Tl(),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return Ks(),Bt(Xn),Bt(Ln),dd(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 5:return ud(s),null;case 13:if(Bt(Yt),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(t(340));js()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return Bt(Yt),null;case 4:return Ks(),null;case 10:return rd(s.type._context),null;case 22:case 23:return Gd(),null;case 24:return null;default:return null}}var Wl=!1,In=!1,FM=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function Js(i,s){var a=i.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){en(i,s,c)}else a.current=null}function Ld(i,s,a){try{a()}catch(c){en(i,s,c)}}var jg=!1;function OM(i,s){if(Gc=cl,i=Tm(),Uc(i)){if("selectionStart"in i)var a={start:i.selectionStart,end:i.selectionEnd};else e:{a=(a=i.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var p=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{a.nodeType,x.nodeType}catch{a=null;break e}var A=0,O=-1,W=-1,ce=0,_e=0,Ee=i,xe=null;t:for(;;){for(var ze;Ee!==a||p!==0&&Ee.nodeType!==3||(O=A+p),Ee!==x||c!==0&&Ee.nodeType!==3||(W=A+c),Ee.nodeType===3&&(A+=Ee.nodeValue.length),(ze=Ee.firstChild)!==null;)xe=Ee,Ee=ze;for(;;){if(Ee===i)break t;if(xe===a&&++ce===p&&(O=A),xe===x&&++_e===c&&(W=A),(ze=Ee.nextSibling)!==null)break;Ee=xe,xe=Ee.parentNode}Ee=ze}a=O===-1||W===-1?null:{start:O,end:W}}else a=null}a=a||{start:0,end:0}}else a=null;for(Wc={focusedElem:i,selectionRange:a},cl=!1,Ge=s;Ge!==null;)if(s=Ge,i=s.child,(s.subtreeFlags&1028)!==0&&i!==null)i.return=s,Ge=i;else for(;Ge!==null;){s=Ge;try{var Ye=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(Ye!==null){var qe=Ye.memoizedProps,rn=Ye.memoizedState,ne=s.stateNode,X=ne.getSnapshotBeforeUpdate(s.elementType===s.type?qe:Ri(s.type,qe),rn);ne.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var ae=s.stateNode.containerInfo;ae.nodeType===1?ae.textContent="":ae.nodeType===9&&ae.documentElement&&ae.removeChild(ae.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Re){en(s,s.return,Re)}if(i=s.sibling,i!==null){i.return=s.return,Ge=i;break}Ge=s.return}return Ye=jg,jg=!1,Ye}function ga(i,s,a){var c=s.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var p=c=c.next;do{if((p.tag&i)===i){var x=p.destroy;p.destroy=void 0,x!==void 0&&Ld(s,a,x)}p=p.next}while(p!==c)}}function Xl(i,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&i)===i){var c=a.create;a.destroy=c()}a=a.next}while(a!==s)}}function Dd(i){var s=i.ref;if(s!==null){var a=i.stateNode;switch(i.tag){case 5:i=a;break;default:i=a}typeof s=="function"?s(i):s.current=i}}function Yg(i){var s=i.alternate;s!==null&&(i.alternate=null,Yg(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&(delete s[Hi],delete s[sa],delete s[qc],delete s[_M],delete s[yM])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function qg(i){return i.tag===5||i.tag===3||i.tag===4}function $g(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||qg(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function Nd(i,s,a){var c=i.tag;if(c===5||c===6)i=i.stateNode,s?a.nodeType===8?a.parentNode.insertBefore(i,s):a.insertBefore(i,s):(a.nodeType===8?(s=a.parentNode,s.insertBefore(i,a)):(s=a,s.appendChild(i)),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=Ml));else if(c!==4&&(i=i.child,i!==null))for(Nd(i,s,a),i=i.sibling;i!==null;)Nd(i,s,a),i=i.sibling}function Id(i,s,a){var c=i.tag;if(c===5||c===6)i=i.stateNode,s?a.insertBefore(i,s):a.appendChild(i);else if(c!==4&&(i=i.child,i!==null))for(Id(i,s,a),i=i.sibling;i!==null;)Id(i,s,a),i=i.sibling}var wn=null,Ci=!1;function Fr(i,s,a){for(a=a.child;a!==null;)Kg(i,s,a),a=a.sibling}function Kg(i,s,a){if(oe&&typeof oe.onCommitFiberUnmount=="function")try{oe.onCommitFiberUnmount(H,a)}catch{}switch(a.tag){case 5:In||Js(a,s);case 6:var c=wn,p=Ci;wn=null,Fr(i,s,a),wn=c,Ci=p,wn!==null&&(Ci?(i=wn,a=a.stateNode,i.nodeType===8?i.parentNode.removeChild(a):i.removeChild(a)):wn.removeChild(a.stateNode));break;case 18:wn!==null&&(Ci?(i=wn,a=a.stateNode,i.nodeType===8?Yc(i.parentNode,a):i.nodeType===1&&Yc(i,a),qo(i)):Yc(wn,a.stateNode));break;case 4:c=wn,p=Ci,wn=a.stateNode.containerInfo,Ci=!0,Fr(i,s,a),wn=c,Ci=p;break;case 0:case 11:case 14:case 15:if(!In&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){p=c=c.next;do{var x=p,A=x.destroy;x=x.tag,A!==void 0&&((x&2)!==0||(x&4)!==0)&&Ld(a,s,A),p=p.next}while(p!==c)}Fr(i,s,a);break;case 1:if(!In&&(Js(a,s),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(O){en(a,s,O)}Fr(i,s,a);break;case 21:Fr(i,s,a);break;case 22:a.mode&1?(In=(c=In)||a.memoizedState!==null,Fr(i,s,a),In=c):Fr(i,s,a);break;default:Fr(i,s,a)}}function Zg(i){var s=i.updateQueue;if(s!==null){i.updateQueue=null;var a=i.stateNode;a===null&&(a=i.stateNode=new FM),s.forEach(function(c){var p=jM.bind(null,i,c);a.has(c)||(a.add(c),c.then(p,p))})}}function bi(i,s){var a=s.deletions;if(a!==null)for(var c=0;c<a.length;c++){var p=a[c];try{var x=i,A=s,O=A;e:for(;O!==null;){switch(O.tag){case 5:wn=O.stateNode,Ci=!1;break e;case 3:wn=O.stateNode.containerInfo,Ci=!0;break e;case 4:wn=O.stateNode.containerInfo,Ci=!0;break e}O=O.return}if(wn===null)throw Error(t(160));Kg(x,A,p),wn=null,Ci=!1;var W=p.alternate;W!==null&&(W.return=null),p.return=null}catch(ce){en(p,s,ce)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)Jg(s,i),s=s.sibling}function Jg(i,s){var a=i.alternate,c=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(bi(s,i),Xi(i),c&4){try{ga(3,i,i.return),Xl(3,i)}catch(qe){en(i,i.return,qe)}try{ga(5,i,i.return)}catch(qe){en(i,i.return,qe)}}break;case 1:bi(s,i),Xi(i),c&512&&a!==null&&Js(a,a.return);break;case 5:if(bi(s,i),Xi(i),c&512&&a!==null&&Js(a,a.return),i.flags&32){var p=i.stateNode;try{Qe(p,"")}catch(qe){en(i,i.return,qe)}}if(c&4&&(p=i.stateNode,p!=null)){var x=i.memoizedProps,A=a!==null?a.memoizedProps:x,O=i.type,W=i.updateQueue;if(i.updateQueue=null,W!==null)try{O==="input"&&x.type==="radio"&&x.name!=null&&Zt(p,x),Ce(O,A);var ce=Ce(O,x);for(A=0;A<W.length;A+=2){var _e=W[A],Ee=W[A+1];_e==="style"?te(p,Ee):_e==="dangerouslySetInnerHTML"?Jt(p,Ee):_e==="children"?Qe(p,Ee):L(p,_e,Ee,ce)}switch(O){case"input":gn(p,x);break;case"textarea":Y(p,x);break;case"select":var xe=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!x.multiple;var ze=x.value;ze!=null?un(p,!!x.multiple,ze,!1):xe!==!!x.multiple&&(x.defaultValue!=null?un(p,!!x.multiple,x.defaultValue,!0):un(p,!!x.multiple,x.multiple?[]:"",!1))}p[sa]=x}catch(qe){en(i,i.return,qe)}}break;case 6:if(bi(s,i),Xi(i),c&4){if(i.stateNode===null)throw Error(t(162));p=i.stateNode,x=i.memoizedProps;try{p.nodeValue=x}catch(qe){en(i,i.return,qe)}}break;case 3:if(bi(s,i),Xi(i),c&4&&a!==null&&a.memoizedState.isDehydrated)try{qo(s.containerInfo)}catch(qe){en(i,i.return,qe)}break;case 4:bi(s,i),Xi(i);break;case 13:bi(s,i),Xi(i),p=i.child,p.flags&8192&&(x=p.memoizedState!==null,p.stateNode.isHidden=x,!x||p.alternate!==null&&p.alternate.memoizedState!==null||(Od=Ht())),c&4&&Zg(i);break;case 22:if(_e=a!==null&&a.memoizedState!==null,i.mode&1?(In=(ce=In)||_e,bi(s,i),In=ce):bi(s,i),Xi(i),c&8192){if(ce=i.memoizedState!==null,(i.stateNode.isHidden=ce)&&!_e&&(i.mode&1)!==0)for(Ge=i,_e=i.child;_e!==null;){for(Ee=Ge=_e;Ge!==null;){switch(xe=Ge,ze=xe.child,xe.tag){case 0:case 11:case 14:case 15:ga(4,xe,xe.return);break;case 1:Js(xe,xe.return);var Ye=xe.stateNode;if(typeof Ye.componentWillUnmount=="function"){c=xe,a=xe.return;try{s=c,Ye.props=s.memoizedProps,Ye.state=s.memoizedState,Ye.componentWillUnmount()}catch(qe){en(c,a,qe)}}break;case 5:Js(xe,xe.return);break;case 22:if(xe.memoizedState!==null){t0(Ee);continue}}ze!==null?(ze.return=xe,Ge=ze):t0(Ee)}_e=_e.sibling}e:for(_e=null,Ee=i;;){if(Ee.tag===5){if(_e===null){_e=Ee;try{p=Ee.stateNode,ce?(x=p.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(O=Ee.stateNode,W=Ee.memoizedProps.style,A=W!=null&&W.hasOwnProperty("display")?W.display:null,O.style.display=R("display",A))}catch(qe){en(i,i.return,qe)}}}else if(Ee.tag===6){if(_e===null)try{Ee.stateNode.nodeValue=ce?"":Ee.memoizedProps}catch(qe){en(i,i.return,qe)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===i)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===i)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===i)break e;_e===Ee&&(_e=null),Ee=Ee.return}_e===Ee&&(_e=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:bi(s,i),Xi(i),c&4&&Zg(i);break;case 21:break;default:bi(s,i),Xi(i)}}function Xi(i){var s=i.flags;if(s&2){try{e:{for(var a=i.return;a!==null;){if(qg(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var p=c.stateNode;c.flags&32&&(Qe(p,""),c.flags&=-33);var x=$g(i);Id(i,x,p);break;case 3:case 4:var A=c.stateNode.containerInfo,O=$g(i);Nd(i,O,A);break;default:throw Error(t(161))}}catch(W){en(i,i.return,W)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function kM(i,s,a){Ge=i,Qg(i)}function Qg(i,s,a){for(var c=(i.mode&1)!==0;Ge!==null;){var p=Ge,x=p.child;if(p.tag===22&&c){var A=p.memoizedState!==null||Wl;if(!A){var O=p.alternate,W=O!==null&&O.memoizedState!==null||In;O=Wl;var ce=In;if(Wl=A,(In=W)&&!ce)for(Ge=p;Ge!==null;)A=Ge,W=A.child,A.tag===22&&A.memoizedState!==null?n0(p):W!==null?(W.return=A,Ge=W):n0(p);for(;x!==null;)Ge=x,Qg(x),x=x.sibling;Ge=p,Wl=O,In=ce}e0(i)}else(p.subtreeFlags&8772)!==0&&x!==null?(x.return=p,Ge=x):e0(i)}}function e0(i){for(;Ge!==null;){var s=Ge;if((s.flags&8772)!==0){var a=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:In||Xl(5,s);break;case 1:var c=s.stateNode;if(s.flags&4&&!In)if(a===null)c.componentDidMount();else{var p=s.elementType===s.type?a.memoizedProps:Ri(s.type,a.memoizedProps);c.componentDidUpdate(p,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var x=s.updateQueue;x!==null&&tg(s,x,c);break;case 3:var A=s.updateQueue;if(A!==null){if(a=null,s.child!==null)switch(s.child.tag){case 5:a=s.child.stateNode;break;case 1:a=s.child.stateNode}tg(s,A,a)}break;case 5:var O=s.stateNode;if(a===null&&s.flags&4){a=O;var W=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&a.focus();break;case"img":W.src&&(a.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var ce=s.alternate;if(ce!==null){var _e=ce.memoizedState;if(_e!==null){var Ee=_e.dehydrated;Ee!==null&&qo(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}In||s.flags&512&&Dd(s)}catch(xe){en(s,s.return,xe)}}if(s===i){Ge=null;break}if(a=s.sibling,a!==null){a.return=s.return,Ge=a;break}Ge=s.return}}function t0(i){for(;Ge!==null;){var s=Ge;if(s===i){Ge=null;break}var a=s.sibling;if(a!==null){a.return=s.return,Ge=a;break}Ge=s.return}}function n0(i){for(;Ge!==null;){var s=Ge;try{switch(s.tag){case 0:case 11:case 15:var a=s.return;try{Xl(4,s)}catch(W){en(s,a,W)}break;case 1:var c=s.stateNode;if(typeof c.componentDidMount=="function"){var p=s.return;try{c.componentDidMount()}catch(W){en(s,p,W)}}var x=s.return;try{Dd(s)}catch(W){en(s,x,W)}break;case 5:var A=s.return;try{Dd(s)}catch(W){en(s,A,W)}}}catch(W){en(s,s.return,W)}if(s===i){Ge=null;break}var O=s.sibling;if(O!==null){O.return=s.return,Ge=O;break}Ge=s.return}}var BM=Math.ceil,jl=b.ReactCurrentDispatcher,Ud=b.ReactCurrentOwner,mi=b.ReactCurrentBatchConfig,Et=0,_n=null,an=null,An=0,ri=0,Qs=Lr(0),hn=0,va=null,hs=0,Yl=0,Fd=0,xa=null,qn=null,Od=0,eo=1/0,cr=null,ql=!1,kd=null,Or=null,$l=!1,kr=null,Kl=0,_a=0,Bd=null,Zl=-1,Jl=0;function Vn(){return(Et&6)!==0?Ht():Zl!==-1?Zl:Zl=Ht()}function Br(i){return(i.mode&1)===0?1:(Et&2)!==0&&An!==0?An&-An:MM.transition!==null?(Jl===0&&(Jl=Pt()),Jl):(i=Ke,i!==0||(i=window.event,i=i===void 0?16:rm(i.type)),i)}function Pi(i,s,a,c){if(50<_a)throw _a=0,Bd=null,Error(t(185));Qt(i,a,c),((Et&2)===0||i!==_n)&&(i===_n&&((Et&2)===0&&(Yl|=a),hn===4&&zr(i,An)),$n(i,c),a===1&&Et===0&&(s.mode&1)===0&&(eo=Ht()+500,Al&&Nr()))}function $n(i,s){var a=i.callbackNode;gt(i,s);var c=ht(i,i===_n?An:0);if(c===0)a!==null&&Go(a),i.callbackNode=null,i.callbackPriority=0;else if(s=c&-c,i.callbackPriority!==s){if(a!=null&&Go(a),s===1)i.tag===0?SM(r0.bind(null,i)):Gm(r0.bind(null,i)),vM(function(){(Et&6)===0&&Nr()}),a=null;else{switch(zi(c)){case 1:a=Wo;break;case 4:a=al;break;case 16:a=Ns;break;case 536870912:a=P;break;default:a=Ns}a=f0(a,i0.bind(null,i))}i.callbackPriority=s,i.callbackNode=a}}function i0(i,s){if(Zl=-1,Jl=0,(Et&6)!==0)throw Error(t(327));var a=i.callbackNode;if(to()&&i.callbackNode!==a)return null;var c=ht(i,i===_n?An:0);if(c===0)return null;if((c&30)!==0||(c&i.expiredLanes)!==0||s)s=Ql(i,c);else{s=c;var p=Et;Et|=2;var x=o0();(_n!==i||An!==s)&&(cr=null,eo=Ht()+500,ms(i,s));do try{HM();break}catch(O){s0(i,O)}while(!0);id(),jl.current=x,Et=p,an!==null?s=0:(_n=null,An=0,s=hn)}if(s!==0){if(s===2&&(p=Gt(i),p!==0&&(c=p,s=zd(i,p))),s===1)throw a=va,ms(i,0),zr(i,c),$n(i,Ht()),a;if(s===6)zr(i,c);else{if(p=i.current.alternate,(c&30)===0&&!zM(p)&&(s=Ql(i,c),s===2&&(x=Gt(i),x!==0&&(c=x,s=zd(i,x))),s===1))throw a=va,ms(i,0),zr(i,c),$n(i,Ht()),a;switch(i.finishedWork=p,i.finishedLanes=c,s){case 0:case 1:throw Error(t(345));case 2:gs(i,qn,cr);break;case 3:if(zr(i,c),(c&130023424)===c&&(s=Od+500-Ht(),10<s)){if(ht(i,0)!==0)break;if(p=i.suspendedLanes,(p&c)!==c){Vn(),i.pingedLanes|=i.suspendedLanes&p;break}i.timeoutHandle=jc(gs.bind(null,i,qn,cr),s);break}gs(i,qn,cr);break;case 4:if(zr(i,c),(c&4194240)===c)break;for(s=i.eventTimes,p=-1;0<c;){var A=31-Q(c);x=1<<A,A=s[A],A>p&&(p=A),c&=~x}if(c=p,c=Ht()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*BM(c/1960))-c,10<c){i.timeoutHandle=jc(gs.bind(null,i,qn,cr),c);break}gs(i,qn,cr);break;case 5:gs(i,qn,cr);break;default:throw Error(t(329))}}}return $n(i,Ht()),i.callbackNode===a?i0.bind(null,i):null}function zd(i,s){var a=xa;return i.current.memoizedState.isDehydrated&&(ms(i,s).flags|=256),i=Ql(i,s),i!==2&&(s=qn,qn=a,s!==null&&Vd(s)),i}function Vd(i){qn===null?qn=i:qn.push.apply(qn,i)}function zM(i){for(var s=i;;){if(s.flags&16384){var a=s.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var p=a[c],x=p.getSnapshot;p=p.value;try{if(!wi(x(),p))return!1}catch{return!1}}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function zr(i,s){for(s&=~Fd,s&=~Yl,i.suspendedLanes|=s,i.pingedLanes&=~s,i=i.expirationTimes;0<s;){var a=31-Q(s),c=1<<a;i[a]=-1,s&=~c}}function r0(i){if((Et&6)!==0)throw Error(t(327));to();var s=ht(i,0);if((s&1)===0)return $n(i,Ht()),null;var a=Ql(i,s);if(i.tag!==0&&a===2){var c=Gt(i);c!==0&&(s=c,a=zd(i,c))}if(a===1)throw a=va,ms(i,0),zr(i,s),$n(i,Ht()),a;if(a===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=s,gs(i,qn,cr),$n(i,Ht()),null}function Hd(i,s){var a=Et;Et|=1;try{return i(s)}finally{Et=a,Et===0&&(eo=Ht()+500,Al&&Nr())}}function ps(i){kr!==null&&kr.tag===0&&(Et&6)===0&&to();var s=Et;Et|=1;var a=mi.transition,c=Ke;try{if(mi.transition=null,Ke=1,i)return i()}finally{Ke=c,mi.transition=a,Et=s,(Et&6)===0&&Nr()}}function Gd(){ri=Qs.current,Bt(Qs)}function ms(i,s){i.finishedWork=null,i.finishedLanes=0;var a=i.timeoutHandle;if(a!==-1&&(i.timeoutHandle=-1,gM(a)),an!==null)for(a=an.return;a!==null;){var c=a;switch(Jc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Tl();break;case 3:Ks(),Bt(Xn),Bt(Ln),dd();break;case 5:ud(c);break;case 4:Ks();break;case 13:Bt(Yt);break;case 19:Bt(Yt);break;case 10:rd(c.type._context);break;case 22:case 23:Gd()}a=a.return}if(_n=i,an=i=Vr(i.current,null),An=ri=s,hn=0,va=null,Fd=Yl=hs=0,qn=xa=null,cs!==null){for(s=0;s<cs.length;s++)if(a=cs[s],c=a.interleaved,c!==null){a.interleaved=null;var p=c.next,x=a.pending;if(x!==null){var A=x.next;x.next=p,c.next=A}a.pending=c}cs=null}return i}function s0(i,s){do{var a=an;try{if(id(),Fl.current=zl,Ol){for(var c=qt.memoizedState;c!==null;){var p=c.queue;p!==null&&(p.pending=null),c=c.next}Ol=!1}if(fs=0,xn=fn=qt=null,da=!1,fa=0,Ud.current=null,a===null||a.return===null){hn=1,va=s,an=null;break}e:{var x=i,A=a.return,O=a,W=s;if(s=An,O.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var ce=W,_e=O,Ee=_e.tag;if((_e.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var xe=_e.alternate;xe?(_e.updateQueue=xe.updateQueue,_e.memoizedState=xe.memoizedState,_e.lanes=xe.lanes):(_e.updateQueue=null,_e.memoizedState=null)}var ze=Pg(A);if(ze!==null){ze.flags&=-257,Lg(ze,A,O,x,s),ze.mode&1&&bg(x,ce,s),s=ze,W=ce;var Ye=s.updateQueue;if(Ye===null){var qe=new Set;qe.add(W),s.updateQueue=qe}else Ye.add(W);break e}else{if((s&1)===0){bg(x,ce,s),Wd();break e}W=Error(t(426))}}else if(Wt&&O.mode&1){var rn=Pg(A);if(rn!==null){(rn.flags&65536)===0&&(rn.flags|=256),Lg(rn,A,O,x,s),td(Zs(W,O));break e}}x=W=Zs(W,O),hn!==4&&(hn=2),xa===null?xa=[x]:xa.push(x),x=A;do{switch(x.tag){case 3:x.flags|=65536,s&=-s,x.lanes|=s;var ne=Rg(x,W,s);eg(x,ne);break e;case 1:O=W;var X=x.type,ae=x.stateNode;if((x.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||ae!==null&&typeof ae.componentDidCatch=="function"&&(Or===null||!Or.has(ae)))){x.flags|=65536,s&=-s,x.lanes|=s;var Re=Cg(x,O,s);eg(x,Re);break e}}x=x.return}while(x!==null)}l0(a)}catch(Ze){s=Ze,an===a&&a!==null&&(an=a=a.return);continue}break}while(!0)}function o0(){var i=jl.current;return jl.current=zl,i===null?zl:i}function Wd(){(hn===0||hn===3||hn===2)&&(hn=4),_n===null||(hs&268435455)===0&&(Yl&268435455)===0||zr(_n,An)}function Ql(i,s){var a=Et;Et|=2;var c=o0();(_n!==i||An!==s)&&(cr=null,ms(i,s));do try{VM();break}catch(p){s0(i,p)}while(!0);if(id(),Et=a,jl.current=c,an!==null)throw Error(t(261));return _n=null,An=0,hn}function VM(){for(;an!==null;)a0(an)}function HM(){for(;an!==null&&!ss();)a0(an)}function a0(i){var s=d0(i.alternate,i,ri);i.memoizedProps=i.pendingProps,s===null?l0(i):an=s,Ud.current=null}function l0(i){var s=i;do{var a=s.alternate;if(i=s.return,(s.flags&32768)===0){if(a=IM(a,s,ri),a!==null){an=a;return}}else{if(a=UM(a,s),a!==null){a.flags&=32767,an=a;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{hn=6,an=null;return}}if(s=s.sibling,s!==null){an=s;return}an=s=i}while(s!==null);hn===0&&(hn=5)}function gs(i,s,a){var c=Ke,p=mi.transition;try{mi.transition=null,Ke=1,GM(i,s,a,c)}finally{mi.transition=p,Ke=c}return null}function GM(i,s,a,c){do to();while(kr!==null);if((Et&6)!==0)throw Error(t(327));a=i.finishedWork;var p=i.finishedLanes;if(a===null)return null;if(i.finishedWork=null,i.finishedLanes=0,a===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var x=a.lanes|a.childLanes;if(je(i,x),i===_n&&(an=_n=null,An=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||$l||($l=!0,f0(Ns,function(){return to(),null})),x=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||x){x=mi.transition,mi.transition=null;var A=Ke;Ke=1;var O=Et;Et|=4,Ud.current=null,OM(i,a),Jg(a,i),uM(Wc),cl=!!Gc,Wc=Gc=null,i.current=a,kM(a),Ec(),Et=O,Ke=A,mi.transition=x}else i.current=a;if($l&&($l=!1,kr=i,Kl=p),x=i.pendingLanes,x===0&&(Or=null),ee(a.stateNode),$n(i,Ht()),s!==null)for(c=i.onRecoverableError,a=0;a<s.length;a++)p=s[a],c(p.value,{componentStack:p.stack,digest:p.digest});if(ql)throw ql=!1,i=kd,kd=null,i;return(Kl&1)!==0&&i.tag!==0&&to(),x=i.pendingLanes,(x&1)!==0?i===Bd?_a++:(_a=0,Bd=i):_a=0,Nr(),null}function to(){if(kr!==null){var i=zi(Kl),s=mi.transition,a=Ke;try{if(mi.transition=null,Ke=16>i?16:i,kr===null)var c=!1;else{if(i=kr,kr=null,Kl=0,(Et&6)!==0)throw Error(t(331));var p=Et;for(Et|=4,Ge=i.current;Ge!==null;){var x=Ge,A=x.child;if((Ge.flags&16)!==0){var O=x.deletions;if(O!==null){for(var W=0;W<O.length;W++){var ce=O[W];for(Ge=ce;Ge!==null;){var _e=Ge;switch(_e.tag){case 0:case 11:case 15:ga(8,_e,x)}var Ee=_e.child;if(Ee!==null)Ee.return=_e,Ge=Ee;else for(;Ge!==null;){_e=Ge;var xe=_e.sibling,ze=_e.return;if(Yg(_e),_e===ce){Ge=null;break}if(xe!==null){xe.return=ze,Ge=xe;break}Ge=ze}}}var Ye=x.alternate;if(Ye!==null){var qe=Ye.child;if(qe!==null){Ye.child=null;do{var rn=qe.sibling;qe.sibling=null,qe=rn}while(qe!==null)}}Ge=x}}if((x.subtreeFlags&2064)!==0&&A!==null)A.return=x,Ge=A;else e:for(;Ge!==null;){if(x=Ge,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:ga(9,x,x.return)}var ne=x.sibling;if(ne!==null){ne.return=x.return,Ge=ne;break e}Ge=x.return}}var X=i.current;for(Ge=X;Ge!==null;){A=Ge;var ae=A.child;if((A.subtreeFlags&2064)!==0&&ae!==null)ae.return=A,Ge=ae;else e:for(A=X;Ge!==null;){if(O=Ge,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:Xl(9,O)}}catch(Ze){en(O,O.return,Ze)}if(O===A){Ge=null;break e}var Re=O.sibling;if(Re!==null){Re.return=O.return,Ge=Re;break e}Ge=O.return}}if(Et=p,Nr(),oe&&typeof oe.onPostCommitFiberRoot=="function")try{oe.onPostCommitFiberRoot(H,i)}catch{}c=!0}return c}finally{Ke=a,mi.transition=s}}return!1}function u0(i,s,a){s=Zs(a,s),s=Rg(i,s,1),i=Ur(i,s,1),s=Vn(),i!==null&&(Qt(i,1,s),$n(i,s))}function en(i,s,a){if(i.tag===3)u0(i,i,a);else for(;s!==null;){if(s.tag===3){u0(s,i,a);break}else if(s.tag===1){var c=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Or===null||!Or.has(c))){i=Zs(a,i),i=Cg(s,i,1),s=Ur(s,i,1),i=Vn(),s!==null&&(Qt(s,1,i),$n(s,i));break}}s=s.return}}function WM(i,s,a){var c=i.pingCache;c!==null&&c.delete(s),s=Vn(),i.pingedLanes|=i.suspendedLanes&a,_n===i&&(An&a)===a&&(hn===4||hn===3&&(An&130023424)===An&&500>Ht()-Od?ms(i,0):Fd|=a),$n(i,s)}function c0(i,s){s===0&&((i.mode&1)===0?s=1:(s=We,We<<=1,(We&130023424)===0&&(We=4194304)));var a=Vn();i=ar(i,s),i!==null&&(Qt(i,s,a),$n(i,a))}function XM(i){var s=i.memoizedState,a=0;s!==null&&(a=s.retryLane),c0(i,a)}function jM(i,s){var a=0;switch(i.tag){case 13:var c=i.stateNode,p=i.memoizedState;p!==null&&(a=p.retryLane);break;case 19:c=i.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(s),c0(i,a)}var d0;d0=function(i,s,a){if(i!==null)if(i.memoizedProps!==s.pendingProps||Xn.current)Yn=!0;else{if((i.lanes&a)===0&&(s.flags&128)===0)return Yn=!1,NM(i,s,a);Yn=(i.flags&131072)!==0}else Yn=!1,Wt&&(s.flags&1048576)!==0&&Wm(s,Cl,s.index);switch(s.lanes=0,s.tag){case 2:var c=s.type;Gl(i,s),i=s.pendingProps;var p=Gs(s,Ln.current);$s(s,a),p=pd(null,s,c,i,p,a);var x=md();return s.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,jn(c)?(x=!0,wl(s)):x=!1,s.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,ad(s),p.updater=Vl,s.stateNode=p,p._reactInternals=s,Sd(s,c,i,a),s=wd(null,s,c,!0,x,a)):(s.tag=0,Wt&&x&&Zc(s),zn(null,s,p,a),s=s.child),s;case 16:c=s.elementType;e:{switch(Gl(i,s),i=s.pendingProps,p=c._init,c=p(c._payload),s.type=c,p=s.tag=qM(c),i=Ri(c,i),p){case 0:s=Td(null,s,c,i,a);break e;case 1:s=Og(null,s,c,i,a);break e;case 11:s=Dg(null,s,c,i,a);break e;case 14:s=Ng(null,s,c,Ri(c.type,i),a);break e}throw Error(t(306,c,""))}return s;case 0:return c=s.type,p=s.pendingProps,p=s.elementType===c?p:Ri(c,p),Td(i,s,c,p,a);case 1:return c=s.type,p=s.pendingProps,p=s.elementType===c?p:Ri(c,p),Og(i,s,c,p,a);case 3:e:{if(kg(s),i===null)throw Error(t(387));c=s.pendingProps,x=s.memoizedState,p=x.element,Qm(i,s),Il(s,c,null,a);var A=s.memoizedState;if(c=A.element,x.isDehydrated)if(x={element:c,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},s.updateQueue.baseState=x,s.memoizedState=x,s.flags&256){p=Zs(Error(t(423)),s),s=Bg(i,s,c,a,p);break e}else if(c!==p){p=Zs(Error(t(424)),s),s=Bg(i,s,c,a,p);break e}else for(ii=Pr(s.stateNode.containerInfo.firstChild),ni=s,Wt=!0,Ai=null,a=Zm(s,null,c,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(js(),c===p){s=ur(i,s,a);break e}zn(i,s,c,a)}s=s.child}return s;case 5:return ng(s),i===null&&ed(s),c=s.type,p=s.pendingProps,x=i!==null?i.memoizedProps:null,A=p.children,Xc(c,p)?A=null:x!==null&&Xc(c,x)&&(s.flags|=32),Fg(i,s),zn(i,s,A,a),s.child;case 6:return i===null&&ed(s),null;case 13:return zg(i,s,a);case 4:return ld(s,s.stateNode.containerInfo),c=s.pendingProps,i===null?s.child=Ys(s,null,c,a):zn(i,s,c,a),s.child;case 11:return c=s.type,p=s.pendingProps,p=s.elementType===c?p:Ri(c,p),Dg(i,s,c,p,a);case 7:return zn(i,s,s.pendingProps,a),s.child;case 8:return zn(i,s,s.pendingProps.children,a),s.child;case 12:return zn(i,s,s.pendingProps.children,a),s.child;case 10:e:{if(c=s.type._context,p=s.pendingProps,x=s.memoizedProps,A=p.value,Ot(Ll,c._currentValue),c._currentValue=A,x!==null)if(wi(x.value,A)){if(x.children===p.children&&!Xn.current){s=ur(i,s,a);break e}}else for(x=s.child,x!==null&&(x.return=s);x!==null;){var O=x.dependencies;if(O!==null){A=x.child;for(var W=O.firstContext;W!==null;){if(W.context===c){if(x.tag===1){W=lr(-1,a&-a),W.tag=2;var ce=x.updateQueue;if(ce!==null){ce=ce.shared;var _e=ce.pending;_e===null?W.next=W:(W.next=_e.next,_e.next=W),ce.pending=W}}x.lanes|=a,W=x.alternate,W!==null&&(W.lanes|=a),sd(x.return,a,s),O.lanes|=a;break}W=W.next}}else if(x.tag===10)A=x.type===s.type?null:x.child;else if(x.tag===18){if(A=x.return,A===null)throw Error(t(341));A.lanes|=a,O=A.alternate,O!==null&&(O.lanes|=a),sd(A,a,s),A=x.sibling}else A=x.child;if(A!==null)A.return=x;else for(A=x;A!==null;){if(A===s){A=null;break}if(x=A.sibling,x!==null){x.return=A.return,A=x;break}A=A.return}x=A}zn(i,s,p.children,a),s=s.child}return s;case 9:return p=s.type,c=s.pendingProps.children,$s(s,a),p=hi(p),c=c(p),s.flags|=1,zn(i,s,c,a),s.child;case 14:return c=s.type,p=Ri(c,s.pendingProps),p=Ri(c.type,p),Ng(i,s,c,p,a);case 15:return Ig(i,s,s.type,s.pendingProps,a);case 17:return c=s.type,p=s.pendingProps,p=s.elementType===c?p:Ri(c,p),Gl(i,s),s.tag=1,jn(c)?(i=!0,wl(s)):i=!1,$s(s,a),wg(s,c,p),Sd(s,c,p,a),wd(null,s,c,!0,i,a);case 19:return Hg(i,s,a);case 22:return Ug(i,s,a)}throw Error(t(156,s.tag))};function f0(i,s){return Ho(i,s)}function YM(i,s,a,c){this.tag=i,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gi(i,s,a,c){return new YM(i,s,a,c)}function Xd(i){return i=i.prototype,!(!i||!i.isReactComponent)}function qM(i){if(typeof i=="function")return Xd(i)?1:0;if(i!=null){if(i=i.$$typeof,i===$)return 11;if(i===q)return 14}return 2}function Vr(i,s){var a=i.alternate;return a===null?(a=gi(i.tag,s,i.key,i.mode),a.elementType=i.elementType,a.type=i.type,a.stateNode=i.stateNode,a.alternate=i,i.alternate=a):(a.pendingProps=s,a.type=i.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=i.flags&14680064,a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,s=i.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=i.sibling,a.index=i.index,a.ref=i.ref,a}function eu(i,s,a,c,p,x){var A=2;if(c=i,typeof i=="function")Xd(i)&&(A=1);else if(typeof i=="string")A=5;else e:switch(i){case M:return vs(a.children,p,x,s);case C:A=8,p|=8;break;case z:return i=gi(12,a,s,p|2),i.elementType=z,i.lanes=x,i;case le:return i=gi(13,a,s,p),i.elementType=le,i.lanes=x,i;case V:return i=gi(19,a,s,p),i.elementType=V,i.lanes=x,i;case j:return tu(a,p,x,s);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case k:A=10;break e;case G:A=9;break e;case $:A=11;break e;case q:A=14;break e;case ue:A=16,c=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return s=gi(A,a,s,p),s.elementType=i,s.type=c,s.lanes=x,s}function vs(i,s,a,c){return i=gi(7,i,c,s),i.lanes=a,i}function tu(i,s,a,c){return i=gi(22,i,c,s),i.elementType=j,i.lanes=a,i.stateNode={isHidden:!1},i}function jd(i,s,a){return i=gi(6,i,null,s),i.lanes=a,i}function Yd(i,s,a){return s=gi(4,i.children!==null?i.children:[],i.key,s),s.lanes=a,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function $M(i,s,a,c,p){this.tag=s,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ct(0),this.expirationTimes=Ct(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ct(0),this.identifierPrefix=c,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function qd(i,s,a,c,p,x,A,O,W){return i=new $M(i,s,a,O,W),s===1?(s=1,x===!0&&(s|=8)):s=0,x=gi(3,null,null,s),i.current=x,x.stateNode=i,x.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ad(x),i}function KM(i,s,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:c==null?null:""+c,children:i,containerInfo:s,implementation:a}}function h0(i){if(!i)return Dr;i=i._reactInternals;e:{if(ki(i)!==i||i.tag!==1)throw Error(t(170));var s=i;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(jn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(i.tag===1){var a=i.type;if(jn(a))return Vm(i,a,s)}return s}function p0(i,s,a,c,p,x,A,O,W){return i=qd(a,c,!0,i,p,x,A,O,W),i.context=h0(null),a=i.current,c=Vn(),p=Br(a),x=lr(c,p),x.callback=s??null,Ur(a,x,p),i.current.lanes=p,Qt(i,p,c),$n(i,c),i}function nu(i,s,a,c){var p=s.current,x=Vn(),A=Br(p);return a=h0(a),s.context===null?s.context=a:s.pendingContext=a,s=lr(x,A),s.payload={element:i},c=c===void 0?null:c,c!==null&&(s.callback=c),i=Ur(p,s,A),i!==null&&(Pi(i,p,A,x),Nl(i,p,A)),A}function iu(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function m0(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var a=i.retryLane;i.retryLane=a!==0&&a<s?a:s}}function $d(i,s){m0(i,s),(i=i.alternate)&&m0(i,s)}function ZM(){return null}var g0=typeof reportError=="function"?reportError:function(i){console.error(i)};function Kd(i){this._internalRoot=i}ru.prototype.render=Kd.prototype.render=function(i){var s=this._internalRoot;if(s===null)throw Error(t(409));nu(i,s,null,null)},ru.prototype.unmount=Kd.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var s=i.containerInfo;ps(function(){nu(null,i,null,null)}),s[ir]=null}};function ru(i){this._internalRoot=i}ru.prototype.unstable_scheduleHydration=function(i){if(i){var s=Vi();i={blockedOn:null,target:i,priority:s};for(var a=0;a<Rr.length&&s!==0&&s<Rr[a].priority;a++);Rr.splice(a,0,i),a===0&&nm(i)}};function Zd(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function su(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function v0(){}function JM(i,s,a,c,p){if(p){if(typeof c=="function"){var x=c;c=function(){var ce=iu(A);x.call(ce)}}var A=p0(s,c,i,0,null,!1,!1,"",v0);return i._reactRootContainer=A,i[ir]=A.current,ia(i.nodeType===8?i.parentNode:i),ps(),A}for(;p=i.lastChild;)i.removeChild(p);if(typeof c=="function"){var O=c;c=function(){var ce=iu(W);O.call(ce)}}var W=qd(i,0,!1,null,null,!1,!1,"",v0);return i._reactRootContainer=W,i[ir]=W.current,ia(i.nodeType===8?i.parentNode:i),ps(function(){nu(s,W,a,c)}),W}function ou(i,s,a,c,p){var x=a._reactRootContainer;if(x){var A=x;if(typeof p=="function"){var O=p;p=function(){var W=iu(A);O.call(W)}}nu(s,A,i,p)}else A=JM(a,s,i,p,c);return iu(A)}dn=function(i){switch(i.tag){case 3:var s=i.stateNode;if(s.current.memoizedState.isDehydrated){var a=rt(s.pendingLanes);a!==0&&(cn(s,a|1),$n(s,Ht()),(Et&6)===0&&(eo=Ht()+500,Nr()))}break;case 13:ps(function(){var c=ar(i,1);if(c!==null){var p=Vn();Pi(c,i,1,p)}}),$d(i,1)}},wr=function(i){if(i.tag===13){var s=ar(i,134217728);if(s!==null){var a=Vn();Pi(s,i,134217728,a)}$d(i,134217728)}},Ti=function(i){if(i.tag===13){var s=Br(i),a=ar(i,s);if(a!==null){var c=Vn();Pi(a,i,s,c)}$d(i,s)}},Vi=function(){return Ke},xt=function(i,s){var a=Ke;try{return Ke=i,s()}finally{Ke=a}},he=function(i,s,a){switch(s){case"input":if(gn(i,a),s=a.name,a.type==="radio"&&s!=null){for(a=i;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<a.length;s++){var c=a[s];if(c!==i&&c.form===i.form){var p=El(c);if(!p)throw Error(t(90));Tt(c),gn(c,p)}}}break;case"textarea":Y(i,a);break;case"select":s=a.value,s!=null&&un(i,!!a.multiple,s,!1)}},we=Hd,be=ps;var QM={usingClientEntryPoint:!1,Events:[oa,Vs,El,de,Pe,Hd]},ya={findFiberByHostInstance:os,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},e1={bundleType:ya.bundleType,version:ya.version,rendererPackageName:ya.rendererPackageName,rendererConfig:ya.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=Vo(i),i===null?null:i.stateNode},findFiberByHostInstance:ya.findFiberByHostInstance||ZM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var au=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!au.isDisabled&&au.supportsFiber)try{H=au.inject(e1),oe=au}catch{}}return Kn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=QM,Kn.createPortal=function(i,s){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zd(s))throw Error(t(200));return KM(i,s,null,a)},Kn.createRoot=function(i,s){if(!Zd(i))throw Error(t(299));var a=!1,c="",p=g0;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(c=s.identifierPrefix),s.onRecoverableError!==void 0&&(p=s.onRecoverableError)),s=qd(i,1,!1,null,null,a,!1,c,p),i[ir]=s.current,ia(i.nodeType===8?i.parentNode:i),new Kd(s)},Kn.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=Vo(s),i=i===null?null:i.stateNode,i},Kn.flushSync=function(i){return ps(i)},Kn.hydrate=function(i,s,a){if(!su(s))throw Error(t(200));return ou(null,i,s,!0,a)},Kn.hydrateRoot=function(i,s,a){if(!Zd(i))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,p=!1,x="",A=g0;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(x=a.identifierPrefix),a.onRecoverableError!==void 0&&(A=a.onRecoverableError)),s=p0(s,null,i,1,a??null,p,!1,x,A),i[ir]=s.current,ia(i),c)for(i=0;i<c.length;i++)a=c[i],p=a._getVersion,p=p(a._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[a,p]:s.mutableSourceEagerHydrationData.push(a,p);return new ru(s)},Kn.render=function(i,s,a){if(!su(s))throw Error(t(200));return ou(null,i,s,!1,a)},Kn.unmountComponentAtNode=function(i){if(!su(i))throw Error(t(40));return i._reactRootContainer?(ps(function(){ou(null,null,i,!1,function(){i._reactRootContainer=null,i[ir]=null})}),!0):!1},Kn.unstable_batchedUpdates=Hd,Kn.unstable_renderSubtreeIntoContainer=function(i,s,a,c){if(!su(a))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return ou(i,s,a,!1,c)},Kn.version="18.3.1-next-f1338f8080-20240426",Kn}var w0;function l1(){if(w0)return ef.exports;w0=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),ef.exports=a1(),ef.exports}var A0;function u1(){if(A0)return lu;A0=1;var n=l1();return lu.createRoot=n.createRoot,lu.hydrateRoot=n.hydrateRoot,lu}var c1=u1();const d1=$x(c1),np=Te.createContext({});function Ya(n){const e=Te.useRef(null);return e.current===null&&(e.current=n()),e.current}const dc=Te.createContext(null),qa=Te.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});class f1 extends Te.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const r=this.props.sizeRef.current;r.height=t.offsetHeight||0,r.width=t.offsetWidth||0,r.top=t.offsetTop,r.left=t.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function h1({children:n,isPresent:e}){const t=Te.useId(),r=Te.useRef(null),o=Te.useRef({width:0,height:0,top:0,left:0}),{nonce:l}=Te.useContext(qa);return Te.useInsertionEffect(()=>{const{width:u,height:d,top:f,left:h}=o.current;if(e||!r.current||!u||!d)return;r.current.dataset.motionPopId=t;const m=document.createElement("style");return l&&(m.nonce=l),document.head.appendChild(m),m.sheet&&m.sheet.insertRule(`
          [data-motion-pop-id="${t}"] {
            position: absolute !important;
            width: ${u}px !important;
            height: ${d}px !important;
            top: ${f}px !important;
            left: ${h}px !important;
          }
        `),()=>{document.head.removeChild(m)}},[e]),F.jsx(f1,{isPresent:e,childRef:r,sizeRef:o,children:Te.cloneElement(n,{ref:r})})}const p1=({children:n,initial:e,isPresent:t,onExitComplete:r,custom:o,presenceAffectsLayout:l,mode:u})=>{const d=Ya(m1),f=Te.useId(),h=Te.useCallback(v=>{d.set(v,!0);for(const g of d.values())if(!g)return;r&&r()},[d,r]),m=Te.useMemo(()=>({id:f,initial:e,isPresent:t,custom:o,onExitComplete:h,register:v=>(d.set(v,!1),()=>d.delete(v))}),l?[Math.random(),h]:[t,h]);return Te.useMemo(()=>{d.forEach((v,g)=>d.set(g,!1))},[t]),Te.useEffect(()=>{!t&&!d.size&&r&&r()},[t]),u==="popLayout"&&(n=F.jsx(h1,{isPresent:t,children:n})),F.jsx(dc.Provider,{value:m,children:n})};function m1(){return new Map}function Kx(n=!0){const e=Te.useContext(dc);if(e===null)return[!0,null];const{isPresent:t,onExitComplete:r,register:o}=e,l=Te.useId();Te.useEffect(()=>{n&&o(l)},[n]);const u=Te.useCallback(()=>n&&r&&r(l),[l,r,n]);return!t&&r?[!1,u]:[!0]}const uu=n=>n.key||"";function R0(n){const e=[];return Te.Children.forEach(n,t=>{Te.isValidElement(t)&&e.push(t)}),e}const ip=typeof window<"u",fc=ip?Te.useLayoutEffect:Te.useEffect,Zx=({children:n,custom:e,initial:t=!0,onExitComplete:r,presenceAffectsLayout:o=!0,mode:l="sync",propagate:u=!1})=>{const[d,f]=Kx(u),h=Te.useMemo(()=>R0(n),[n]),m=u&&!d?[]:h.map(uu),v=Te.useRef(!0),g=Te.useRef(h),_=Ya(()=>new Map),[E,T]=Te.useState(h),[y,S]=Te.useState(h);fc(()=>{v.current=!1,g.current=h;for(let b=0;b<y.length;b++){const D=uu(y[b]);m.includes(D)?_.delete(D):_.get(D)!==!0&&_.set(D,!1)}},[y,m.length,m.join("-")]);const w=[];if(h!==E){let b=[...h];for(let D=0;D<y.length;D++){const N=y[D],M=uu(N);m.includes(M)||(b.splice(D,0,N),w.push(N))}l==="wait"&&w.length&&(b=w),S(R0(b)),T(h);return}const{forceRender:L}=Te.useContext(np);return F.jsx(F.Fragment,{children:y.map(b=>{const D=uu(b),N=u&&!d?!1:h===y||m.includes(D),M=()=>{if(_.has(D))_.set(D,!0);else return;let C=!0;_.forEach(z=>{z||(C=!1)}),C&&(L==null||L(),S(g.current),u&&(f==null||f()),r&&r())};return F.jsx(p1,{isPresent:N,initial:!v.current||t?void 0:!1,custom:N?void 0:e,presenceAffectsLayout:o,mode:l,onExitComplete:N?void 0:M,children:b},D)})})},ui=n=>n;let Jx=ui;function rp(n){let e;return()=>(e===void 0&&(e=n()),e)}const Ao=(n,e,t)=>{const r=e-n;return r===0?1:(t-n)/r},xr=n=>n*1e3,_r=n=>n/1e3,g1={useManualTiming:!1};function v1(n){let e=new Set,t=new Set,r=!1,o=!1;const l=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function d(h){l.has(h)&&(f.schedule(h),n()),h(u)}const f={schedule:(h,m=!1,v=!1)=>{const _=v&&r?e:t;return m&&l.add(h),_.has(h)||_.add(h),h},cancel:h=>{t.delete(h),l.delete(h)},process:h=>{if(u=h,r){o=!0;return}r=!0,[e,t]=[t,e],e.forEach(d),e.clear(),r=!1,o&&(o=!1,f.process(h))}};return f}const cu=["read","resolveKeyframes","update","preRender","render","postRender"],x1=40;function Qx(n,e){let t=!1,r=!0;const o={delta:0,timestamp:0,isProcessing:!1},l=()=>t=!0,u=cu.reduce((S,w)=>(S[w]=v1(l),S),{}),{read:d,resolveKeyframes:f,update:h,preRender:m,render:v,postRender:g}=u,_=()=>{const S=performance.now();t=!1,o.delta=r?1e3/60:Math.max(Math.min(S-o.timestamp,x1),1),o.timestamp=S,o.isProcessing=!0,d.process(o),f.process(o),h.process(o),m.process(o),v.process(o),g.process(o),o.isProcessing=!1,t&&e&&(r=!1,n(_))},E=()=>{t=!0,r=!0,o.isProcessing||n(_)};return{schedule:cu.reduce((S,w)=>{const L=u[w];return S[w]=(b,D=!1,N=!1)=>(t||E(),L.schedule(b,D,N)),S},{}),cancel:S=>{for(let w=0;w<cu.length;w++)u[cu[w]].cancel(S)},state:o,steps:u}}const{schedule:Ut,cancel:Mr,state:Mn,steps:rf}=Qx(typeof requestAnimationFrame<"u"?requestAnimationFrame:ui,!0),e_=Te.createContext({strict:!1}),C0={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Ro={};for(const n in C0)Ro[n]={isEnabled:e=>C0[n].some(t=>!!e[t])};function _1(n){for(const e in n)Ro[e]={...Ro[e],...n[e]}}const y1=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function Yu(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||y1.has(n)}let t_=n=>!Yu(n);function S1(n){n&&(t_=e=>e.startsWith("on")?!Yu(e):n(e))}try{S1(require("@emotion/is-prop-valid").default)}catch{}function M1(n,e,t){const r={};for(const o in n)o==="values"&&typeof n.values=="object"||(t_(o)||t===!0&&Yu(o)||!e&&!Yu(o)||n.draggable&&o.startsWith("onDrag"))&&(r[o]=n[o]);return r}function E1(n){if(typeof Proxy>"u")return n;const e=new Map,t=(...r)=>n(...r);return new Proxy(t,{get:(r,o)=>o==="create"?n:(e.has(o)||e.set(o,n(o)),e.get(o))})}const hc=Te.createContext({});function ka(n){return typeof n=="string"||Array.isArray(n)}function pc(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}const sp=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],op=["initial",...sp];function mc(n){return pc(n.animate)||op.some(e=>ka(n[e]))}function n_(n){return!!(mc(n)||n.variants)}function T1(n,e){if(mc(n)){const{initial:t,animate:r}=n;return{initial:t===!1||ka(t)?t:void 0,animate:ka(r)?r:void 0}}return n.inherit!==!1?e:{}}function w1(n){const{initial:e,animate:t}=T1(n,Te.useContext(hc));return Te.useMemo(()=>({initial:e,animate:t}),[b0(e),b0(t)])}function b0(n){return Array.isArray(n)?n.join(" "):n}const A1=Symbol.for("motionComponentSymbol");function go(n){return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")}function R1(n,e,t){return Te.useCallback(r=>{r&&n.onMount&&n.onMount(r),e&&(r?e.mount(r):e.unmount()),t&&(typeof t=="function"?t(r):go(t)&&(t.current=r))},[e])}const ap=n=>n.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),C1="framerAppearId",i_="data-"+ap(C1),{schedule:lp}=Qx(queueMicrotask,!1),r_=Te.createContext({});function b1(n,e,t,r,o){var l,u;const{visualElement:d}=Te.useContext(hc),f=Te.useContext(e_),h=Te.useContext(dc),m=Te.useContext(qa).reducedMotion,v=Te.useRef(null);r=r||f.renderer,!v.current&&r&&(v.current=r(n,{visualState:e,parent:d,props:t,presenceContext:h,blockInitialAnimation:h?h.initial===!1:!1,reducedMotionConfig:m}));const g=v.current,_=Te.useContext(r_);g&&!g.projection&&o&&(g.type==="html"||g.type==="svg")&&P1(v.current,t,o,_);const E=Te.useRef(!1);Te.useInsertionEffect(()=>{g&&E.current&&g.update(t,h)});const T=t[i_],y=Te.useRef(!!T&&!(!((l=window.MotionHandoffIsComplete)===null||l===void 0)&&l.call(window,T))&&((u=window.MotionHasOptimisedAnimation)===null||u===void 0?void 0:u.call(window,T)));return fc(()=>{g&&(E.current=!0,window.MotionIsMounted=!0,g.updateFeatures(),lp.render(g.render),y.current&&g.animationState&&g.animationState.animateChanges())}),Te.useEffect(()=>{g&&(!y.current&&g.animationState&&g.animationState.animateChanges(),y.current&&(queueMicrotask(()=>{var S;(S=window.MotionHandoffMarkAsComplete)===null||S===void 0||S.call(window,T)}),y.current=!1))}),g}function P1(n,e,t,r){const{layoutId:o,layout:l,drag:u,dragConstraints:d,layoutScroll:f,layoutRoot:h}=e;n.projection=new t(n.latestValues,e["data-framer-portal-id"]?void 0:s_(n.parent)),n.projection.setOptions({layoutId:o,layout:l,alwaysMeasureLayout:!!u||d&&go(d),visualElement:n,animationType:typeof l=="string"?l:"both",initialPromotionConfig:r,layoutScroll:f,layoutRoot:h})}function s_(n){if(n)return n.options.allowProjection!==!1?n.projection:s_(n.parent)}function L1({preloadedFeatures:n,createVisualElement:e,useRender:t,useVisualState:r,Component:o}){var l,u;n&&_1(n);function d(h,m){let v;const g={...Te.useContext(qa),...h,layoutId:D1(h)},{isStatic:_}=g,E=w1(h),T=r(h,_);if(!_&&ip){N1();const y=I1(g);v=y.MeasureLayout,E.visualElement=b1(o,T,g,e,y.ProjectionNode)}return F.jsxs(hc.Provider,{value:E,children:[v&&E.visualElement?F.jsx(v,{visualElement:E.visualElement,...g}):null,t(o,h,R1(T,E.visualElement,m),T,_,E.visualElement)]})}d.displayName=`motion.${typeof o=="string"?o:`create(${(u=(l=o.displayName)!==null&&l!==void 0?l:o.name)!==null&&u!==void 0?u:""})`}`;const f=Te.forwardRef(d);return f[A1]=o,f}function D1({layoutId:n}){const e=Te.useContext(np).id;return e&&n!==void 0?e+"-"+n:n}function N1(n,e){Te.useContext(e_).strict}function I1(n){const{drag:e,layout:t}=Ro;if(!e&&!t)return{};const r={...e,...t};return{MeasureLayout:e!=null&&e.isEnabled(n)||t!=null&&t.isEnabled(n)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}const U1=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function up(n){return typeof n!="string"||n.includes("-")?!1:!!(U1.indexOf(n)>-1||/[A-Z]/u.test(n))}function P0(n){const e=[{},{}];return n==null||n.values.forEach((t,r)=>{e[0][r]=t.get(),e[1][r]=t.getVelocity()}),e}function cp(n,e,t,r){if(typeof e=="function"){const[o,l]=P0(r);e=e(t!==void 0?t:n.custom,o,l)}if(typeof e=="string"&&(e=n.variants&&n.variants[e]),typeof e=="function"){const[o,l]=P0(r);e=e(t!==void 0?t:n.custom,o,l)}return e}const jf=n=>Array.isArray(n),F1=n=>!!(n&&typeof n=="object"&&n.mix&&n.toValue),O1=n=>jf(n)?n[n.length-1]||0:n,En=n=>!!(n&&n.getVelocity);function ku(n){const e=En(n)?n.get():n;return F1(e)?e.toValue():e}function k1({scrapeMotionValuesFromProps:n,createRenderState:e,onUpdate:t},r,o,l){const u={latestValues:B1(r,o,l,n),renderState:e()};return t&&(u.onMount=d=>t({props:r,current:d,...u}),u.onUpdate=d=>t(d)),u}const o_=n=>(e,t)=>{const r=Te.useContext(hc),o=Te.useContext(dc),l=()=>k1(n,e,r,o);return t?l():Ya(l)};function B1(n,e,t,r){const o={},l=r(n,{});for(const g in l)o[g]=ku(l[g]);let{initial:u,animate:d}=n;const f=mc(n),h=n_(n);e&&h&&!f&&n.inherit!==!1&&(u===void 0&&(u=e.initial),d===void 0&&(d=e.animate));let m=t?t.initial===!1:!1;m=m||u===!1;const v=m?d:u;if(v&&typeof v!="boolean"&&!pc(v)){const g=Array.isArray(v)?v:[v];for(let _=0;_<g.length;_++){const E=cp(n,g[_]);if(E){const{transitionEnd:T,transition:y,...S}=E;for(const w in S){let L=S[w];if(Array.isArray(L)){const b=m?L.length-1:0;L=L[b]}L!==null&&(o[w]=L)}for(const w in T)o[w]=T[w]}}}return o}const Uo=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],bs=new Set(Uo),a_=n=>e=>typeof e=="string"&&e.startsWith(n),l_=a_("--"),z1=a_("var(--"),dp=n=>z1(n)?V1.test(n.split("/*")[0].trim()):!1,V1=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,u_=(n,e)=>e&&typeof n=="number"?e.transform(n):n,Er=(n,e,t)=>t>e?e:t<n?n:t,Fo={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},Ba={...Fo,transform:n=>Er(0,1,n)},du={...Fo,default:1},$a=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),qr=$a("deg"),Zi=$a("%"),st=$a("px"),H1=$a("vh"),G1=$a("vw"),L0={...Zi,parse:n=>Zi.parse(n)/100,transform:n=>Zi.transform(n*100)},W1={borderWidth:st,borderTopWidth:st,borderRightWidth:st,borderBottomWidth:st,borderLeftWidth:st,borderRadius:st,radius:st,borderTopLeftRadius:st,borderTopRightRadius:st,borderBottomRightRadius:st,borderBottomLeftRadius:st,width:st,maxWidth:st,height:st,maxHeight:st,top:st,right:st,bottom:st,left:st,padding:st,paddingTop:st,paddingRight:st,paddingBottom:st,paddingLeft:st,margin:st,marginTop:st,marginRight:st,marginBottom:st,marginLeft:st,backgroundPositionX:st,backgroundPositionY:st},X1={rotate:qr,rotateX:qr,rotateY:qr,rotateZ:qr,scale:du,scaleX:du,scaleY:du,scaleZ:du,skew:qr,skewX:qr,skewY:qr,distance:st,translateX:st,translateY:st,translateZ:st,x:st,y:st,z:st,perspective:st,transformPerspective:st,opacity:Ba,originX:L0,originY:L0,originZ:st},D0={...Fo,transform:Math.round},fp={...W1,...X1,zIndex:D0,size:st,fillOpacity:Ba,strokeOpacity:Ba,numOctaves:D0},j1={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},Y1=Uo.length;function q1(n,e,t){let r="",o=!0;for(let l=0;l<Y1;l++){const u=Uo[l],d=n[u];if(d===void 0)continue;let f=!0;if(typeof d=="number"?f=d===(u.startsWith("scale")?1:0):f=parseFloat(d)===0,!f||t){const h=u_(d,fp[u]);if(!f){o=!1;const m=j1[u]||u;r+=`${m}(${h}) `}t&&(e[u]=h)}}return r=r.trim(),t?r=t(e,o?"":r):o&&(r="none"),r}function hp(n,e,t){const{style:r,vars:o,transformOrigin:l}=n;let u=!1,d=!1;for(const f in e){const h=e[f];if(bs.has(f)){u=!0;continue}else if(l_(f)){o[f]=h;continue}else{const m=u_(h,fp[f]);f.startsWith("origin")?(d=!0,l[f]=m):r[f]=m}}if(e.transform||(u||t?r.transform=q1(e,n.transform,t):r.transform&&(r.transform="none")),d){const{originX:f="50%",originY:h="50%",originZ:m=0}=l;r.transformOrigin=`${f} ${h} ${m}`}}const $1={offset:"stroke-dashoffset",array:"stroke-dasharray"},K1={offset:"strokeDashoffset",array:"strokeDasharray"};function Z1(n,e,t=1,r=0,o=!0){n.pathLength=1;const l=o?$1:K1;n[l.offset]=st.transform(-r);const u=st.transform(e),d=st.transform(t);n[l.array]=`${u} ${d}`}function N0(n,e,t){return typeof n=="string"?n:st.transform(e+t*n)}function J1(n,e,t){const r=N0(e,n.x,n.width),o=N0(t,n.y,n.height);return`${r} ${o}`}function pp(n,{attrX:e,attrY:t,attrScale:r,originX:o,originY:l,pathLength:u,pathSpacing:d=1,pathOffset:f=0,...h},m,v){if(hp(n,h,v),m){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:g,style:_,dimensions:E}=n;g.transform&&(E&&(_.transform=g.transform),delete g.transform),E&&(o!==void 0||l!==void 0||_.transform)&&(_.transformOrigin=J1(E,o!==void 0?o:.5,l!==void 0?l:.5)),e!==void 0&&(g.x=e),t!==void 0&&(g.y=t),r!==void 0&&(g.scale=r),u!==void 0&&Z1(g,u,d,f,!1)}const mp=()=>({style:{},transform:{},transformOrigin:{},vars:{}}),c_=()=>({...mp(),attrs:{}}),gp=n=>typeof n=="string"&&n.toLowerCase()==="svg";function d_(n,{style:e,vars:t},r,o){Object.assign(n.style,e,o&&o.getProjectionStyles(r));for(const l in t)n.style.setProperty(l,t[l])}const f_=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function h_(n,e,t,r){d_(n,e,void 0,r);for(const o in e.attrs)n.setAttribute(f_.has(o)?o:ap(o),e.attrs[o])}const qu={};function Q1(n){Object.assign(qu,n)}function p_(n,{layout:e,layoutId:t}){return bs.has(n)||n.startsWith("origin")||(e||t!==void 0)&&(!!qu[n]||n==="opacity")}function vp(n,e,t){var r;const{style:o}=n,l={};for(const u in o)(En(o[u])||e.style&&En(e.style[u])||p_(u,n)||((r=t==null?void 0:t.getValue(u))===null||r===void 0?void 0:r.liveStyle)!==void 0)&&(l[u]=o[u]);return l}function m_(n,e,t){const r=vp(n,e,t);for(const o in n)if(En(n[o])||En(e[o])){const l=Uo.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;r[l]=n[o]}return r}function eE(n,e){try{e.dimensions=typeof n.getBBox=="function"?n.getBBox():n.getBoundingClientRect()}catch{e.dimensions={x:0,y:0,width:0,height:0}}}const I0=["x","y","width","height","cx","cy","r"],tE={useVisualState:o_({scrapeMotionValuesFromProps:m_,createRenderState:c_,onUpdate:({props:n,prevProps:e,current:t,renderState:r,latestValues:o})=>{if(!t)return;let l=!!n.drag;if(!l){for(const d in o)if(bs.has(d)){l=!0;break}}if(!l)return;let u=!e;if(e)for(let d=0;d<I0.length;d++){const f=I0[d];n[f]!==e[f]&&(u=!0)}u&&Ut.read(()=>{eE(t,r),Ut.render(()=>{pp(r,o,gp(t.tagName),n.transformTemplate),h_(t,r)})})}})},nE={useVisualState:o_({scrapeMotionValuesFromProps:vp,createRenderState:mp})};function g_(n,e,t){for(const r in e)!En(e[r])&&!p_(r,t)&&(n[r]=e[r])}function iE({transformTemplate:n},e){return Te.useMemo(()=>{const t=mp();return hp(t,e,n),Object.assign({},t.vars,t.style)},[e])}function rE(n,e){const t=n.style||{},r={};return g_(r,t,n),Object.assign(r,iE(n,e)),r}function sE(n,e){const t={},r=rE(n,e);return n.drag&&n.dragListener!==!1&&(t.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(t.tabIndex=0),t.style=r,t}function oE(n,e,t,r){const o=Te.useMemo(()=>{const l=c_();return pp(l,e,gp(r),n.transformTemplate),{...l.attrs,style:{...l.style}}},[e]);if(n.style){const l={};g_(l,n.style,n),o.style={...l,...o.style}}return o}function aE(n=!1){return(t,r,o,{latestValues:l},u)=>{const f=(up(t)?oE:sE)(r,l,u,t),h=M1(r,typeof t=="string",n),m=t!==Te.Fragment?{...h,...f,ref:o}:{},{children:v}=r,g=Te.useMemo(()=>En(v)?v.get():v,[v]);return Te.createElement(t,{...m,children:g})}}function lE(n,e){return function(r,{forwardMotionProps:o}={forwardMotionProps:!1}){const u={...up(r)?tE:nE,preloadedFeatures:n,useRender:aE(o),createVisualElement:e,Component:r};return L1(u)}}function v_(n,e){if(!Array.isArray(e))return!1;const t=e.length;if(t!==n.length)return!1;for(let r=0;r<t;r++)if(e[r]!==n[r])return!1;return!0}function gc(n,e,t){const r=n.getProps();return cp(r,e,t!==void 0?t:r.custom,n)}const uE=rp(()=>window.ScrollTimeline!==void 0);class cE{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>"finished"in e?e.finished:e))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let r=0;r<this.animations.length;r++)this.animations[r][e]=t}attachTimeline(e,t){const r=this.animations.map(o=>{if(uE()&&o.attachTimeline)return o.attachTimeline(e);if(typeof t=="function")return t(o)});return()=>{r.forEach((o,l)=>{o&&o(),this.animations[l].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get startTime(){return this.getAll("startTime")}get duration(){let e=0;for(let t=0;t<this.animations.length;t++)e=Math.max(e,this.animations[t].duration);return e}runAll(e){this.animations.forEach(t=>t[e]())}flatten(){this.runAll("flatten")}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}class dE extends cE{then(e,t){return Promise.all(this.animations).then(e).catch(t)}}function xp(n,e){return n?n[e]||n.default||n:void 0}const Yf=2e4;function x_(n){let e=0;const t=50;let r=n.next(e);for(;!r.done&&e<Yf;)e+=t,r=n.next(e);return e>=Yf?1/0:e}function _p(n){return typeof n=="function"}function U0(n,e){n.timeline=e,n.onfinish=null}const yp=n=>Array.isArray(n)&&typeof n[0]=="number",fE={linearEasing:void 0};function hE(n,e){const t=rp(n);return()=>{var r;return(r=fE[e])!==null&&r!==void 0?r:t()}}const $u=hE(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),__=(n,e,t=10)=>{let r="";const o=Math.max(Math.round(e/t),2);for(let l=0;l<o;l++)r+=n(Ao(0,o-1,l))+", ";return`linear(${r.substring(0,r.length-2)})`};function y_(n){return!!(typeof n=="function"&&$u()||!n||typeof n=="string"&&(n in qf||$u())||yp(n)||Array.isArray(n)&&n.every(y_))}const Ca=([n,e,t,r])=>`cubic-bezier(${n}, ${e}, ${t}, ${r})`,qf={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Ca([0,.65,.55,1]),circOut:Ca([.55,0,1,.45]),backIn:Ca([.31,.01,.66,-.59]),backOut:Ca([.33,1.53,.69,.99])};function S_(n,e){if(n)return typeof n=="function"&&$u()?__(n,e):yp(n)?Ca(n):Array.isArray(n)?n.map(t=>S_(t,e)||qf.easeOut):qf[n]}const Ii={x:!1,y:!1};function M_(){return Ii.x||Ii.y}function pE(n,e,t){var r;if(n instanceof Element)return[n];if(typeof n=="string"){let o=document;const l=(r=void 0)!==null&&r!==void 0?r:o.querySelectorAll(n);return l?Array.from(l):[]}return Array.from(n)}function E_(n,e){const t=pE(n),r=new AbortController,o={passive:!0,...e,signal:r.signal};return[t,o,()=>r.abort()]}function F0(n){return e=>{e.pointerType==="touch"||M_()||n(e)}}function mE(n,e,t={}){const[r,o,l]=E_(n,t),u=F0(d=>{const{target:f}=d,h=e(d);if(typeof h!="function"||!f)return;const m=F0(v=>{h(v),f.removeEventListener("pointerleave",m)});f.addEventListener("pointerleave",m,o)});return r.forEach(d=>{d.addEventListener("pointerenter",u,o)}),l}const T_=(n,e)=>e?n===e?!0:T_(n,e.parentElement):!1,Sp=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,gE=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function vE(n){return gE.has(n.tagName)||n.tabIndex!==-1}const ba=new WeakSet;function O0(n){return e=>{e.key==="Enter"&&n(e)}}function sf(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const xE=(n,e)=>{const t=n.currentTarget;if(!t)return;const r=O0(()=>{if(ba.has(t))return;sf(t,"down");const o=O0(()=>{sf(t,"up")}),l=()=>sf(t,"cancel");t.addEventListener("keyup",o,e),t.addEventListener("blur",l,e)});t.addEventListener("keydown",r,e),t.addEventListener("blur",()=>t.removeEventListener("keydown",r),e)};function k0(n){return Sp(n)&&!M_()}function _E(n,e,t={}){const[r,o,l]=E_(n,t),u=d=>{const f=d.currentTarget;if(!k0(d)||ba.has(f))return;ba.add(f);const h=e(d),m=(_,E)=>{window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",g),!(!k0(_)||!ba.has(f))&&(ba.delete(f),typeof h=="function"&&h(_,{success:E}))},v=_=>{m(_,t.useGlobalTarget||T_(f,_.target))},g=_=>{m(_,!1)};window.addEventListener("pointerup",v,o),window.addEventListener("pointercancel",g,o)};return r.forEach(d=>{!vE(d)&&d.getAttribute("tabindex")===null&&(d.tabIndex=0),(t.useGlobalTarget?window:d).addEventListener("pointerdown",u,o),d.addEventListener("focus",h=>xE(h,o),o)}),l}function yE(n){return n==="x"||n==="y"?Ii[n]?null:(Ii[n]=!0,()=>{Ii[n]=!1}):Ii.x||Ii.y?null:(Ii.x=Ii.y=!0,()=>{Ii.x=Ii.y=!1})}const w_=new Set(["width","height","top","left","right","bottom",...Uo]);let Bu;function SE(){Bu=void 0}const Ji={now:()=>(Bu===void 0&&Ji.set(Mn.isProcessing||g1.useManualTiming?Mn.timestamp:performance.now()),Bu),set:n=>{Bu=n,queueMicrotask(SE)}};function Mp(n,e){n.indexOf(e)===-1&&n.push(e)}function Ep(n,e){const t=n.indexOf(e);t>-1&&n.splice(t,1)}class Tp{constructor(){this.subscriptions=[]}add(e){return Mp(this.subscriptions,e),()=>Ep(this.subscriptions,e)}notify(e,t,r){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,t,r);else for(let l=0;l<o;l++){const u=this.subscriptions[l];u&&u(e,t,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}function A_(n,e){return e?n*(1e3/e):0}const B0=30,ME=n=>!isNaN(parseFloat(n)),Na={current:void 0};class EE{constructor(e,t={}){this.version="11.18.2",this.canTrackVelocity=null,this.events={},this.updateAndNotify=(r,o=!0)=>{const l=Ji.now();this.updatedAt!==l&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),o&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Ji.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=ME(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new Tp);const r=this.events[e].add(t);return e==="change"?()=>{r(),Ut.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e,t=!0){!t||!this.passiveEffect?this.updateAndNotify(e,t):this.passiveEffect(e,this.updateAndNotify)}setWithVelocity(e,t,r){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-r}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return Na.current&&Na.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const e=Ji.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>B0)return 0;const t=Math.min(this.updatedAt-this.prevUpdatedAt,B0);return A_(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Co(n,e){return new EE(n,e)}function TE(n,e,t){n.hasValue(e)?n.getValue(e).set(t):n.addValue(e,Co(t))}function wE(n,e){const t=gc(n,e);let{transitionEnd:r={},transition:o={},...l}=t||{};l={...l,...r};for(const u in l){const d=O1(l[u]);TE(n,u,d)}}function AE(n){return!!(En(n)&&n.add)}function $f(n,e){const t=n.getValue("willChange");if(AE(t))return t.add(e)}function R_(n){return n.props[i_]}const C_=(n,e,t)=>(((1-3*t+3*e)*n+(3*t-6*e))*n+3*e)*n,RE=1e-7,CE=12;function bE(n,e,t,r,o){let l,u,d=0;do u=e+(t-e)/2,l=C_(u,r,o)-n,l>0?t=u:e=u;while(Math.abs(l)>RE&&++d<CE);return u}function Ka(n,e,t,r){if(n===e&&t===r)return ui;const o=l=>bE(l,0,1,n,t);return l=>l===0||l===1?l:C_(o(l),e,r)}const b_=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2,P_=n=>e=>1-n(1-e),L_=Ka(.33,1.53,.69,.99),wp=P_(L_),D_=b_(wp),N_=n=>(n*=2)<1?.5*wp(n):.5*(2-Math.pow(2,-10*(n-1))),Ap=n=>1-Math.sin(Math.acos(n)),I_=P_(Ap),U_=b_(Ap),F_=n=>/^0[^.\s]+$/u.test(n);function PE(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||F_(n):!0}const Ia=n=>Math.round(n*1e5)/1e5,Rp=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function LE(n){return n==null}const DE=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Cp=(n,e)=>t=>!!(typeof t=="string"&&DE.test(t)&&t.startsWith(n)||e&&!LE(t)&&Object.prototype.hasOwnProperty.call(t,e)),O_=(n,e,t)=>r=>{if(typeof r!="string")return r;const[o,l,u,d]=r.match(Rp);return{[n]:parseFloat(o),[e]:parseFloat(l),[t]:parseFloat(u),alpha:d!==void 0?parseFloat(d):1}},NE=n=>Er(0,255,n),of={...Fo,transform:n=>Math.round(NE(n))},ws={test:Cp("rgb","red"),parse:O_("red","green","blue"),transform:({red:n,green:e,blue:t,alpha:r=1})=>"rgba("+of.transform(n)+", "+of.transform(e)+", "+of.transform(t)+", "+Ia(Ba.transform(r))+")"};function IE(n){let e="",t="",r="",o="";return n.length>5?(e=n.substring(1,3),t=n.substring(3,5),r=n.substring(5,7),o=n.substring(7,9)):(e=n.substring(1,2),t=n.substring(2,3),r=n.substring(3,4),o=n.substring(4,5),e+=e,t+=t,r+=r,o+=o),{red:parseInt(e,16),green:parseInt(t,16),blue:parseInt(r,16),alpha:o?parseInt(o,16)/255:1}}const Kf={test:Cp("#"),parse:IE,transform:ws.transform},vo={test:Cp("hsl","hue"),parse:O_("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:r=1})=>"hsla("+Math.round(n)+", "+Zi.transform(Ia(e))+", "+Zi.transform(Ia(t))+", "+Ia(Ba.transform(r))+")"},On={test:n=>ws.test(n)||Kf.test(n)||vo.test(n),parse:n=>ws.test(n)?ws.parse(n):vo.test(n)?vo.parse(n):Kf.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?ws.transform(n):vo.transform(n)},UE=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function FE(n){var e,t;return isNaN(n)&&typeof n=="string"&&(((e=n.match(Rp))===null||e===void 0?void 0:e.length)||0)+(((t=n.match(UE))===null||t===void 0?void 0:t.length)||0)>0}const k_="number",B_="color",OE="var",kE="var(",z0="${}",BE=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function za(n){const e=n.toString(),t=[],r={color:[],number:[],var:[]},o=[];let l=0;const d=e.replace(BE,f=>(On.test(f)?(r.color.push(l),o.push(B_),t.push(On.parse(f))):f.startsWith(kE)?(r.var.push(l),o.push(OE),t.push(f)):(r.number.push(l),o.push(k_),t.push(parseFloat(f))),++l,z0)).split(z0);return{values:t,split:d,indexes:r,types:o}}function z_(n){return za(n).values}function V_(n){const{split:e,types:t}=za(n),r=e.length;return o=>{let l="";for(let u=0;u<r;u++)if(l+=e[u],o[u]!==void 0){const d=t[u];d===k_?l+=Ia(o[u]):d===B_?l+=On.transform(o[u]):l+=o[u]}return l}}const zE=n=>typeof n=="number"?0:n;function VE(n){const e=z_(n);return V_(n)(e.map(zE))}const es={test:FE,parse:z_,createTransformer:V_,getAnimatableNone:VE},HE=new Set(["brightness","contrast","saturate","opacity"]);function GE(n){const[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;const[r]=t.match(Rp)||[];if(!r)return n;const o=t.replace(r,"");let l=HE.has(e)?1:0;return r!==t&&(l*=100),e+"("+l+o+")"}const WE=/\b([a-z-]*)\(.*?\)/gu,Zf={...es,getAnimatableNone:n=>{const e=n.match(WE);return e?e.map(GE).join(" "):n}},XE={...fp,color:On,backgroundColor:On,outlineColor:On,fill:On,stroke:On,borderColor:On,borderTopColor:On,borderRightColor:On,borderBottomColor:On,borderLeftColor:On,filter:Zf,WebkitFilter:Zf},bp=n=>XE[n];function H_(n,e){let t=bp(n);return t!==Zf&&(t=es),t.getAnimatableNone?t.getAnimatableNone(e):void 0}const jE=new Set(["auto","none","0"]);function YE(n,e,t){let r=0,o;for(;r<n.length&&!o;){const l=n[r];typeof l=="string"&&!jE.has(l)&&za(l).values.length&&(o=n[r]),r++}if(o&&t)for(const l of e)n[l]=H_(t,o)}const V0=n=>n===Fo||n===st,H0=(n,e)=>parseFloat(n.split(", ")[e]),G0=(n,e)=>(t,{transform:r})=>{if(r==="none"||!r)return 0;const o=r.match(/^matrix3d\((.+)\)$/u);if(o)return H0(o[1],e);{const l=r.match(/^matrix\((.+)\)$/u);return l?H0(l[1],n):0}},qE=new Set(["x","y","z"]),$E=Uo.filter(n=>!qE.has(n));function KE(n){const e=[];return $E.forEach(t=>{const r=n.getValue(t);r!==void 0&&(e.push([t,r.get()]),r.set(t.startsWith("scale")?1:0))}),e}const bo={width:({x:n},{paddingLeft:e="0",paddingRight:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),height:({y:n},{paddingTop:e="0",paddingBottom:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),top:(n,{top:e})=>parseFloat(e),left:(n,{left:e})=>parseFloat(e),bottom:({y:n},{top:e})=>parseFloat(e)+(n.max-n.min),right:({x:n},{left:e})=>parseFloat(e)+(n.max-n.min),x:G0(4,13),y:G0(5,14)};bo.translateX=bo.x;bo.translateY=bo.y;const As=new Set;let Jf=!1,Qf=!1;function G_(){if(Qf){const n=Array.from(As).filter(r=>r.needsMeasurement),e=new Set(n.map(r=>r.element)),t=new Map;e.forEach(r=>{const o=KE(r);o.length&&(t.set(r,o),r.render())}),n.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();const o=t.get(r);o&&o.forEach(([l,u])=>{var d;(d=r.getValue(l))===null||d===void 0||d.set(u)})}),n.forEach(r=>r.measureEndState()),n.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}Qf=!1,Jf=!1,As.forEach(n=>n.complete()),As.clear()}function W_(){As.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Qf=!0)})}function ZE(){W_(),G_()}class Pp{constructor(e,t,r,o,l,u=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=r,this.motionValue=o,this.element=l,this.isAsync=u}scheduleResolve(){this.isScheduled=!0,this.isAsync?(As.add(this),Jf||(Jf=!0,Ut.read(W_),Ut.resolveKeyframes(G_))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:t,element:r,motionValue:o}=this;for(let l=0;l<e.length;l++)if(e[l]===null)if(l===0){const u=o==null?void 0:o.get(),d=e[e.length-1];if(u!==void 0)e[0]=u;else if(r&&t){const f=r.readValue(t,d);f!=null&&(e[0]=f)}e[0]===void 0&&(e[0]=d),o&&u===void 0&&o.set(e[0])}else e[l]=e[l-1]}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),As.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,As.delete(this))}resume(){this.isComplete||this.scheduleResolve()}}const X_=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),JE=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function QE(n){const e=JE.exec(n);if(!e)return[,];const[,t,r,o]=e;return[`--${t??r}`,o]}function j_(n,e,t=1){const[r,o]=QE(n);if(!r)return;const l=window.getComputedStyle(e).getPropertyValue(r);if(l){const u=l.trim();return X_(u)?parseFloat(u):u}return dp(o)?j_(o,e,t+1):o}const Y_=n=>e=>e.test(n),eT={test:n=>n==="auto",parse:n=>n},q_=[Fo,st,Zi,qr,G1,H1,eT],W0=n=>q_.find(Y_(n));class $_ extends Pp{constructor(e,t,r,o,l){super(e,t,r,o,l,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:t,name:r}=this;if(!t||!t.current)return;super.readKeyframes();for(let f=0;f<e.length;f++){let h=e[f];if(typeof h=="string"&&(h=h.trim(),dp(h))){const m=j_(h,t.current);m!==void 0&&(e[f]=m),f===e.length-1&&(this.finalKeyframe=h)}}if(this.resolveNoneKeyframes(),!w_.has(r)||e.length!==2)return;const[o,l]=e,u=W0(o),d=W0(l);if(u!==d)if(V0(u)&&V0(d))for(let f=0;f<e.length;f++){const h=e[f];typeof h=="string"&&(e[f]=parseFloat(h))}else this.needsMeasurement=!0}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:t}=this,r=[];for(let o=0;o<e.length;o++)PE(e[o])&&r.push(o);r.length&&YE(e,r,t)}measureInitialState(){const{element:e,unresolvedKeyframes:t,name:r}=this;if(!e||!e.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=bo[r](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;const o=t[t.length-1];o!==void 0&&e.getValue(r,o).jump(o,!1)}measureEndState(){var e;const{element:t,name:r,unresolvedKeyframes:o}=this;if(!t||!t.current)return;const l=t.getValue(r);l&&l.jump(this.measuredOrigin,!1);const u=o.length-1,d=o[u];o[u]=bo[r](t.measureViewportBox(),window.getComputedStyle(t.current)),d!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=d),!((e=this.removedTransforms)===null||e===void 0)&&e.length&&this.removedTransforms.forEach(([f,h])=>{t.getValue(f).set(h)}),this.resolveNoneKeyframes()}}const X0=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(es.test(n)||n==="0")&&!n.startsWith("url("));function tT(n){const e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function nT(n,e,t,r){const o=n[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const l=n[n.length-1],u=X0(o,e),d=X0(l,e);return!u||!d?!1:tT(n)||(t==="spring"||_p(t))&&r}const iT=n=>n!==null;function vc(n,{repeat:e,repeatType:t="loop"},r){const o=n.filter(iT),l=e&&t!=="loop"&&e%2===1?0:o.length-1;return!l||r===void 0?o[l]:r}const rT=40;class K_{constructor({autoplay:e=!0,delay:t=0,type:r="keyframes",repeat:o=0,repeatDelay:l=0,repeatType:u="loop",...d}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=Ji.now(),this.options={autoplay:e,delay:t,type:r,repeat:o,repeatDelay:l,repeatType:u,...d},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt?this.resolvedAt-this.createdAt>rT?this.resolvedAt:this.createdAt:this.createdAt}get resolved(){return!this._resolved&&!this.hasAttemptedResolve&&ZE(),this._resolved}onKeyframesResolved(e,t){this.resolvedAt=Ji.now(),this.hasAttemptedResolve=!0;const{name:r,type:o,velocity:l,delay:u,onComplete:d,onUpdate:f,isGenerator:h}=this.options;if(!h&&!nT(e,r,o,l))if(u)this.options.duration=0;else{f&&f(vc(e,this.options,t)),d&&d(),this.resolveFinishedPromise();return}const m=this.initPlayback(e,t);m!==!1&&(this._resolved={keyframes:e,finalKeyframe:t,...m},this.onPostResolved())}onPostResolved(){}then(e,t){return this.currentFinishedPromise.then(e,t)}flatten(){this.options.type="keyframes",this.options.ease="linear"}updateFinishedPromise(){this.currentFinishedPromise=new Promise(e=>{this.resolveFinishedPromise=e})}}const $t=(n,e,t)=>n+(e-n)*t;function af(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function sT({hue:n,saturation:e,lightness:t,alpha:r}){n/=360,e/=100,t/=100;let o=0,l=0,u=0;if(!e)o=l=u=t;else{const d=t<.5?t*(1+e):t+e-t*e,f=2*t-d;o=af(f,d,n+1/3),l=af(f,d,n),u=af(f,d,n-1/3)}return{red:Math.round(o*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:r}}function Ku(n,e){return t=>t>0?e:n}const lf=(n,e,t)=>{const r=n*n,o=t*(e*e-r)+r;return o<0?0:Math.sqrt(o)},oT=[Kf,ws,vo],aT=n=>oT.find(e=>e.test(n));function j0(n){const e=aT(n);if(!e)return!1;let t=e.parse(n);return e===vo&&(t=sT(t)),t}const Y0=(n,e)=>{const t=j0(n),r=j0(e);if(!t||!r)return Ku(n,e);const o={...t};return l=>(o.red=lf(t.red,r.red,l),o.green=lf(t.green,r.green,l),o.blue=lf(t.blue,r.blue,l),o.alpha=$t(t.alpha,r.alpha,l),ws.transform(o))},lT=(n,e)=>t=>e(n(t)),Za=(...n)=>n.reduce(lT),eh=new Set(["none","hidden"]);function uT(n,e){return eh.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function cT(n,e){return t=>$t(n,e,t)}function Lp(n){return typeof n=="number"?cT:typeof n=="string"?dp(n)?Ku:On.test(n)?Y0:hT:Array.isArray(n)?Z_:typeof n=="object"?On.test(n)?Y0:dT:Ku}function Z_(n,e){const t=[...n],r=t.length,o=n.map((l,u)=>Lp(l)(l,e[u]));return l=>{for(let u=0;u<r;u++)t[u]=o[u](l);return t}}function dT(n,e){const t={...n,...e},r={};for(const o in t)n[o]!==void 0&&e[o]!==void 0&&(r[o]=Lp(n[o])(n[o],e[o]));return o=>{for(const l in r)t[l]=r[l](o);return t}}function fT(n,e){var t;const r=[],o={color:0,var:0,number:0};for(let l=0;l<e.values.length;l++){const u=e.types[l],d=n.indexes[u][o[u]],f=(t=n.values[d])!==null&&t!==void 0?t:0;r[l]=f,o[u]++}return r}const hT=(n,e)=>{const t=es.createTransformer(e),r=za(n),o=za(e);return r.indexes.var.length===o.indexes.var.length&&r.indexes.color.length===o.indexes.color.length&&r.indexes.number.length>=o.indexes.number.length?eh.has(n)&&!o.values.length||eh.has(e)&&!r.values.length?uT(n,e):Za(Z_(fT(r,o),o.values),t):Ku(n,e)};function J_(n,e,t){return typeof n=="number"&&typeof e=="number"&&typeof t=="number"?$t(n,e,t):Lp(n)(n,e)}const pT=5;function Q_(n,e,t){const r=Math.max(e-pT,0);return A_(t-n(r),e-r)}const tn={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},uf=.001;function mT({duration:n=tn.duration,bounce:e=tn.bounce,velocity:t=tn.velocity,mass:r=tn.mass}){let o,l,u=1-e;u=Er(tn.minDamping,tn.maxDamping,u),n=Er(tn.minDuration,tn.maxDuration,_r(n)),u<1?(o=h=>{const m=h*u,v=m*n,g=m-t,_=th(h,u),E=Math.exp(-v);return uf-g/_*E},l=h=>{const v=h*u*n,g=v*t+t,_=Math.pow(u,2)*Math.pow(h,2)*n,E=Math.exp(-v),T=th(Math.pow(h,2),u);return(-o(h)+uf>0?-1:1)*((g-_)*E)/T}):(o=h=>{const m=Math.exp(-h*n),v=(h-t)*n+1;return-uf+m*v},l=h=>{const m=Math.exp(-h*n),v=(t-h)*(n*n);return m*v});const d=5/n,f=vT(o,l,d);if(n=xr(n),isNaN(f))return{stiffness:tn.stiffness,damping:tn.damping,duration:n};{const h=Math.pow(f,2)*r;return{stiffness:h,damping:u*2*Math.sqrt(r*h),duration:n}}}const gT=12;function vT(n,e,t){let r=t;for(let o=1;o<gT;o++)r=r-n(r)/e(r);return r}function th(n,e){return n*Math.sqrt(1-e*e)}const xT=["duration","bounce"],_T=["stiffness","damping","mass"];function q0(n,e){return e.some(t=>n[t]!==void 0)}function yT(n){let e={velocity:tn.velocity,stiffness:tn.stiffness,damping:tn.damping,mass:tn.mass,isResolvedFromDuration:!1,...n};if(!q0(n,_T)&&q0(n,xT))if(n.visualDuration){const t=n.visualDuration,r=2*Math.PI/(t*1.2),o=r*r,l=2*Er(.05,1,1-(n.bounce||0))*Math.sqrt(o);e={...e,mass:tn.mass,stiffness:o,damping:l}}else{const t=mT(n);e={...e,...t,mass:tn.mass},e.isResolvedFromDuration=!0}return e}function ey(n=tn.visualDuration,e=tn.bounce){const t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n;let{restSpeed:r,restDelta:o}=t;const l=t.keyframes[0],u=t.keyframes[t.keyframes.length-1],d={done:!1,value:l},{stiffness:f,damping:h,mass:m,duration:v,velocity:g,isResolvedFromDuration:_}=yT({...t,velocity:-_r(t.velocity||0)}),E=g||0,T=h/(2*Math.sqrt(f*m)),y=u-l,S=_r(Math.sqrt(f/m)),w=Math.abs(y)<5;r||(r=w?tn.restSpeed.granular:tn.restSpeed.default),o||(o=w?tn.restDelta.granular:tn.restDelta.default);let L;if(T<1){const D=th(S,T);L=N=>{const M=Math.exp(-T*S*N);return u-M*((E+T*S*y)/D*Math.sin(D*N)+y*Math.cos(D*N))}}else if(T===1)L=D=>u-Math.exp(-S*D)*(y+(E+S*y)*D);else{const D=S*Math.sqrt(T*T-1);L=N=>{const M=Math.exp(-T*S*N),C=Math.min(D*N,300);return u-M*((E+T*S*y)*Math.sinh(C)+D*y*Math.cosh(C))/D}}const b={calculatedDuration:_&&v||null,next:D=>{const N=L(D);if(_)d.done=D>=v;else{let M=0;T<1&&(M=D===0?xr(E):Q_(L,D,N));const C=Math.abs(M)<=r,z=Math.abs(u-N)<=o;d.done=C&&z}return d.value=d.done?u:N,d},toString:()=>{const D=Math.min(x_(b),Yf),N=__(M=>b.next(D*M).value,D,30);return D+"ms "+N}};return b}function $0({keyframes:n,velocity:e=0,power:t=.8,timeConstant:r=325,bounceDamping:o=10,bounceStiffness:l=500,modifyTarget:u,min:d,max:f,restDelta:h=.5,restSpeed:m}){const v=n[0],g={done:!1,value:v},_=C=>d!==void 0&&C<d||f!==void 0&&C>f,E=C=>d===void 0?f:f===void 0||Math.abs(d-C)<Math.abs(f-C)?d:f;let T=t*e;const y=v+T,S=u===void 0?y:u(y);S!==y&&(T=S-v);const w=C=>-T*Math.exp(-C/r),L=C=>S+w(C),b=C=>{const z=w(C),k=L(C);g.done=Math.abs(z)<=h,g.value=g.done?S:k};let D,N;const M=C=>{_(g.value)&&(D=C,N=ey({keyframes:[g.value,E(g.value)],velocity:Q_(L,C,g.value),damping:o,stiffness:l,restDelta:h,restSpeed:m}))};return M(0),{calculatedDuration:null,next:C=>{let z=!1;return!N&&D===void 0&&(z=!0,b(C),M(C)),D!==void 0&&C>=D?N.next(C-D):(!z&&b(C),g)}}}const ST=Ka(.42,0,1,1),MT=Ka(0,0,.58,1),ty=Ka(.42,0,.58,1),ET=n=>Array.isArray(n)&&typeof n[0]!="number",TT={linear:ui,easeIn:ST,easeInOut:ty,easeOut:MT,circIn:Ap,circInOut:U_,circOut:I_,backIn:wp,backInOut:D_,backOut:L_,anticipate:N_},K0=n=>{if(yp(n)){Jx(n.length===4);const[e,t,r,o]=n;return Ka(e,t,r,o)}else if(typeof n=="string")return TT[n];return n};function wT(n,e,t){const r=[],o=t||J_,l=n.length-1;for(let u=0;u<l;u++){let d=o(n[u],n[u+1]);if(e){const f=Array.isArray(e)?e[u]||ui:e;d=Za(f,d)}r.push(d)}return r}function ny(n,e,{clamp:t=!0,ease:r,mixer:o}={}){const l=n.length;if(Jx(l===e.length),l===1)return()=>e[0];if(l===2&&e[0]===e[1])return()=>e[1];const u=n[0]===n[1];n[0]>n[l-1]&&(n=[...n].reverse(),e=[...e].reverse());const d=wT(e,r,o),f=d.length,h=m=>{if(u&&m<n[0])return e[0];let v=0;if(f>1)for(;v<n.length-2&&!(m<n[v+1]);v++);const g=Ao(n[v],n[v+1],m);return d[v](g)};return t?m=>h(Er(n[0],n[l-1],m)):h}function AT(n,e){const t=n[n.length-1];for(let r=1;r<=e;r++){const o=Ao(0,e,r);n.push($t(t,1,o))}}function RT(n){const e=[0];return AT(e,n.length-1),e}function CT(n,e){return n.map(t=>t*e)}function bT(n,e){return n.map(()=>e||ty).splice(0,n.length-1)}function Zu({duration:n=300,keyframes:e,times:t,ease:r="easeInOut"}){const o=ET(r)?r.map(K0):K0(r),l={done:!1,value:e[0]},u=CT(t&&t.length===e.length?t:RT(e),n),d=ny(u,e,{ease:Array.isArray(o)?o:bT(e,o)});return{calculatedDuration:n,next:f=>(l.value=d(f),l.done=f>=n,l)}}const PT=n=>{const e=({timestamp:t})=>n(t);return{start:()=>Ut.update(e,!0),stop:()=>Mr(e),now:()=>Mn.isProcessing?Mn.timestamp:Ji.now()}},LT={decay:$0,inertia:$0,tween:Zu,keyframes:Zu,spring:ey},DT=n=>n/100;class xc extends K_{constructor(e){super(e),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState="running",this.startTime=null,this.state="idle",this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.teardown();const{onStop:f}=this.options;f&&f()};const{name:t,motionValue:r,element:o,keyframes:l}=this.options,u=(o==null?void 0:o.KeyframeResolver)||Pp,d=(f,h)=>this.onKeyframesResolved(f,h);this.resolver=new u(l,d,t,r,o),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(e){const{type:t="keyframes",repeat:r=0,repeatDelay:o=0,repeatType:l,velocity:u=0}=this.options,d=_p(t)?t:LT[t]||Zu;let f,h;d!==Zu&&typeof e[0]!="number"&&(f=Za(DT,J_(e[0],e[1])),e=[0,100]);const m=d({...this.options,keyframes:e});l==="mirror"&&(h=d({...this.options,keyframes:[...e].reverse(),velocity:-u})),m.calculatedDuration===null&&(m.calculatedDuration=x_(m));const{calculatedDuration:v}=m,g=v+o,_=g*(r+1)-o;return{generator:m,mirroredGenerator:h,mapPercentToKeyframes:f,calculatedDuration:v,resolvedDuration:g,totalDuration:_}}onPostResolved(){const{autoplay:e=!0}=this.options;this.play(),this.pendingPlayState==="paused"||!e?this.pause():this.state=this.pendingPlayState}tick(e,t=!1){const{resolved:r}=this;if(!r){const{keyframes:C}=this.options;return{done:!0,value:C[C.length-1]}}const{finalKeyframe:o,generator:l,mirroredGenerator:u,mapPercentToKeyframes:d,keyframes:f,calculatedDuration:h,totalDuration:m,resolvedDuration:v}=r;if(this.startTime===null)return l.next(0);const{delay:g,repeat:_,repeatType:E,repeatDelay:T,onUpdate:y}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-m/this.speed,this.startTime)),t?this.currentTime=e:this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=Math.round(e-this.startTime)*this.speed;const S=this.currentTime-g*(this.speed>=0?1:-1),w=this.speed>=0?S<0:S>m;this.currentTime=Math.max(S,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=m);let L=this.currentTime,b=l;if(_){const C=Math.min(this.currentTime,m)/v;let z=Math.floor(C),k=C%1;!k&&C>=1&&(k=1),k===1&&z--,z=Math.min(z,_+1),!!(z%2)&&(E==="reverse"?(k=1-k,T&&(k-=T/v)):E==="mirror"&&(b=u)),L=Er(0,1,k)*v}const D=w?{done:!1,value:f[0]}:b.next(L);d&&(D.value=d(D.value));let{done:N}=D;!w&&h!==null&&(N=this.speed>=0?this.currentTime>=m:this.currentTime<=0);const M=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&N);return M&&o!==void 0&&(D.value=vc(f,this.options,o)),y&&y(D.value),M&&this.finish(),D}get duration(){const{resolved:e}=this;return e?_r(e.calculatedDuration):0}get time(){return _r(this.currentTime)}set time(e){e=xr(e),this.currentTime=e,this.holdTime!==null||this.speed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.speed)}get speed(){return this.playbackSpeed}set speed(e){const t=this.playbackSpeed!==e;this.playbackSpeed=e,t&&(this.time=_r(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved){this.pendingPlayState="running";return}if(this.isStopped)return;const{driver:e=PT,onPlay:t,startTime:r}=this.options;this.driver||(this.driver=e(l=>this.tick(l))),t&&t();const o=this.driver.now();this.holdTime!==null?this.startTime=o-this.holdTime:this.startTime?this.state==="finished"&&(this.startTime=o):this.startTime=r??this.calcStartTime(),this.state==="finished"&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state="running",this.driver.start()}pause(){var e;if(!this._resolved){this.pendingPlayState="paused";return}this.state="paused",this.holdTime=(e=this.currentTime)!==null&&e!==void 0?e:0}complete(){this.state!=="running"&&this.play(),this.pendingPlayState=this.state="finished",this.holdTime=null}finish(){this.teardown(),this.state="finished";const{onComplete:e}=this.options;e&&e()}cancel(){this.cancelTime!==null&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state="idle",this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}}function NT(n){return new xc(n)}const IT=new Set(["opacity","clipPath","filter","transform"]);function UT(n,e,t,{delay:r=0,duration:o=300,repeat:l=0,repeatType:u="loop",ease:d="easeInOut",times:f}={}){const h={[e]:t};f&&(h.offset=f);const m=S_(d,o);return Array.isArray(m)&&(h.easing=m),n.animate(h,{delay:r,duration:o,easing:Array.isArray(m)?"linear":m,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"})}const FT=rp(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),Ju=10,OT=2e4;function kT(n){return _p(n.type)||n.type==="spring"||!y_(n.ease)}function BT(n,e){const t=new xc({...e,keyframes:n,repeat:0,delay:0,isGenerator:!0});let r={done:!1,value:n[0]};const o=[];let l=0;for(;!r.done&&l<OT;)r=t.sample(l),o.push(r.value),l+=Ju;return{times:void 0,keyframes:o,duration:l-Ju,ease:"linear"}}const iy={anticipate:N_,backInOut:D_,circInOut:U_};function zT(n){return n in iy}class Z0 extends K_{constructor(e){super(e);const{name:t,motionValue:r,element:o,keyframes:l}=this.options;this.resolver=new $_(l,(u,d)=>this.onKeyframesResolved(u,d),t,r,o),this.resolver.scheduleResolve()}initPlayback(e,t){let{duration:r=300,times:o,ease:l,type:u,motionValue:d,name:f,startTime:h}=this.options;if(!d.owner||!d.owner.current)return!1;if(typeof l=="string"&&$u()&&zT(l)&&(l=iy[l]),kT(this.options)){const{onComplete:v,onUpdate:g,motionValue:_,element:E,...T}=this.options,y=BT(e,T);e=y.keyframes,e.length===1&&(e[1]=e[0]),r=y.duration,o=y.times,l=y.ease,u="keyframes"}const m=UT(d.owner.current,f,e,{...this.options,duration:r,times:o,ease:l});return m.startTime=h??this.calcStartTime(),this.pendingTimeline?(U0(m,this.pendingTimeline),this.pendingTimeline=void 0):m.onfinish=()=>{const{onComplete:v}=this.options;d.set(vc(e,this.options,t)),v&&v(),this.cancel(),this.resolveFinishedPromise()},{animation:m,duration:r,times:o,type:u,ease:l,keyframes:e}}get duration(){const{resolved:e}=this;if(!e)return 0;const{duration:t}=e;return _r(t)}get time(){const{resolved:e}=this;if(!e)return 0;const{animation:t}=e;return _r(t.currentTime||0)}set time(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.currentTime=xr(e)}get speed(){const{resolved:e}=this;if(!e)return 1;const{animation:t}=e;return t.playbackRate}set speed(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.playbackRate=e}get state(){const{resolved:e}=this;if(!e)return"idle";const{animation:t}=e;return t.playState}get startTime(){const{resolved:e}=this;if(!e)return null;const{animation:t}=e;return t.startTime}attachTimeline(e){if(!this._resolved)this.pendingTimeline=e;else{const{resolved:t}=this;if(!t)return ui;const{animation:r}=t;U0(r,e)}return ui}play(){if(this.isStopped)return;const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.playState==="finished"&&this.updateFinishedPromise(),t.play()}pause(){const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.resolveFinishedPromise(),this.updateFinishedPromise();const{resolved:e}=this;if(!e)return;const{animation:t,keyframes:r,duration:o,type:l,ease:u,times:d}=e;if(t.playState==="idle"||t.playState==="finished")return;if(this.time){const{motionValue:h,onUpdate:m,onComplete:v,element:g,..._}=this.options,E=new xc({..._,keyframes:r,duration:o,type:l,ease:u,times:d,isGenerator:!0}),T=xr(this.time);h.setWithVelocity(E.sample(T-Ju).value,E.sample(T).value,Ju)}const{onStop:f}=this.options;f&&f(),this.cancel()}complete(){const{resolved:e}=this;e&&e.animation.finish()}cancel(){const{resolved:e}=this;e&&e.animation.cancel()}static supports(e){const{motionValue:t,name:r,repeatDelay:o,repeatType:l,damping:u,type:d}=e;if(!t||!t.owner||!(t.owner.current instanceof HTMLElement))return!1;const{onUpdate:f,transformTemplate:h}=t.owner.getProps();return FT()&&r&&IT.has(r)&&!f&&!h&&!o&&l!=="mirror"&&u!==0&&d!=="inertia"}}const VT={type:"spring",stiffness:500,damping:25,restSpeed:10},HT=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),GT={type:"keyframes",duration:.8},WT={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},XT=(n,{keyframes:e})=>e.length>2?GT:bs.has(n)?n.startsWith("scale")?HT(e[1]):VT:WT;function jT({when:n,delay:e,delayChildren:t,staggerChildren:r,staggerDirection:o,repeat:l,repeatType:u,repeatDelay:d,from:f,elapsed:h,...m}){return!!Object.keys(m).length}const Dp=(n,e,t,r={},o,l)=>u=>{const d=xp(r,n)||{},f=d.delay||r.delay||0;let{elapsed:h=0}=r;h=h-xr(f);let m={keyframes:Array.isArray(t)?t:[null,t],ease:"easeOut",velocity:e.getVelocity(),...d,delay:-h,onUpdate:g=>{e.set(g),d.onUpdate&&d.onUpdate(g)},onComplete:()=>{u(),d.onComplete&&d.onComplete()},name:n,motionValue:e,element:l?void 0:o};jT(d)||(m={...m,...XT(n,m)}),m.duration&&(m.duration=xr(m.duration)),m.repeatDelay&&(m.repeatDelay=xr(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let v=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(m.duration=0,m.delay===0&&(v=!0)),v&&!l&&e.get()!==void 0){const g=vc(m.keyframes,d);if(g!==void 0)return Ut.update(()=>{m.onUpdate(g),m.onComplete()}),new dE([])}return!l&&Z0.supports(m)?new Z0(m):new xc(m)};function YT({protectedKeys:n,needsAnimating:e},t){const r=n.hasOwnProperty(t)&&e[t]!==!0;return e[t]=!1,r}function ry(n,e,{delay:t=0,transitionOverride:r,type:o}={}){var l;let{transition:u=n.getDefaultTransition(),transitionEnd:d,...f}=e;r&&(u=r);const h=[],m=o&&n.animationState&&n.animationState.getState()[o];for(const v in f){const g=n.getValue(v,(l=n.latestValues[v])!==null&&l!==void 0?l:null),_=f[v];if(_===void 0||m&&YT(m,v))continue;const E={delay:t,...xp(u||{},v)};let T=!1;if(window.MotionHandoffAnimation){const S=R_(n);if(S){const w=window.MotionHandoffAnimation(S,v,Ut);w!==null&&(E.startTime=w,T=!0)}}$f(n,v),g.start(Dp(v,g,_,n.shouldReduceMotion&&w_.has(v)?{type:!1}:E,n,T));const y=g.animation;y&&h.push(y)}return d&&Promise.all(h).then(()=>{Ut.update(()=>{d&&wE(n,d)})}),h}function nh(n,e,t={}){var r;const o=gc(n,e,t.type==="exit"?(r=n.presenceContext)===null||r===void 0?void 0:r.custom:void 0);let{transition:l=n.getDefaultTransition()||{}}=o||{};t.transitionOverride&&(l=t.transitionOverride);const u=o?()=>Promise.all(ry(n,o,t)):()=>Promise.resolve(),d=n.variantChildren&&n.variantChildren.size?(h=0)=>{const{delayChildren:m=0,staggerChildren:v,staggerDirection:g}=l;return qT(n,e,m+h,v,g,t)}:()=>Promise.resolve(),{when:f}=l;if(f){const[h,m]=f==="beforeChildren"?[u,d]:[d,u];return h().then(()=>m())}else return Promise.all([u(),d(t.delay)])}function qT(n,e,t=0,r=0,o=1,l){const u=[],d=(n.variantChildren.size-1)*r,f=o===1?(h=0)=>h*r:(h=0)=>d-h*r;return Array.from(n.variantChildren).sort($T).forEach((h,m)=>{h.notify("AnimationStart",e),u.push(nh(h,e,{...l,delay:t+f(m)}).then(()=>h.notify("AnimationComplete",e)))}),Promise.all(u)}function $T(n,e){return n.sortNodePosition(e)}function KT(n,e,t={}){n.notify("AnimationStart",e);let r;if(Array.isArray(e)){const o=e.map(l=>nh(n,l,t));r=Promise.all(o)}else if(typeof e=="string")r=nh(n,e,t);else{const o=typeof e=="function"?gc(n,e,t.custom):e;r=Promise.all(ry(n,o,t))}return r.then(()=>{n.notify("AnimationComplete",e)})}const ZT=op.length;function sy(n){if(!n)return;if(!n.isControllingVariants){const t=n.parent?sy(n.parent)||{}:{};return n.props.initial!==void 0&&(t.initial=n.props.initial),t}const e={};for(let t=0;t<ZT;t++){const r=op[t],o=n.props[r];(ka(o)||o===!1)&&(e[r]=o)}return e}const JT=[...sp].reverse(),QT=sp.length;function ew(n){return e=>Promise.all(e.map(({animation:t,options:r})=>KT(n,t,r)))}function tw(n){let e=ew(n),t=J0(),r=!0;const o=f=>(h,m)=>{var v;const g=gc(n,m,f==="exit"?(v=n.presenceContext)===null||v===void 0?void 0:v.custom:void 0);if(g){const{transition:_,transitionEnd:E,...T}=g;h={...h,...T,...E}}return h};function l(f){e=f(n)}function u(f){const{props:h}=n,m=sy(n.parent)||{},v=[],g=new Set;let _={},E=1/0;for(let y=0;y<QT;y++){const S=JT[y],w=t[S],L=h[S]!==void 0?h[S]:m[S],b=ka(L),D=S===f?w.isActive:null;D===!1&&(E=y);let N=L===m[S]&&L!==h[S]&&b;if(N&&r&&n.manuallyAnimateOnMount&&(N=!1),w.protectedKeys={..._},!w.isActive&&D===null||!L&&!w.prevProp||pc(L)||typeof L=="boolean")continue;const M=nw(w.prevProp,L);let C=M||S===f&&w.isActive&&!N&&b||y>E&&b,z=!1;const k=Array.isArray(L)?L:[L];let G=k.reduce(o(S),{});D===!1&&(G={});const{prevResolvedValues:$={}}=w,le={...$,...G},V=j=>{C=!0,g.has(j)&&(z=!0,g.delete(j)),w.needsAnimating[j]=!0;const J=n.getValue(j);J&&(J.liveStyle=!1)};for(const j in le){const J=G[j],K=$[j];if(_.hasOwnProperty(j))continue;let Z=!1;jf(J)&&jf(K)?Z=!v_(J,K):Z=J!==K,Z?J!=null?V(j):g.add(j):J!==void 0&&g.has(j)?V(j):w.protectedKeys[j]=!0}w.prevProp=L,w.prevResolvedValues=G,w.isActive&&(_={..._,...G}),r&&n.blockInitialAnimation&&(C=!1),C&&(!(N&&M)||z)&&v.push(...k.map(j=>({animation:j,options:{type:S}})))}if(g.size){const y={};g.forEach(S=>{const w=n.getBaseTarget(S),L=n.getValue(S);L&&(L.liveStyle=!0),y[S]=w??null}),v.push({animation:y})}let T=!!v.length;return r&&(h.initial===!1||h.initial===h.animate)&&!n.manuallyAnimateOnMount&&(T=!1),r=!1,T?e(v):Promise.resolve()}function d(f,h){var m;if(t[f].isActive===h)return Promise.resolve();(m=n.variantChildren)===null||m===void 0||m.forEach(g=>{var _;return(_=g.animationState)===null||_===void 0?void 0:_.setActive(f,h)}),t[f].isActive=h;const v=u(f);for(const g in t)t[g].protectedKeys={};return v}return{animateChanges:u,setActive:d,setAnimateFunction:l,getState:()=>t,reset:()=>{t=J0(),r=!0}}}function nw(n,e){return typeof e=="string"?e!==n:Array.isArray(e)?!v_(e,n):!1}function xs(n=!1){return{isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function J0(){return{animate:xs(!0),whileInView:xs(),whileHover:xs(),whileTap:xs(),whileDrag:xs(),whileFocus:xs(),exit:xs()}}class is{constructor(e){this.isMounted=!1,this.node=e}update(){}}class iw extends is{constructor(e){super(e),e.animationState||(e.animationState=tw(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();pc(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)===null||e===void 0||e.call(this)}}let rw=0;class sw extends is{constructor(){super(...arguments),this.id=rw++}update(){if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===r)return;const o=this.node.animationState.setActive("exit",!e);t&&!e&&o.then(()=>t(this.id))}mount(){const{register:e}=this.node.presenceContext||{};e&&(this.unmount=e(this.id))}unmount(){}}const ow={animation:{Feature:iw},exit:{Feature:sw}};function Va(n,e,t,r={passive:!0}){return n.addEventListener(e,t,r),()=>n.removeEventListener(e,t)}function Ja(n){return{point:{x:n.pageX,y:n.pageY}}}const aw=n=>e=>Sp(e)&&n(e,Ja(e));function Ua(n,e,t,r){return Va(n,e,aw(t),r)}const Q0=(n,e)=>Math.abs(n-e);function lw(n,e){const t=Q0(n.x,e.x),r=Q0(n.y,e.y);return Math.sqrt(t**2+r**2)}class oy{constructor(e,t,{transformPagePoint:r,contextWindow:o,dragSnapToOrigin:l=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const v=df(this.lastMoveEventInfo,this.history),g=this.startEvent!==null,_=lw(v.offset,{x:0,y:0})>=3;if(!g&&!_)return;const{point:E}=v,{timestamp:T}=Mn;this.history.push({...E,timestamp:T});const{onStart:y,onMove:S}=this.handlers;g||(y&&y(this.lastMoveEvent,v),this.startEvent=this.lastMoveEvent),S&&S(this.lastMoveEvent,v)},this.handlePointerMove=(v,g)=>{this.lastMoveEvent=v,this.lastMoveEventInfo=cf(g,this.transformPagePoint),Ut.update(this.updatePoint,!0)},this.handlePointerUp=(v,g)=>{this.end();const{onEnd:_,onSessionEnd:E,resumeAnimation:T}=this.handlers;if(this.dragSnapToOrigin&&T&&T(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const y=df(v.type==="pointercancel"?this.lastMoveEventInfo:cf(g,this.transformPagePoint),this.history);this.startEvent&&_&&_(v,y),E&&E(v,y)},!Sp(e))return;this.dragSnapToOrigin=l,this.handlers=t,this.transformPagePoint=r,this.contextWindow=o||window;const u=Ja(e),d=cf(u,this.transformPagePoint),{point:f}=d,{timestamp:h}=Mn;this.history=[{...f,timestamp:h}];const{onSessionStart:m}=t;m&&m(e,df(d,this.history)),this.removeListeners=Za(Ua(this.contextWindow,"pointermove",this.handlePointerMove),Ua(this.contextWindow,"pointerup",this.handlePointerUp),Ua(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),Mr(this.updatePoint)}}function cf(n,e){return e?{point:e(n.point)}:n}function ev(n,e){return{x:n.x-e.x,y:n.y-e.y}}function df({point:n},e){return{point:n,delta:ev(n,ay(e)),offset:ev(n,uw(e)),velocity:cw(e,.1)}}function uw(n){return n[0]}function ay(n){return n[n.length-1]}function cw(n,e){if(n.length<2)return{x:0,y:0};let t=n.length-1,r=null;const o=ay(n);for(;t>=0&&(r=n[t],!(o.timestamp-r.timestamp>xr(e)));)t--;if(!r)return{x:0,y:0};const l=_r(o.timestamp-r.timestamp);if(l===0)return{x:0,y:0};const u={x:(o.x-r.x)/l,y:(o.y-r.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}const ly=1e-4,dw=1-ly,fw=1+ly,uy=.01,hw=0-uy,pw=0+uy;function ci(n){return n.max-n.min}function mw(n,e,t){return Math.abs(n-e)<=t}function tv(n,e,t,r=.5){n.origin=r,n.originPoint=$t(e.min,e.max,n.origin),n.scale=ci(t)/ci(e),n.translate=$t(t.min,t.max,n.origin)-n.originPoint,(n.scale>=dw&&n.scale<=fw||isNaN(n.scale))&&(n.scale=1),(n.translate>=hw&&n.translate<=pw||isNaN(n.translate))&&(n.translate=0)}function Fa(n,e,t,r){tv(n.x,e.x,t.x,r?r.originX:void 0),tv(n.y,e.y,t.y,r?r.originY:void 0)}function nv(n,e,t){n.min=t.min+e.min,n.max=n.min+ci(e)}function gw(n,e,t){nv(n.x,e.x,t.x),nv(n.y,e.y,t.y)}function iv(n,e,t){n.min=e.min-t.min,n.max=n.min+ci(e)}function Oa(n,e,t){iv(n.x,e.x,t.x),iv(n.y,e.y,t.y)}function vw(n,{min:e,max:t},r){return e!==void 0&&n<e?n=r?$t(e,n,r.min):Math.max(n,e):t!==void 0&&n>t&&(n=r?$t(t,n,r.max):Math.min(n,t)),n}function rv(n,e,t){return{min:e!==void 0?n.min+e:void 0,max:t!==void 0?n.max+t-(n.max-n.min):void 0}}function xw(n,{top:e,left:t,bottom:r,right:o}){return{x:rv(n.x,t,o),y:rv(n.y,e,r)}}function sv(n,e){let t=e.min-n.min,r=e.max-n.max;return e.max-e.min<n.max-n.min&&([t,r]=[r,t]),{min:t,max:r}}function _w(n,e){return{x:sv(n.x,e.x),y:sv(n.y,e.y)}}function yw(n,e){let t=.5;const r=ci(n),o=ci(e);return o>r?t=Ao(e.min,e.max-r,n.min):r>o&&(t=Ao(n.min,n.max-o,e.min)),Er(0,1,t)}function Sw(n,e){const t={};return e.min!==void 0&&(t.min=e.min-n.min),e.max!==void 0&&(t.max=e.max-n.min),t}const ih=.35;function Mw(n=ih){return n===!1?n=0:n===!0&&(n=ih),{x:ov(n,"left","right"),y:ov(n,"top","bottom")}}function ov(n,e,t){return{min:av(n,e),max:av(n,t)}}function av(n,e){return typeof n=="number"?n:n[e]||0}const lv=()=>({translate:0,scale:1,origin:0,originPoint:0}),xo=()=>({x:lv(),y:lv()}),uv=()=>({min:0,max:0}),sn=()=>({x:uv(),y:uv()});function yi(n){return[n("x"),n("y")]}function cy({top:n,left:e,right:t,bottom:r}){return{x:{min:e,max:t},y:{min:n,max:r}}}function Ew({x:n,y:e}){return{top:e.min,right:n.max,bottom:e.max,left:n.min}}function Tw(n,e){if(!e)return n;const t=e({x:n.left,y:n.top}),r=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:r.y,right:r.x}}function ff(n){return n===void 0||n===1}function rh({scale:n,scaleX:e,scaleY:t}){return!ff(n)||!ff(e)||!ff(t)}function Es(n){return rh(n)||dy(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY}function dy(n){return cv(n.x)||cv(n.y)}function cv(n){return n&&n!=="0%"}function Qu(n,e,t){const r=n-t,o=e*r;return t+o}function dv(n,e,t,r,o){return o!==void 0&&(n=Qu(n,o,r)),Qu(n,t,r)+e}function sh(n,e=0,t=1,r,o){n.min=dv(n.min,e,t,r,o),n.max=dv(n.max,e,t,r,o)}function fy(n,{x:e,y:t}){sh(n.x,e.translate,e.scale,e.originPoint),sh(n.y,t.translate,t.scale,t.originPoint)}const fv=.999999999999,hv=1.0000000000001;function ww(n,e,t,r=!1){const o=t.length;if(!o)return;e.x=e.y=1;let l,u;for(let d=0;d<o;d++){l=t[d],u=l.projectionDelta;const{visualElement:f}=l.options;f&&f.props.style&&f.props.style.display==="contents"||(r&&l.options.layoutScroll&&l.scroll&&l!==l.root&&yo(n,{x:-l.scroll.offset.x,y:-l.scroll.offset.y}),u&&(e.x*=u.x.scale,e.y*=u.y.scale,fy(n,u)),r&&Es(l.latestValues)&&yo(n,l.latestValues))}e.x<hv&&e.x>fv&&(e.x=1),e.y<hv&&e.y>fv&&(e.y=1)}function _o(n,e){n.min=n.min+e,n.max=n.max+e}function pv(n,e,t,r,o=.5){const l=$t(n.min,n.max,o);sh(n,e,t,l,r)}function yo(n,e){pv(n.x,e.x,e.scaleX,e.scale,e.originX),pv(n.y,e.y,e.scaleY,e.scale,e.originY)}function hy(n,e){return cy(Tw(n.getBoundingClientRect(),e))}function Aw(n,e,t){const r=hy(n,t),{scroll:o}=e;return o&&(_o(r.x,o.offset.x),_o(r.y,o.offset.y)),r}const py=({current:n})=>n?n.ownerDocument.defaultView:null,Rw=new WeakMap;class Cw{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=sn(),this.visualElement=e}start(e,{snapToCursor:t=!1}={}){const{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;const o=m=>{const{dragSnapToOrigin:v}=this.getProps();v?this.pauseAnimation():this.stopAnimation(),t&&this.snapToCursor(Ja(m).point)},l=(m,v)=>{const{drag:g,dragPropagation:_,onDragStart:E}=this.getProps();if(g&&!_&&(this.openDragLock&&this.openDragLock(),this.openDragLock=yE(g),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),yi(y=>{let S=this.getAxisMotionValue(y).get()||0;if(Zi.test(S)){const{projection:w}=this.visualElement;if(w&&w.layout){const L=w.layout.layoutBox[y];L&&(S=ci(L)*(parseFloat(S)/100))}}this.originPoint[y]=S}),E&&Ut.postRender(()=>E(m,v)),$f(this.visualElement,"transform");const{animationState:T}=this.visualElement;T&&T.setActive("whileDrag",!0)},u=(m,v)=>{const{dragPropagation:g,dragDirectionLock:_,onDirectionLock:E,onDrag:T}=this.getProps();if(!g&&!this.openDragLock)return;const{offset:y}=v;if(_&&this.currentDirection===null){this.currentDirection=bw(y),this.currentDirection!==null&&E&&E(this.currentDirection);return}this.updateAxis("x",v.point,y),this.updateAxis("y",v.point,y),this.visualElement.render(),T&&T(m,v)},d=(m,v)=>this.stop(m,v),f=()=>yi(m=>{var v;return this.getAnimationState(m)==="paused"&&((v=this.getAxisMotionValue(m).animation)===null||v===void 0?void 0:v.play())}),{dragSnapToOrigin:h}=this.getProps();this.panSession=new oy(e,{onSessionStart:o,onStart:l,onMove:u,onSessionEnd:d,resumeAnimation:f},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:h,contextWindow:py(this.visualElement)})}stop(e,t){const r=this.isDragging;if(this.cancel(),!r)return;const{velocity:o}=t;this.startAnimation(o);const{onDragEnd:l}=this.getProps();l&&Ut.postRender(()=>l(e,t))}cancel(){this.isDragging=!1;const{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive("whileDrag",!1)}updateAxis(e,t,r){const{drag:o}=this.getProps();if(!r||!fu(e,o,this.currentDirection))return;const l=this.getAxisMotionValue(e);let u=this.originPoint[e]+r[e];this.constraints&&this.constraints[e]&&(u=vw(u,this.constraints[e],this.elastic[e])),l.set(u)}resolveConstraints(){var e;const{dragConstraints:t,dragElastic:r}=this.getProps(),o=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(e=this.visualElement.projection)===null||e===void 0?void 0:e.layout,l=this.constraints;t&&go(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&o?this.constraints=xw(o.layoutBox,t):this.constraints=!1,this.elastic=Mw(r),l!==this.constraints&&o&&this.constraints&&!this.hasMutatedConstraints&&yi(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=Sw(o.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!go(e))return!1;const r=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;const l=Aw(r,o.root,this.visualElement.getTransformPagePoint());let u=_w(o.layout.layoutBox,l);if(t){const d=t(Ew(u));this.hasMutatedConstraints=!!d,d&&(u=cy(d))}return u}startAnimation(e){const{drag:t,dragMomentum:r,dragElastic:o,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:d}=this.getProps(),f=this.constraints||{},h=yi(m=>{if(!fu(m,t,this.currentDirection))return;let v=f&&f[m]||{};u&&(v={min:0,max:0});const g=o?200:1e6,_=o?40:1e7,E={type:"inertia",velocity:r?e[m]:0,bounceStiffness:g,bounceDamping:_,timeConstant:750,restDelta:1,restSpeed:10,...l,...v};return this.startAxisValueAnimation(m,E)});return Promise.all(h).then(d)}startAxisValueAnimation(e,t){const r=this.getAxisMotionValue(e);return $f(this.visualElement,e),r.start(Dp(e,r,0,t,this.visualElement,!1))}stopAnimation(){yi(e=>this.getAxisMotionValue(e).stop())}pauseAnimation(){yi(e=>{var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.pause()})}getAnimationState(e){var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.state}getAxisMotionValue(e){const t=`_drag${e.toUpperCase()}`,r=this.visualElement.getProps(),o=r[t];return o||this.visualElement.getValue(e,(r.initial?r.initial[e]:void 0)||0)}snapToCursor(e){yi(t=>{const{drag:r}=this.getProps();if(!fu(t,r,this.currentDirection))return;const{projection:o}=this.visualElement,l=this.getAxisMotionValue(t);if(o&&o.layout){const{min:u,max:d}=o.layout.layoutBox[t];l.set(e[t]-$t(u,d,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:t}=this.getProps(),{projection:r}=this.visualElement;if(!go(t)||!r||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};yi(u=>{const d=this.getAxisMotionValue(u);if(d&&this.constraints!==!1){const f=d.get();o[u]=yw({min:f,max:f},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.resolveConstraints(),yi(u=>{if(!fu(u,e,null))return;const d=this.getAxisMotionValue(u),{min:f,max:h}=this.constraints[u];d.set($t(f,h,o[u]))})}addListeners(){if(!this.visualElement.current)return;Rw.set(this.visualElement,this);const e=this.visualElement.current,t=Ua(e,"pointerdown",f=>{const{drag:h,dragListener:m=!0}=this.getProps();h&&m&&this.start(f)}),r=()=>{const{dragConstraints:f}=this.getProps();go(f)&&f.current&&(this.constraints=this.resolveRefConstraints())},{projection:o}=this.visualElement,l=o.addEventListener("measure",r);o&&!o.layout&&(o.root&&o.root.updateScroll(),o.updateLayout()),Ut.read(r);const u=Va(window,"resize",()=>this.scalePositionWithinConstraints()),d=o.addEventListener("didUpdate",(({delta:f,hasLayoutChanged:h})=>{this.isDragging&&h&&(yi(m=>{const v=this.getAxisMotionValue(m);v&&(this.originPoint[m]+=f[m].translate,v.set(v.get()+f[m].translate))}),this.visualElement.render())}));return()=>{u(),t(),l(),d&&d()}}getProps(){const e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:r=!1,dragPropagation:o=!1,dragConstraints:l=!1,dragElastic:u=ih,dragMomentum:d=!0}=e;return{...e,drag:t,dragDirectionLock:r,dragPropagation:o,dragConstraints:l,dragElastic:u,dragMomentum:d}}}function fu(n,e,t){return(e===!0||e===n)&&(t===null||t===n)}function bw(n,e=10){let t=null;return Math.abs(n.y)>e?t="y":Math.abs(n.x)>e&&(t="x"),t}class Pw extends is{constructor(e){super(e),this.removeGroupControls=ui,this.removeListeners=ui,this.controls=new Cw(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||ui}unmount(){this.removeGroupControls(),this.removeListeners()}}const mv=n=>(e,t)=>{n&&Ut.postRender(()=>n(e,t))};class Lw extends is{constructor(){super(...arguments),this.removePointerDownListener=ui}onPointerDown(e){this.session=new oy(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:py(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:t,onPan:r,onPanEnd:o}=this.node.getProps();return{onSessionStart:mv(e),onStart:mv(t),onMove:r,onEnd:(l,u)=>{delete this.session,o&&Ut.postRender(()=>o(l,u))}}}mount(){this.removePointerDownListener=Ua(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}const zu={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function gv(n,e){return e.max===e.min?0:n/(e.max-e.min)*100}const Ma={correct:(n,e)=>{if(!e.target)return n;if(typeof n=="string")if(st.test(n))n=parseFloat(n);else return n;const t=gv(n,e.target.x),r=gv(n,e.target.y);return`${t}% ${r}%`}},Dw={correct:(n,{treeScale:e,projectionDelta:t})=>{const r=n,o=es.parse(n);if(o.length>5)return r;const l=es.createTransformer(n),u=typeof o[0]!="number"?1:0,d=t.x.scale*e.x,f=t.y.scale*e.y;o[0+u]/=d,o[1+u]/=f;const h=$t(d,f,.5);return typeof o[2+u]=="number"&&(o[2+u]/=h),typeof o[3+u]=="number"&&(o[3+u]/=h),l(o)}};class Nw extends Te.Component{componentDidMount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r,layoutId:o}=this.props,{projection:l}=e;Q1(Iw),l&&(t.group&&t.group.add(l),r&&r.register&&o&&r.register(l),l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,onExitComplete:()=>this.safeToRemove()})),zu.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:t,visualElement:r,drag:o,isPresent:l}=this.props,u=r.projection;return u&&(u.isPresent=l,o||e.layoutDependency!==t||t===void 0?u.willUpdate():this.safeToRemove(),e.isPresent!==l&&(l?u.promote():u.relegate()||Ut.postRender(()=>{const d=u.getStack();(!d||!d.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),lp.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r}=this.props,{projection:o}=e;o&&(o.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(o),r&&r.deregister&&r.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function my(n){const[e,t]=Kx(),r=Te.useContext(np);return F.jsx(Nw,{...n,layoutGroup:r,switchLayoutGroup:Te.useContext(r_),isPresent:e,safeToRemove:t})}const Iw={borderRadius:{...Ma,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:Ma,borderTopRightRadius:Ma,borderBottomLeftRadius:Ma,borderBottomRightRadius:Ma,boxShadow:Dw};function Uw(n,e,t){const r=En(n)?n:Co(n);return r.start(Dp("",r,e,t)),r.animation}function Fw(n){return n instanceof SVGElement&&n.tagName!=="svg"}const Ow=(n,e)=>n.depth-e.depth;class kw{constructor(){this.children=[],this.isDirty=!1}add(e){Mp(this.children,e),this.isDirty=!0}remove(e){Ep(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(Ow),this.isDirty=!1,this.children.forEach(e)}}function Bw(n,e){const t=Ji.now(),r=({timestamp:o})=>{const l=o-t;l>=e&&(Mr(r),n(l-e))};return Ut.read(r,!0),()=>Mr(r)}const gy=["TopLeft","TopRight","BottomLeft","BottomRight"],zw=gy.length,vv=n=>typeof n=="string"?parseFloat(n):n,xv=n=>typeof n=="number"||st.test(n);function Vw(n,e,t,r,o,l){o?(n.opacity=$t(0,t.opacity!==void 0?t.opacity:1,Hw(r)),n.opacityExit=$t(e.opacity!==void 0?e.opacity:1,0,Gw(r))):l&&(n.opacity=$t(e.opacity!==void 0?e.opacity:1,t.opacity!==void 0?t.opacity:1,r));for(let u=0;u<zw;u++){const d=`border${gy[u]}Radius`;let f=_v(e,d),h=_v(t,d);if(f===void 0&&h===void 0)continue;f||(f=0),h||(h=0),f===0||h===0||xv(f)===xv(h)?(n[d]=Math.max($t(vv(f),vv(h),r),0),(Zi.test(h)||Zi.test(f))&&(n[d]+="%")):n[d]=h}(e.rotate||t.rotate)&&(n.rotate=$t(e.rotate||0,t.rotate||0,r))}function _v(n,e){return n[e]!==void 0?n[e]:n.borderRadius}const Hw=vy(0,.5,I_),Gw=vy(.5,.95,ui);function vy(n,e,t){return r=>r<n?0:r>e?1:t(Ao(n,e,r))}function yv(n,e){n.min=e.min,n.max=e.max}function vi(n,e){yv(n.x,e.x),yv(n.y,e.y)}function Sv(n,e){n.translate=e.translate,n.scale=e.scale,n.originPoint=e.originPoint,n.origin=e.origin}function Mv(n,e,t,r,o){return n-=e,n=Qu(n,1/t,r),o!==void 0&&(n=Qu(n,1/o,r)),n}function Ww(n,e=0,t=1,r=.5,o,l=n,u=n){if(Zi.test(e)&&(e=parseFloat(e),e=$t(u.min,u.max,e/100)-u.min),typeof e!="number")return;let d=$t(l.min,l.max,r);n===l&&(d-=e),n.min=Mv(n.min,e,t,d,o),n.max=Mv(n.max,e,t,d,o)}function Ev(n,e,[t,r,o],l,u){Ww(n,e[t],e[r],e[o],e.scale,l,u)}const Xw=["x","scaleX","originX"],jw=["y","scaleY","originY"];function Tv(n,e,t,r){Ev(n.x,e,Xw,t?t.x:void 0,r?r.x:void 0),Ev(n.y,e,jw,t?t.y:void 0,r?r.y:void 0)}function wv(n){return n.translate===0&&n.scale===1}function xy(n){return wv(n.x)&&wv(n.y)}function Av(n,e){return n.min===e.min&&n.max===e.max}function Yw(n,e){return Av(n.x,e.x)&&Av(n.y,e.y)}function Rv(n,e){return Math.round(n.min)===Math.round(e.min)&&Math.round(n.max)===Math.round(e.max)}function _y(n,e){return Rv(n.x,e.x)&&Rv(n.y,e.y)}function Cv(n){return ci(n.x)/ci(n.y)}function bv(n,e){return n.translate===e.translate&&n.scale===e.scale&&n.originPoint===e.originPoint}class qw{constructor(){this.members=[]}add(e){Mp(this.members,e),e.scheduleRender()}remove(e){if(Ep(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const t=this.members[this.members.length-1];t&&this.promote(t)}}relegate(e){const t=this.members.findIndex(o=>e===o);if(t===0)return!1;let r;for(let o=t;o>=0;o--){const l=this.members[o];if(l.isPresent!==!1){r=l;break}}return r?(this.promote(r),!0):!1}promote(e,t){const r=this.lead;if(e!==r&&(this.prevLead=r,this.lead=e,e.show(),r)){r.instance&&r.scheduleRender(),e.scheduleRender(),e.resumeFrom=r,t&&(e.resumeFrom.preserveOpacity=!0),r.snapshot&&(e.snapshot=r.snapshot,e.snapshot.latestValues=r.animationValues||r.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);const{crossfade:o}=e.options;o===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(e=>{const{options:t,resumingFrom:r}=e;t.onExitComplete&&t.onExitComplete(),r&&r.options.onExitComplete&&r.options.onExitComplete()})}scheduleRender(){this.members.forEach(e=>{e.instance&&e.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function $w(n,e,t){let r="";const o=n.x.translate/e.x,l=n.y.translate/e.y,u=(t==null?void 0:t.z)||0;if((o||l||u)&&(r=`translate3d(${o}px, ${l}px, ${u}px) `),(e.x!==1||e.y!==1)&&(r+=`scale(${1/e.x}, ${1/e.y}) `),t){const{transformPerspective:h,rotate:m,rotateX:v,rotateY:g,skewX:_,skewY:E}=t;h&&(r=`perspective(${h}px) ${r}`),m&&(r+=`rotate(${m}deg) `),v&&(r+=`rotateX(${v}deg) `),g&&(r+=`rotateY(${g}deg) `),_&&(r+=`skewX(${_}deg) `),E&&(r+=`skewY(${E}deg) `)}const d=n.x.scale*e.x,f=n.y.scale*e.y;return(d!==1||f!==1)&&(r+=`scale(${d}, ${f})`),r||"none"}const Ts={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0},Pa=typeof window<"u"&&window.MotionDebug!==void 0,hf=["","X","Y","Z"],Kw={visibility:"hidden"},Pv=1e3;let Zw=0;function pf(n,e,t,r){const{latestValues:o}=e;o[n]&&(t[n]=o[n],e.setStaticValue(n,0),r&&(r[n]=0))}function yy(n){if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;const{visualElement:e}=n.options;if(!e)return;const t=R_(e);if(window.MotionHasOptimisedAnimation(t,"transform")){const{layout:o,layoutId:l}=n.options;window.MotionCancelOptimisedAnimation(t,"transform",Ut,!(o||l))}const{parent:r}=n;r&&!r.hasCheckedOptimisedAppear&&yy(r)}function Sy({attachResizeListener:n,defaultParent:e,measureScroll:t,checkIsScrollRoot:r,resetTransform:o}){return class{constructor(u={},d=e==null?void 0:e()){this.id=Zw++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,Pa&&(Ts.totalNodes=Ts.resolvedTargetDeltas=Ts.recalculatedProjection=0),this.nodes.forEach(eA),this.nodes.forEach(sA),this.nodes.forEach(oA),this.nodes.forEach(tA),Pa&&window.MotionDebug.record(Ts)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=d?d.root||d:this,this.path=d?[...d.path,d]:[],this.parent=d,this.depth=d?d.depth+1:0;for(let f=0;f<this.path.length;f++)this.path[f].shouldResetTransform=!0;this.root===this&&(this.nodes=new kw)}addEventListener(u,d){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new Tp),this.eventHandlers.get(u).add(d)}notifyListeners(u,...d){const f=this.eventHandlers.get(u);f&&f.notify(...d)}hasListeners(u){return this.eventHandlers.has(u)}mount(u,d=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=Fw(u),this.instance=u;const{layoutId:f,layout:h,visualElement:m}=this.options;if(m&&!m.current&&m.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),d&&(h||f)&&(this.isLayoutDirty=!0),n){let v;const g=()=>this.root.updateBlockedByResize=!1;n(u,()=>{this.root.updateBlockedByResize=!0,v&&v(),v=Bw(g,250),zu.hasAnimatedSinceResize&&(zu.hasAnimatedSinceResize=!1,this.nodes.forEach(Dv))})}f&&this.root.registerSharedNode(f,this),this.options.animate!==!1&&m&&(f||h)&&this.addEventListener("didUpdate",({delta:v,hasLayoutChanged:g,hasRelativeTargetChanged:_,layout:E})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const T=this.options.transition||m.getDefaultTransition()||dA,{onLayoutAnimationStart:y,onLayoutAnimationComplete:S}=m.getProps(),w=!this.targetLayout||!_y(this.targetLayout,E)||_,L=!g&&_;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||L||g&&(w||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(v,L);const b={...xp(T,"layout"),onPlay:y,onComplete:S};(m.shouldReduceMotion||this.options.layoutRoot)&&(b.delay=0,b.type=!1),this.startAnimation(b)}else g||Dv(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=E})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,Mr(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(aA),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&yy(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const v=this.path[m];v.shouldResetTransform=!0,v.updateScroll("snapshot"),v.options.layoutRoot&&v.willUpdate(!1)}const{layoutId:d,layout:f}=this.options;if(d===void 0&&!f)return;const h=this.getTransformTemplate();this.prevTransformTemplateValue=h?h(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(Lv);return}this.isUpdating||this.nodes.forEach(iA),this.isUpdating=!1,this.nodes.forEach(rA),this.nodes.forEach(Jw),this.nodes.forEach(Qw),this.clearAllSnapshots();const d=Ji.now();Mn.delta=Er(0,1e3/60,d-Mn.timestamp),Mn.timestamp=d,Mn.isProcessing=!0,rf.update.process(Mn),rf.preRender.process(Mn),rf.render.process(Mn),Mn.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,lp.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(nA),this.sharedNodes.forEach(lA)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Ut.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Ut.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let f=0;f<this.path.length;f++)this.path[f].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutCorrected=sn(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:d}=this.options;d&&d.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let d=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(d=!1),d){const f=r(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:f,offset:t(this.instance),wasRoot:this.scroll?this.scroll.isRoot:f}}}resetTransform(){if(!o)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,d=this.projectionDelta&&!xy(this.projectionDelta),f=this.getTransformTemplate(),h=f?f(this.latestValues,""):void 0,m=h!==this.prevTransformTemplateValue;u&&(d||Es(this.latestValues)||m)&&(o(this.instance,h),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const d=this.measurePageBox();let f=this.removeElementScroll(d);return u&&(f=this.removeTransform(f)),fA(f),{animationId:this.root.animationId,measuredBox:d,layoutBox:f,latestValues:{},source:this.id}}measurePageBox(){var u;const{visualElement:d}=this.options;if(!d)return sn();const f=d.measureViewportBox();if(!(((u=this.scroll)===null||u===void 0?void 0:u.wasRoot)||this.path.some(hA))){const{scroll:m}=this.root;m&&(_o(f.x,m.offset.x),_o(f.y,m.offset.y))}return f}removeElementScroll(u){var d;const f=sn();if(vi(f,u),!((d=this.scroll)===null||d===void 0)&&d.wasRoot)return f;for(let h=0;h<this.path.length;h++){const m=this.path[h],{scroll:v,options:g}=m;m!==this.root&&v&&g.layoutScroll&&(v.wasRoot&&vi(f,u),_o(f.x,v.offset.x),_o(f.y,v.offset.y))}return f}applyTransform(u,d=!1){const f=sn();vi(f,u);for(let h=0;h<this.path.length;h++){const m=this.path[h];!d&&m.options.layoutScroll&&m.scroll&&m!==m.root&&yo(f,{x:-m.scroll.offset.x,y:-m.scroll.offset.y}),Es(m.latestValues)&&yo(f,m.latestValues)}return Es(this.latestValues)&&yo(f,this.latestValues),f}removeTransform(u){const d=sn();vi(d,u);for(let f=0;f<this.path.length;f++){const h=this.path[f];if(!h.instance||!Es(h.latestValues))continue;rh(h.latestValues)&&h.updateSnapshot();const m=sn(),v=h.measurePageBox();vi(m,v),Tv(d,h.latestValues,h.snapshot?h.snapshot.layoutBox:void 0,m)}return Es(this.latestValues)&&Tv(d,this.latestValues),d}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Mn.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var d;const f=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=f.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=f.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=f.isSharedProjectionDirty);const h=!!this.resumingFrom||this!==f;if(!(u||h&&this.isSharedProjectionDirty||this.isProjectionDirty||!((d=this.parent)===null||d===void 0)&&d.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:v,layoutId:g}=this.options;if(!(!this.layout||!(v||g))){if(this.resolvedRelativeTargetAt=Mn.timestamp,!this.targetDelta&&!this.relativeTarget){const _=this.getClosestProjectingParent();_&&_.layout&&this.animationProgress!==1?(this.relativeParent=_,this.forceRelativeParentToResolveTarget(),this.relativeTarget=sn(),this.relativeTargetOrigin=sn(),Oa(this.relativeTargetOrigin,this.layout.layoutBox,_.layout.layoutBox),vi(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)){if(this.target||(this.target=sn(),this.targetWithTransforms=sn()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),gw(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):vi(this.target,this.layout.layoutBox),fy(this.target,this.targetDelta)):vi(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;const _=this.getClosestProjectingParent();_&&!!_.resumingFrom==!!this.resumingFrom&&!_.options.layoutScroll&&_.target&&this.animationProgress!==1?(this.relativeParent=_,this.forceRelativeParentToResolveTarget(),this.relativeTarget=sn(),this.relativeTargetOrigin=sn(),Oa(this.relativeTargetOrigin,this.target,_.target),vi(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}Pa&&Ts.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||rh(this.parent.latestValues)||dy(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var u;const d=this.getLead(),f=!!this.resumingFrom||this!==d;let h=!0;if((this.isProjectionDirty||!((u=this.parent)===null||u===void 0)&&u.isProjectionDirty)&&(h=!1),f&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(h=!1),this.resolvedRelativeTargetAt===Mn.timestamp&&(h=!1),h)return;const{layout:m,layoutId:v}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(m||v))return;vi(this.layoutCorrected,this.layout.layoutBox);const g=this.treeScale.x,_=this.treeScale.y;ww(this.layoutCorrected,this.treeScale,this.path,f),d.layout&&!d.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(d.target=d.layout.layoutBox,d.targetWithTransforms=sn());const{target:E}=d;if(!E){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Sv(this.prevProjectionDelta.x,this.projectionDelta.x),Sv(this.prevProjectionDelta.y,this.projectionDelta.y)),Fa(this.projectionDelta,this.layoutCorrected,E,this.latestValues),(this.treeScale.x!==g||this.treeScale.y!==_||!bv(this.projectionDelta.x,this.prevProjectionDelta.x)||!bv(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",E)),Pa&&Ts.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var d;if((d=this.options.visualElement)===null||d===void 0||d.scheduleRender(),u){const f=this.getStack();f&&f.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=xo(),this.projectionDelta=xo(),this.projectionDeltaWithTransform=xo()}setAnimationOrigin(u,d=!1){const f=this.snapshot,h=f?f.latestValues:{},m={...this.latestValues},v=xo();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!d;const g=sn(),_=f?f.source:void 0,E=this.layout?this.layout.source:void 0,T=_!==E,y=this.getStack(),S=!y||y.members.length<=1,w=!!(T&&!S&&this.options.crossfade===!0&&!this.path.some(cA));this.animationProgress=0;let L;this.mixTargetDelta=b=>{const D=b/1e3;Nv(v.x,u.x,D),Nv(v.y,u.y,D),this.setTargetDelta(v),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Oa(g,this.layout.layoutBox,this.relativeParent.layout.layoutBox),uA(this.relativeTarget,this.relativeTargetOrigin,g,D),L&&Yw(this.relativeTarget,L)&&(this.isProjectionDirty=!1),L||(L=sn()),vi(L,this.relativeTarget)),T&&(this.animationValues=m,Vw(m,h,this.latestValues,D,w,S)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=D},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(Mr(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Ut.update(()=>{zu.hasAnimatedSinceResize=!0,this.currentAnimation=Uw(0,Pv,{...u,onUpdate:d=>{this.mixTargetDelta(d),u.onUpdate&&u.onUpdate(d)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(Pv),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:d,target:f,layout:h,latestValues:m}=u;if(!(!d||!f||!h)){if(this!==u&&this.layout&&h&&My(this.options.animationType,this.layout.layoutBox,h.layoutBox)){f=this.target||sn();const v=ci(this.layout.layoutBox.x);f.x.min=u.target.x.min,f.x.max=f.x.min+v;const g=ci(this.layout.layoutBox.y);f.y.min=u.target.y.min,f.y.max=f.y.min+g}vi(d,f),yo(d,m),Fa(this.projectionDeltaWithTransform,this.layoutCorrected,d,m)}}registerSharedNode(u,d){this.sharedNodes.has(u)||this.sharedNodes.set(u,new qw),this.sharedNodes.get(u).add(d);const h=d.options.initialPromotionConfig;d.promote({transition:h?h.transition:void 0,preserveFollowOpacity:h&&h.shouldPreserveFollowOpacity?h.shouldPreserveFollowOpacity(d):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var u;const{layoutId:d}=this.options;return d?((u=this.getStack())===null||u===void 0?void 0:u.lead)||this:this}getPrevLead(){var u;const{layoutId:d}=this.options;return d?(u=this.getStack())===null||u===void 0?void 0:u.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:d,preserveFollowOpacity:f}={}){const h=this.getStack();h&&h.promote(this,f),u&&(this.projectionDelta=void 0,this.needsReset=!0),d&&this.setOptions({transition:d})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let d=!1;const{latestValues:f}=u;if((f.z||f.rotate||f.rotateX||f.rotateY||f.rotateZ||f.skewX||f.skewY)&&(d=!0),!d)return;const h={};f.z&&pf("z",u,h,this.animationValues);for(let m=0;m<hf.length;m++)pf(`rotate${hf[m]}`,u,h,this.animationValues),pf(`skew${hf[m]}`,u,h,this.animationValues);u.render();for(const m in h)u.setStaticValue(m,h[m]),this.animationValues&&(this.animationValues[m]=h[m]);u.scheduleRender()}getProjectionStyles(u){var d,f;if(!this.instance||this.isSVG)return;if(!this.isVisible)return Kw;const h={visibility:""},m=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,h.opacity="",h.pointerEvents=ku(u==null?void 0:u.pointerEvents)||"",h.transform=m?m(this.latestValues,""):"none",h;const v=this.getLead();if(!this.projectionDelta||!this.layout||!v.target){const T={};return this.options.layoutId&&(T.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,T.pointerEvents=ku(u==null?void 0:u.pointerEvents)||""),this.hasProjected&&!Es(this.latestValues)&&(T.transform=m?m({},""):"none",this.hasProjected=!1),T}const g=v.animationValues||v.latestValues;this.applyTransformsToTarget(),h.transform=$w(this.projectionDeltaWithTransform,this.treeScale,g),m&&(h.transform=m(g,h.transform));const{x:_,y:E}=this.projectionDelta;h.transformOrigin=`${_.origin*100}% ${E.origin*100}% 0`,v.animationValues?h.opacity=v===this?(f=(d=g.opacity)!==null&&d!==void 0?d:this.latestValues.opacity)!==null&&f!==void 0?f:1:this.preserveOpacity?this.latestValues.opacity:g.opacityExit:h.opacity=v===this?g.opacity!==void 0?g.opacity:"":g.opacityExit!==void 0?g.opacityExit:0;for(const T in qu){if(g[T]===void 0)continue;const{correct:y,applyTo:S}=qu[T],w=h.transform==="none"?g[T]:y(g[T],v);if(S){const L=S.length;for(let b=0;b<L;b++)h[S[b]]=w}else h[T]=w}return this.options.layoutId&&(h.pointerEvents=v===this?ku(u==null?void 0:u.pointerEvents)||"":"none"),h}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var d;return(d=u.currentAnimation)===null||d===void 0?void 0:d.stop()}),this.root.nodes.forEach(Lv),this.root.sharedNodes.clear()}}}function Jw(n){n.updateLayout()}function Qw(n){var e;const t=((e=n.resumeFrom)===null||e===void 0?void 0:e.snapshot)||n.snapshot;if(n.isLead()&&n.layout&&t&&n.hasListeners("didUpdate")){const{layoutBox:r,measuredBox:o}=n.layout,{animationType:l}=n.options,u=t.source!==n.layout.source;l==="size"?yi(v=>{const g=u?t.measuredBox[v]:t.layoutBox[v],_=ci(g);g.min=r[v].min,g.max=g.min+_}):My(l,t.layoutBox,r)&&yi(v=>{const g=u?t.measuredBox[v]:t.layoutBox[v],_=ci(r[v]);g.max=g.min+_,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[v].max=n.relativeTarget[v].min+_)});const d=xo();Fa(d,r,t.layoutBox);const f=xo();u?Fa(f,n.applyTransform(o,!0),t.measuredBox):Fa(f,r,t.layoutBox);const h=!xy(d);let m=!1;if(!n.resumeFrom){const v=n.getClosestProjectingParent();if(v&&!v.resumeFrom){const{snapshot:g,layout:_}=v;if(g&&_){const E=sn();Oa(E,t.layoutBox,g.layoutBox);const T=sn();Oa(T,r,_.layoutBox),_y(E,T)||(m=!0),v.options.layoutRoot&&(n.relativeTarget=T,n.relativeTargetOrigin=E,n.relativeParent=v)}}}n.notifyListeners("didUpdate",{layout:r,snapshot:t,delta:f,layoutDelta:d,hasLayoutChanged:h,hasRelativeTargetChanged:m})}else if(n.isLead()){const{onExitComplete:r}=n.options;r&&r()}n.options.transition=void 0}function eA(n){Pa&&Ts.totalNodes++,n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))}function tA(n){n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1}function nA(n){n.clearSnapshot()}function Lv(n){n.clearMeasurements()}function iA(n){n.isLayoutDirty=!1}function rA(n){const{visualElement:e}=n.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),n.resetTransform()}function Dv(n){n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0}function sA(n){n.resolveTargetDelta()}function oA(n){n.calcProjection()}function aA(n){n.resetSkewAndRotation()}function lA(n){n.removeLeadSnapshot()}function Nv(n,e,t){n.translate=$t(e.translate,0,t),n.scale=$t(e.scale,1,t),n.origin=e.origin,n.originPoint=e.originPoint}function Iv(n,e,t,r){n.min=$t(e.min,t.min,r),n.max=$t(e.max,t.max,r)}function uA(n,e,t,r){Iv(n.x,e.x,t.x,r),Iv(n.y,e.y,t.y,r)}function cA(n){return n.animationValues&&n.animationValues.opacityExit!==void 0}const dA={duration:.45,ease:[.4,0,.1,1]},Uv=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),Fv=Uv("applewebkit/")&&!Uv("chrome/")?Math.round:ui;function Ov(n){n.min=Fv(n.min),n.max=Fv(n.max)}function fA(n){Ov(n.x),Ov(n.y)}function My(n,e,t){return n==="position"||n==="preserve-aspect"&&!mw(Cv(e),Cv(t),.2)}function hA(n){var e;return n!==n.root&&((e=n.scroll)===null||e===void 0?void 0:e.wasRoot)}const pA=Sy({attachResizeListener:(n,e)=>Va(n,"resize",e),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),mf={current:void 0},Ey=Sy({measureScroll:n=>({x:n.scrollLeft,y:n.scrollTop}),defaultParent:()=>{if(!mf.current){const n=new pA({});n.mount(window),n.setOptions({layoutScroll:!0}),mf.current=n}return mf.current},resetTransform:(n,e)=>{n.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"}),mA={pan:{Feature:Lw},drag:{Feature:Pw,ProjectionNode:Ey,MeasureLayout:my}};function kv(n,e,t){const{props:r}=n;n.animationState&&r.whileHover&&n.animationState.setActive("whileHover",t==="Start");const o="onHover"+t,l=r[o];l&&Ut.postRender(()=>l(e,Ja(e)))}class gA extends is{mount(){const{current:e}=this.node;e&&(this.unmount=mE(e,t=>(kv(this.node,t,"Start"),r=>kv(this.node,r,"End"))))}unmount(){}}class vA extends is{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Za(Va(this.node.current,"focus",()=>this.onFocus()),Va(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Bv(n,e,t){const{props:r}=n;n.animationState&&r.whileTap&&n.animationState.setActive("whileTap",t==="Start");const o="onTap"+(t==="End"?"":t),l=r[o];l&&Ut.postRender(()=>l(e,Ja(e)))}class xA extends is{mount(){const{current:e}=this.node;e&&(this.unmount=_E(e,t=>(Bv(this.node,t,"Start"),(r,{success:o})=>Bv(this.node,r,o?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}const oh=new WeakMap,gf=new WeakMap,_A=n=>{const e=oh.get(n.target);e&&e(n)},yA=n=>{n.forEach(_A)};function SA({root:n,...e}){const t=n||document;gf.has(t)||gf.set(t,{});const r=gf.get(t),o=JSON.stringify(e);return r[o]||(r[o]=new IntersectionObserver(yA,{root:n,...e})),r[o]}function MA(n,e,t){const r=SA(e);return oh.set(n,t),r.observe(n),()=>{oh.delete(n),r.unobserve(n)}}const EA={some:0,all:1};class TA extends is{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:e={}}=this.node.getProps(),{root:t,margin:r,amount:o="some",once:l}=e,u={root:t?t.current:void 0,rootMargin:r,threshold:typeof o=="number"?o:EA[o]},d=f=>{const{isIntersecting:h}=f;if(this.isInView===h||(this.isInView=h,l&&!h&&this.hasEnteredView))return;h&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",h);const{onViewportEnter:m,onViewportLeave:v}=this.node.getProps(),g=h?m:v;g&&g(f)};return MA(this.node.current,u,d)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:t}=this.node;["amount","margin","root"].some(wA(e,t))&&this.startObserver()}unmount(){}}function wA({viewport:n={}},{viewport:e={}}={}){return t=>n[t]!==e[t]}const AA={inView:{Feature:TA},tap:{Feature:xA},focus:{Feature:vA},hover:{Feature:gA}},RA={layout:{ProjectionNode:Ey,MeasureLayout:my}},ah={current:null},Ty={current:!1};function CA(){if(Ty.current=!0,!!ip)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),e=()=>ah.current=n.matches;n.addListener(e),e()}else ah.current=!1}const bA=[...q_,On,es],PA=n=>bA.find(Y_(n)),zv=new WeakMap;function LA(n,e,t){for(const r in e){const o=e[r],l=t[r];if(En(o))n.addValue(r,o);else if(En(l))n.addValue(r,Co(o,{owner:n}));else if(l!==o)if(n.hasValue(r)){const u=n.getValue(r);u.liveStyle===!0?u.jump(o):u.hasAnimated||u.set(o)}else{const u=n.getStaticValue(r);n.addValue(r,Co(u!==void 0?u:o,{owner:n}))}}for(const r in t)e[r]===void 0&&n.removeValue(r);return e}const Vv=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class DA{scrapeMotionValuesFromProps(e,t,r){return{}}constructor({parent:e,props:t,presenceContext:r,reducedMotionConfig:o,blockInitialAnimation:l,visualState:u},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=Pp,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const _=Ji.now();this.renderScheduledAt<_&&(this.renderScheduledAt=_,Ut.render(this.render,!1,!0))};const{latestValues:f,renderState:h,onUpdate:m}=u;this.onUpdate=m,this.latestValues=f,this.baseTarget={...f},this.initialValues=t.initial?{...f}:{},this.renderState=h,this.parent=e,this.props=t,this.presenceContext=r,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.options=d,this.blockInitialAnimation=!!l,this.isControllingVariants=mc(t),this.isVariantNode=n_(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:v,...g}=this.scrapeMotionValuesFromProps(t,{},this);for(const _ in g){const E=g[_];f[_]!==void 0&&En(E)&&E.set(f[_],!1)}}mount(e){this.current=e,zv.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((t,r)=>this.bindToMotionValue(r,t)),Ty.current||CA(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:ah.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){zv.delete(this.current),this.projection&&this.projection.unmount(),Mr(this.notifyUpdate),Mr(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const e in this.events)this.events[e].clear();for(const e in this.features){const t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}bindToMotionValue(e,t){this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)();const r=bs.has(e),o=t.on("change",d=>{this.latestValues[e]=d,this.props.onUpdate&&Ut.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0)}),l=t.on("renderRequest",this.scheduleRender);let u;window.MotionCheckAppearSync&&(u=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{o(),l(),u&&u(),t.owner&&t.stop()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Ro){const t=Ro[e];if(!t)continue;const{isEnabled:r,Feature:o}=t;if(!this.features[e]&&o&&r(this.props)&&(this.features[e]=new o(this)),this.features[e]){const l=this.features[e];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):sn()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let r=0;r<Vv.length;r++){const o=Vv[r];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const l="on"+o,u=e[l];u&&(this.propEventSubscriptions[o]=this.on(o,u))}this.prevMotionValues=LA(this,this.scrapeMotionValuesFromProps(e,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){const r=this.values.get(e);t!==r&&(r&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);const t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let r=this.values.get(e);return r===void 0&&t!==void 0&&(r=Co(t===null?void 0:t,{owner:this}),this.addValue(e,r)),r}readValue(e,t){var r;let o=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:(r=this.getBaseTargetFromProps(this.props,e))!==null&&r!==void 0?r:this.readValueFromInstance(this.current,e,this.options);return o!=null&&(typeof o=="string"&&(X_(o)||F_(o))?o=parseFloat(o):!PA(o)&&es.test(t)&&(o=H_(e,t)),this.setBaseTarget(e,En(o)?o.get():o)),En(o)?o.get():o}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){var t;const{initial:r}=this.props;let o;if(typeof r=="string"||typeof r=="object"){const u=cp(this.props,r,(t=this.presenceContext)===null||t===void 0?void 0:t.custom);u&&(o=u[e])}if(r&&o!==void 0)return o;const l=this.getBaseTargetFromProps(this.props,e);return l!==void 0&&!En(l)?l:this.initialValues[e]!==void 0&&o===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new Tp),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}}class wy extends DA{constructor(){super(...arguments),this.KeyframeResolver=$_}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){return e.style?e.style[t]:void 0}removeValueFromRenderState(e,{vars:t,style:r}){delete t[e],delete r[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;En(e)&&(this.childSubscription=e.on("change",t=>{this.current&&(this.current.textContent=`${t}`)}))}}function NA(n){return window.getComputedStyle(n)}class IA extends wy{constructor(){super(...arguments),this.type="html",this.renderInstance=d_}readValueFromInstance(e,t){if(bs.has(t)){const r=bp(t);return r&&r.default||0}else{const r=NA(e),o=(l_(t)?r.getPropertyValue(t):r[t])||0;return typeof o=="string"?o.trim():o}}measureInstanceViewportBox(e,{transformPagePoint:t}){return hy(e,t)}build(e,t,r){hp(e,t,r.transformTemplate)}scrapeMotionValuesFromProps(e,t,r){return vp(e,t,r)}}class UA extends wy{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=sn}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(bs.has(t)){const r=bp(t);return r&&r.default||0}return t=f_.has(t)?t:ap(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,r){return m_(e,t,r)}build(e,t,r){pp(e,t,this.isSVGTag,r.transformTemplate)}renderInstance(e,t,r,o){h_(e,t,r,o)}mount(e){this.isSVGTag=gp(e.tagName),super.mount(e)}}const FA=(n,e)=>up(n)?new UA(e):new IA(e,{allowProjection:n!==Te.Fragment}),OA=lE({...ow,...AA,...mA,...RA},FA),zt=E1(OA);function ec(n){const e=Ya(()=>Co(n)),{isStatic:t}=Te.useContext(qa);if(t){const[,r]=Te.useState(n);Te.useEffect(()=>e.on("change",r),[])}return e}function Ay(n,e){const t=ec(e()),r=()=>t.set(e());return r(),fc(()=>{const o=()=>Ut.preRender(r,!1,!0),l=n.map(u=>u.on("change",o));return()=>{l.forEach(u=>u()),Mr(r)}}),t}function Hv(n){return typeof n=="number"?n:parseFloat(n)}function Gv(n,e={}){const{isStatic:t}=Te.useContext(qa),r=Te.useRef(null),o=ec(En(n)?Hv(n.get()):n),l=Te.useRef(o.get()),u=Te.useRef(()=>{}),d=()=>{const h=r.current;h&&h.time===0&&h.sample(Mn.delta),f(),r.current=NT({keyframes:[o.get(),l.current],velocity:o.getVelocity(),type:"spring",restDelta:.001,restSpeed:.01,...e,onUpdate:u.current})},f=()=>{r.current&&r.current.stop()};return Te.useInsertionEffect(()=>o.attach((h,m)=>t?m(h):(l.current=h,u.current=m,Ut.update(d),o.get()),f),[JSON.stringify(e)]),fc(()=>{if(En(n))return n.on("change",h=>o.set(Hv(h)))},[o]),o}const kA=n=>n&&typeof n=="object"&&n.mix,BA=n=>kA(n)?n.mix:void 0;function zA(...n){const e=!Array.isArray(n[0]),t=e?0:-1,r=n[0+t],o=n[1+t],l=n[2+t],u=n[3+t],d=ny(o,l,{mixer:BA(l[0]),...u});return e?d(r):d}function VA(n){Na.current=[],n();const e=Ay(Na.current,n);return Na.current=void 0,e}function Wv(n,e,t,r){if(typeof n=="function")return VA(n);const o=typeof e=="function"?e:zA(e,t,r);return Array.isArray(n)?Xv(n,o):Xv([n],([l])=>o(l))}function Xv(n,e){const t=Ya(()=>[]);return Ay(n,()=>{t.length=0;const r=n.length;for(let o=0;o<r;o++)t[o]=n[o].get();return e(t)})}var Ry={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},jv=Qr.createContext&&Qr.createContext(Ry),HA=["attr","size","title"];function GA(n,e){if(n==null)return{};var t,r,o=WA(n,e);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(n);for(r=0;r<l.length;r++)t=l[r],e.indexOf(t)===-1&&{}.propertyIsEnumerable.call(n,t)&&(o[t]=n[t])}return o}function WA(n,e){if(n==null)return{};var t={};for(var r in n)if({}.hasOwnProperty.call(n,r)){if(e.indexOf(r)!==-1)continue;t[r]=n[r]}return t}function tc(){return tc=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(n[r]=t[r])}return n},tc.apply(null,arguments)}function Yv(n,e){var t=Object.keys(n);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(n);e&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(n,o).enumerable})),t.push.apply(t,r)}return t}function nc(n){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Yv(Object(t),!0).forEach(function(r){XA(n,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(t)):Yv(Object(t)).forEach(function(r){Object.defineProperty(n,r,Object.getOwnPropertyDescriptor(t,r))})}return n}function XA(n,e,t){return(e=jA(e))in n?Object.defineProperty(n,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):n[e]=t,n}function jA(n){var e=YA(n,"string");return typeof e=="symbol"?e:e+""}function YA(n,e){if(typeof n!="object"||!n)return n;var t=n[Symbol.toPrimitive];if(t!==void 0){var r=t.call(n,e);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(n)}function Cy(n){return n&&n.map((e,t)=>Qr.createElement(e.tag,nc({key:t},e.attr),Cy(e.child)))}function Qn(n){return e=>Qr.createElement(qA,tc({attr:nc({},n.attr)},e),Cy(n.child))}function qA(n){var e=t=>{var r=n.attr,o=n.size,l=n.title,u=GA(n,HA),d=o||t.size||"1em",f;return t.className&&(f=t.className),n.className&&(f=(f?f+" ":"")+n.className),Qr.createElement("svg",tc({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},t.attr,r,u,{className:f,style:nc(nc({color:n.color||t.color},t.style),n.style),height:d,width:d,xmlns:"http://www.w3.org/2000/svg"}),l&&Qr.createElement("title",null,l),n.children)};return jv!==void 0?Qr.createElement(jv.Consumer,null,t=>e(t)):e(Ry)}function $A(n){return Qn({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M215.03 71.05L126.06 160H24c-13.26 0-24 10.74-24 24v144c0 13.25 10.74 24 24 24h102.06l88.97 88.95c15.03 15.03 40.97 4.47 40.97-16.97V88.02c0-21.46-25.96-31.98-40.97-16.97zM461.64 256l45.64-45.64c6.3-6.3 6.3-16.52 0-22.82l-22.82-22.82c-6.3-6.3-16.52-6.3-22.82 0L416 210.36l-45.64-45.64c-6.3-6.3-16.52-6.3-22.82 0l-22.82 22.82c-6.3 6.3-6.3 16.52 0 22.82L370.36 256l-45.63 45.63c-6.3 6.3-6.3 16.52 0 22.82l22.82 22.82c6.3 6.3 16.52 6.3 22.82 0L416 301.64l45.64 45.64c6.3 6.3 16.52 6.3 22.82 0l22.82-22.82c6.3-6.3 6.3-16.52 0-22.82L461.64 256z"},child:[]}]})(n)}function KA(n){return Qn({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z"},child:[]}]})(n)}function ZA(n){return Qn({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M470.38 1.51L150.41 96A32 32 0 0 0 128 126.51v261.41A139 139 0 0 0 96 384c-53 0-96 28.66-96 64s43 64 96 64 96-28.66 96-64V214.32l256-75v184.61a138.4 138.4 0 0 0-32-3.93c-53 0-96 28.66-96 64s43 64 96 64 96-28.65 96-64V32a32 32 0 0 0-41.62-30.49z"},child:[]}]})(n)}function lh(n){return Qn({attr:{viewBox:"0 0 384 512"},child:[{tag:"path",attr:{d:"M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z"},child:[]}]})(n)}function by(n){return Qn({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M462.3 62.6C407.5 15.9 326 24.3 275.7 76.2L256 96.5l-19.7-20.3C186.1 24.3 104.5 15.9 49.7 62.6c-62.8 53.6-66.1 149.8-9.9 207.9l193.5 199.8c12.5 12.9 32.8 12.9 45.3 0l193.5-199.8c56.3-58.1 53-154.3-9.8-207.9z"},child:[]}]})(n)}function JA(n){return Qn({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M502.61 233.32L278.68 9.39c-12.52-12.52-32.83-12.52-45.36 0L9.39 233.32c-12.52 12.53-12.52 32.83 0 45.36l223.93 223.93c12.52 12.53 32.83 12.53 45.36 0l223.93-223.93c12.52-12.53 12.52-32.83 0-45.36zm-100.98 12.56l-84.21 77.73c-5.12 4.73-13.43 1.1-13.43-5.88V264h-96v64c0 4.42-3.58 8-8 8h-32c-4.42 0-8-3.58-8-8v-80c0-17.67 14.33-32 32-32h112v-53.73c0-6.97 8.3-10.61 13.43-5.88l84.21 77.73c3.43 3.17 3.43 8.59 0 11.76z"},child:[]}]})(n)}function QA(n){return Qn({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M416 192c0-88.4-93.1-160-208-160S0 103.6 0 192c0 34.3 14.1 65.9 38 92-13.4 30.2-35.5 54.2-35.8 54.5-2.2 2.3-2.8 5.7-1.5 8.7S4.8 352 8 352c36.6 0 66.9-12.3 88.7-25 32.2 15.7 70.3 25 111.3 25 114.9 0 208-71.6 208-160zm122 220c23.9-26 38-57.7 38-92 0-66.9-53.5-124.2-129.3-148.1.9 6.6 1.3 13.3 1.3 20.1 0 105.9-107.7 192-240 192-10.8 0-21.3-.8-31.7-1.9C207.8 439.6 281.8 480 368 480c41 0 79.1-9.2 111.3-25 21.8 12.7 52.1 25 88.7 25 3.2 0 6.1-1.9 7.3-4.8 1.3-2.9.7-6.3-1.5-8.7-.3-.3-22.4-24.2-35.8-54.5z"},child:[]}]})(n)}function Py(n){return Qn({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256,8C119,8,8,119,8,256S119,504,256,504,504,393,504,256,393,8,256,8Zm92.49,313h0l-20,25a16,16,0,0,1-22.49,2.5h0l-67-49.72a40,40,0,0,1-15-31.23V112a16,16,0,0,1,16-16h32a16,16,0,0,1,16,16V256l58,42.5A16,16,0,0,1,348.49,321Z"},child:[]}]})(n)}function eR(n){return Qn({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M207.029 381.476L12.686 187.132c-9.373-9.373-9.373-24.569 0-33.941l22.667-22.667c9.357-9.357 24.522-9.375 33.901-.04L224 284.505l154.745-154.021c9.379-9.335 24.544-9.317 33.901.04l22.667 22.667c9.373 9.373 9.373 24.569 0 33.941L240.971 381.476c-9.373 9.372-24.569 9.372-33.942 0z"},child:[]}]})(n)}function tR(n){return Qn({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M436 160H12c-6.6 0-12-5.4-12-12v-36c0-26.5 21.5-48 48-48h48V12c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v52h128V12c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v52h48c26.5 0 48 21.5 48 48v36c0 6.6-5.4 12-12 12zM12 192h424c6.6 0 12 5.4 12 12v260c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V204c0-6.6 5.4-12 12-12zm316 140c0-6.6-5.4-12-12-12h-60v-60c0-6.6-5.4-12-12-12h-40c-6.6 0-12 5.4-12 12v60h-60c-6.6 0-12 5.4-12 12v40c0 6.6 5.4 12 12 12h60v60c0 6.6 5.4 12 12 12h40c6.6 0 12-5.4 12-12v-60h60c6.6 0 12-5.4 12-12v-40z"},child:[]}]})(n)}const xi={dayNumber:"29",year:2026,isoStartDateTime:"2026-12-29T19:00:00",isoEndDateTime:"2026-12-29T23:00:00",mapEmbedUrl:"https://maps.google.com/maps?q=Oasis%20Green%20Farms%20near%20Hyderabadi%20point%20restaurant%20Choithram%20Circle%20Indore&t=&z=15&ie=UTF8&iwloc=&output=embed",directionsUrl:"https://www.google.com/maps/search/?api=1&query=Oasis+Green+Farms+near+Hyderabadi+point+restaurant+near+Choithram+Circle+Indore"},qv={en:{bismillah:"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",bismillahTranslation:"In the name of Allah, the Most Gracious, the Most Merciful",loaderLabel:"Engagement Invitation",scrollLabel:"Scroll",navCta:"Save the Date",couple:{bride:"Mehvish Khan",groom:"Sayyed Fahad Ali",monogram:"M & F",inviteEyebrow:"You are invited to the engagement of",subtitle:"are getting engaged",tagline:"With the blessings of Allah and our beloved families, we invite you to share in the joy of our Sagai & Ring Ceremony.",hashtag:"#MehvishAndFahad"},event:{title:"Engagement Ceremony",shortLabel:"Sagai • Ring Ceremony",dayNumber:xi.dayNumber,monthName:"December",shortMonth:"DEC",year:xi.year,weekday:"Tuesday",fullDateDisplay:"29th December",isoStartDateTime:xi.isoStartDateTime,isoEndDateTime:xi.isoEndDateTime,timeDisplay:"7 PM Onwards",ceremonyNote:"Ring Exchange at 7:30 PM followed by Dinner",calendarDescription:"Join us to celebrate the Engagement & Ring Ceremony (Sagai) of Mehvish Khan & Sayyed Fahad Ali at Oasis Green Farms, near Choithram Circle, Indore. #MehvishAndFahad"},countdown:{ariaLabel:"Countdown to engagement",todayBanner:"✨ Today is our Engagement & Ring Ceremony! ✨",units:{days:"Days",hours:"Hours",minutes:"Minutes",seconds:"Seconds"}},saveTheDate:{eyebrow:"Save The Date",heading:"Join us for our Engagement / Ring Ceremony",description:"Two hearts, one promise, and a lifetime of prayers ahead. Your presence and duas will make this evening truly unforgettable.",buttonLabel:"Add to Calendar",calendarMarkLabel:"Mark Your Calendar",weekdays:["Su","Mo","Tu","We","Th","Fr","Sa"]},story:{eyebrow:"The Beginning",heading:"Two Families, One Prayer",subtitle:"When two families unite with sincere duas and Allah’s barakah, a beautiful lifelong bond begins.",milestones:[{id:"family-introduction",key:"familyIntroduction",title:"Family Introduction",date:"The Rishta",icon:"sparkles",description:"With the grace of Allah, our elders came together with warmth, respect, and hopeful prayers for a shared future."},{id:"warm-gatherings",key:"warmGatherings",title:"Families Meet & Connect",date:"Blessed Meetings",icon:"chat",description:"Hearts connected effortlessly over heartfelt conversations and shared values — turning two respected households into one family."},{id:"elders-blessings",key:"eldersBlessings",title:"Parents' Blessings",date:"Alhamdulillah",icon:"heart",description:"Guided by faith, gratitude, and our parents’ wholehearted duas, both families happily gave their consent to this blessed bond."},{id:"engagement",key:"engagement",title:"Engagement Ceremony",date:"29th December",icon:"ring",description:"In Sha Allah, we gather with our loved ones at Oasis Green Farms to exchange rings and celebrate our Sagai evening together."}]},venue:{eyebrow:"The Venue",heading:"Where We Celebrate",name:"Oasis Green Farms",addressLine1:"Near Hyderabadi Point Restaurant",addressLine2:"Near Choithram Circle, Indore, Madhya Pradesh",timing:"Tuesday, 29th December • 7 PM Onwards",mapEmbedUrl:xi.mapEmbedUrl,directionsUrl:xi.directionsUrl,directionsLabel:"Get Directions",mapTitle:"Map showing Oasis Green Farms, near Choithram Circle"},footer:{headline:"We can't wait to celebrate our engagement with you, In Sha Allah",duaArabic:"بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",duaEnglish:"May Allah bless you both, shower His blessings upon you, and unite you together in goodness.",credit:"Crafted with ❤️ for Mehvish Khan & Sayyed Fahad Ali"},music:{enabled:!0,soundOn:"Sound On",soundOff:"Play Chime",ariaMute:"Mute ambient music",ariaPlay:"Play ambient music",audioUrl:""},navigation:[{label:"Home",href:"#home"},{label:"Date",href:"#date"},{label:"Story",href:"#story"},{label:"Venue",href:"#venue"}]},hi:{bismillah:"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",bismillahTranslation:"अल्लाह के नाम से जो निहायत मेहरबान और रहम वाला है",loaderLabel:"सगाई का दावतनामा",scrollLabel:"नीचे देखें",navCta:"तारीख़ सेव करें",couple:{bride:"मेहविश ख़ान",groom:"सैय्यद फ़हद अली",monogram:"M & F",inviteEyebrow:"आप सादर आमंत्रित हैं सगाई समारोह में",subtitle:"की सगाई होने जा रही है",tagline:"अल्लाह के करम और हमारे परिवार वालों की दुआओं के साथ, हम आपको अपनी सगाई और रिंग सेरेमनी की ख़ुशियों में शामिल होने की दावत देते हैं।",hashtag:"#MehvishAndFahad"},event:{title:"सगाई समारोह",shortLabel:"सगाई • रिंग सेरेमनी",dayNumber:xi.dayNumber,monthName:"दिसंबर",shortMonth:"दिसंबर",year:xi.year,weekday:"मंगलवार",fullDateDisplay:"29 दिसंबर",isoStartDateTime:xi.isoStartDateTime,isoEndDateTime:xi.isoEndDateTime,timeDisplay:"शाम 7 बजे से",ceremonyNote:"शाम 7:30 बजे रिंग सेरेमनी और उसके बाद डिनर",calendarDescription:"ओएसिस ग्रीन फ़ार्म्स (चोइथराम सर्कल के पास, इंदौर) में मेहविश ख़ान और सैय्यद फ़हद अली की सगाई और रिंग सेरेमनी में तशरीफ़ लाएं। #MehvishAndFahad"},countdown:{ariaLabel:"सगाई का काउंटडाउन",todayBanner:"✨ आज हमारी सगाई और रिंग सेरेमनी है! ✨",units:{days:"दिन",hours:"घंटे",minutes:"मिनट",seconds:"सेकंड"}},saveTheDate:{eyebrow:"तारीख़ याद रखें",heading:"हमारी सगाई / रिंग सेरेमनी में तशरीफ़ लाएं",description:"दो दिल, एक वादा और दुआओं से भरा एक नया सफ़र। आपका आना और आपकी दुआएं इस शाम को बेहद ख़ास बना देंगी।",buttonLabel:"कैलेंडर में सेव करें",calendarMarkLabel:"तारीख़ नोट करें",weekdays:["रवि","सोम","मंगल","बुध","गुरु","शुक्र","शनि"]},story:{eyebrow:"एक नई शुरुआत",heading:"दो परिवार, एक दुआ",subtitle:"जब दो परिवार सच्चे दिल, नेक इरादे और अल्लाह की बरकत के साथ जुड़ते हैं, तो एक ख़ूबसूरत रिश्ता शुरू होता है।",milestones:[{id:"family-introduction",key:"familyIntroduction",title:"ख़ानदानों की मुलाक़ात",date:"रिश्ते की बात",icon:"sparkles",description:"अल्लाह के फ़ज़्ल से, दोनों परिवारों के बड़े बुज़ुर्ग मोहब्बत, इज़्ज़त और नेक उम्मीदों के साथ एक हुए।"},{id:"warm-gatherings",key:"warmGatherings",title:"बातचीत और अपनापन",date:"बरकत भरी मुलाक़ातें",icon:"chat",description:"दिल से हुई गुफ़्तगू और एक जैसी सोच ने दो ख़ानदानों को एक परिवार बना दिया।"},{id:"elders-blessings",key:"eldersBlessings",title:"बड़ों की दुआ और रज़ामंदी",date:"अल्हम्दुलिल्लाह",icon:"heart",description:"ईमान, शुक्रगुज़ारी और वालिदैन की दिल से निकली दुआओं के साथ दोनों परिवारों ने ख़ुशी-ख़ुशी इस रिश्ते को क़ुबूल किया।"},{id:"engagement",key:"engagement",title:"सगाई की रस्म",date:"29 दिसंबर",icon:"ring",description:"इंशा अल्लाह, हम ओएसिस ग्रीन फ़ार्म्स में अपनों के बीच अंगूठियां बदलकर अपनी सगाई की ख़ुशियां मनाएंगे।"}]},venue:{eyebrow:"जगह",heading:"जश्न का पता",name:"ओएसिस ग्रीन फ़ार्म्स",addressLine1:"हैदराबादी पॉइंट रेस्टोरेंट के पास",addressLine2:"चोइथराम सर्कल के पास, इंदौर, मध्य प्रदेश",timing:"मंगलवार, 29 दिसंबर • शाम 7 बजे से",mapEmbedUrl:xi.mapEmbedUrl,directionsUrl:xi.directionsUrl,directionsLabel:"रास्ता देखें (Directions)",mapTitle:"ओएसिस ग्रीन फ़ार्म्स, चोइथराम सर्कल के पास का मैप"},footer:{headline:"इंशा अल्लाह, हम आपके साथ अपनी सगाई की ख़ुशियां मनाने का बेसब्री से इंतज़ार कर रहे हैं",duaArabic:"بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",duaEnglish:"अल्लाह आप दोनों को बरकत अता फ़रमाए, आप पर अपनी रहमत नाज़िल करे और आप दोनों को नेकी और भलाई में जोड़े रखे।",credit:"मेहविश ख़ान और सैय्यद फ़हद अली के लिए ❤️ से बनाया गया"},music:{enabled:!0,soundOn:"आवाज़ चालू",soundOff:"धुन चलाएं",ariaMute:"संगीत बंद करें",ariaPlay:"संगीत चलाएं",audioUrl:""},navigation:[{label:"होम",href:"#home"},{label:"तारीख़",href:"#date"},{label:"कहानी",href:"#story"},{label:"पता",href:"#venue"}]}};function nR(n="en"){return qv[n]||qv.en}const Ly=Te.createContext(null);function iR({children:n}){const[e,t]=Te.useState("en");Te.useEffect(()=>{document.documentElement.lang=e==="hi"?"hi":"en"},[e]);const r=Te.useMemo(()=>({lang:e,setLang:t,content:nR(e)}),[e]);return F.jsx(Ly.Provider,{value:r,children:n})}function nr(){const n=Te.useContext(Ly);if(!n)throw new Error("useLanguage must be used within a LanguageProvider");return n}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Np="187",rR=0,$v=1,sR=2,Vu=1,oR=2,La=3,Rs=0,Jn=1,gr=2,Mo=0,Eo=1,Kv=2,Zv=3,Jv=4,aR=5,mo=100,lR=101,uR=102,cR=103,dR=104,fR=200,hR=201,pR=202,mR=203,Dy=204,Ny=205,gR=206,vR=207,xR=208,_R=209,yR=210,SR=211,MR=212,ER=213,TR=214,uh=0,ch=1,dh=2,Ha=3,fh=4,hh=5,ph=6,mh=7,Iy=0,wR=1,AR=2,yr=0,Uy=1,Fy=2,Oy=3,Ip=4,ky=5,By=6,zy=7,Vy=300,Po=301,Ga=302,vf=303,xf=304,gh=1e3,vr=1001,vh=1002,Rn=1003,RR=1004,hu=1005,Zn=1006,_f=1007,Zr=1008,li=1009,Hy=1010,Gy=1011,Wa=1012,Up=1013,er=1014,$i=1015,tr=1016,Fp=1017,Op=1018,Lo=1020,Wy=35902,Xy=35899,jy=1021,Yy=1022,Ki=1023,ts=1026,Jr=1027,qy=1028,kp=1029,Cs=1030,Bp=1031,zp=1033,Hu=33776,Gu=33777,Wu=33778,Xu=33779,xh=35840,_h=35841,yh=35842,Sh=35843,Mh=36196,Eh=37492,Th=37496,wh=37488,Ah=37489,ic=37490,Rh=37491,Ch=37808,bh=37809,Ph=37810,Lh=37811,Dh=37812,Nh=37813,Ih=37814,Uh=37815,Fh=37816,Oh=37817,kh=37818,Bh=37819,zh=37820,Vh=37821,Hh=36492,Gh=36494,Wh=36495,Xh=36283,jh=36284,rc=36285,Yh=36286,CR=3200,qh=0,bR=1,Kr="",Si="srgb",sc="srgb-linear",oc="linear",Lt="srgb",yf=7680,PR=519,LR=512,DR=513,NR=514,$y=515,IR=516,UR=517,Ky=518,Zy=519,FR=35044,Qv="300 es",Fi=2e3,Xa=2001;function OR(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ac(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kR(){const n=ac("canvas");return n.style.display="block",n}const ex={};function tx(...n){const e="THREE."+n.shift();console.log(e,...n)}function Jy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function lt(...n){n=Jy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function bt(...n){n=Jy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function To(...n){const e=n.join(" ");e in ex||(ex[e]=!0,lt(...n))}function BR(n,e,t){return new Promise(function(r,o){function l(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const zR={[uh]:uh,[dh]:ph,[fh]:fh,[Ha]:hh,[ch]:ch,[ph]:dh,[mh]:mh,[hh]:Ha};class Ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=Math.PI/180,$h=180/Math.PI;function Qa(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[r&255]+Un[r>>8&255]+Un[r>>16&255]+Un[r>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function VR(n,e){return(n%e+e)%e}function Mf(n,e,t){return(1-t)*n+t*e}function HR(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function GR(n,e){if(e.constructor===Float32Array)return n;const t=Vp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function WR(n,e){if(e.constructor===Float32Array)return n;const t=Vp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Zp=class Zp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_t(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(_t(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zp.prototype.isVector2=!0;let ft=Zp;class Oo{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,d){let f=r[o+0],h=r[o+1],m=r[o+2],v=r[o+3],g=l[u+0],_=l[u+1],E=l[u+2],T=l[u+3];if(v!==T||f!==g||h!==_||m!==E){let y=f*g+h*_+m*E+v*T;y<0&&(g=-g,_=-_,E=-E,T=-T,y=-y);let S=1-d;if(y<.9995){const w=Math.acos(y),L=Math.sin(w);S=Math.sin(S*w)/L,d=Math.sin(d*w)/L,f=f*S+g*d,h=h*S+_*d,m=m*S+E*d,v=v*S+T*d}else{f=f*S+g*d,h=h*S+_*d,m=m*S+E*d,v=v*S+T*d;const w=1/Math.sqrt(f*f+h*h+m*m+v*v);f*=w,h*=w,m*=w,v*=w}}e[t]=f,e[t+1]=h,e[t+2]=m,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,o,l,u){const d=r[o],f=r[o+1],h=r[o+2],m=r[o+3],v=l[u],g=l[u+1],_=l[u+2],E=l[u+3];return e[t]=d*E+m*v+f*_-h*g,e[t+1]=f*E+m*g+h*v-d*_,e[t+2]=h*E+m*_+d*g-f*v,e[t+3]=m*E-d*v-f*g-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,f=Math.sin,h=d(r/2),m=d(o/2),v=d(l/2),g=f(r/2),_=f(o/2),E=f(l/2);switch(u){case"XYZ":this._x=g*m*v+h*_*E,this._y=h*_*v-g*m*E,this._z=h*m*E+g*_*v,this._w=h*m*v-g*_*E;break;case"YXZ":this._x=g*m*v+h*_*E,this._y=h*_*v-g*m*E,this._z=h*m*E-g*_*v,this._w=h*m*v+g*_*E;break;case"ZXY":this._x=g*m*v-h*_*E,this._y=h*_*v+g*m*E,this._z=h*m*E+g*_*v,this._w=h*m*v-g*_*E;break;case"ZYX":this._x=g*m*v-h*_*E,this._y=h*_*v+g*m*E,this._z=h*m*E-g*_*v,this._w=h*m*v+g*_*E;break;case"YZX":this._x=g*m*v+h*_*E,this._y=h*_*v+g*m*E,this._z=h*m*E-g*_*v,this._w=h*m*v-g*_*E;break;case"XZY":this._x=g*m*v-h*_*E,this._y=h*_*v-g*m*E,this._z=h*m*E+g*_*v,this._w=h*m*v+g*_*E;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],d=t[5],f=t[9],h=t[2],m=t[6],v=t[10],g=r+d+v;if(g>0){const _=.5/Math.sqrt(g+1);this._w=.25/_,this._x=(m-f)*_,this._y=(l-h)*_,this._z=(u-o)*_}else if(r>d&&r>v){const _=2*Math.sqrt(1+r-d-v);this._w=(m-f)/_,this._x=.25*_,this._y=(o+u)/_,this._z=(l+h)/_}else if(d>v){const _=2*Math.sqrt(1+d-r-v);this._w=(l-h)/_,this._x=(o+u)/_,this._y=.25*_,this._z=(f+m)/_}else{const _=2*Math.sqrt(1+v-r-d);this._w=(u-o)/_,this._x=(l+h)/_,this._y=(f+m)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,d=t._x,f=t._y,h=t._z,m=t._w;return this._x=r*m+u*d+o*h-l*f,this._y=o*m+u*f+l*d-r*h,this._z=l*m+u*h+r*f-o*d,this._w=u*m-r*d-o*f-l*h,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,u=e._w,d=this.dot(e);d<0&&(r=-r,o=-o,l=-l,u=-u,d=-d);let f=1-t;if(d<.9995){const h=Math.acos(d),m=Math.sin(h);f=Math.sin(f*h)/m,t=Math.sin(t*h)/m,this._x=this._x*f+r*t,this._y=this._y*f+o*t,this._z=this._z*f+l*t,this._w=this._w*f+u*t,this._onChangeCallback()}else this._x=this._x*f+r*t,this._y=this._y*f+o*t,this._z=this._z*f+l*t,this._w=this._w*f+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Jp=class Jp{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nx.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,d=e.z,f=e.w,h=2*(u*o-d*r),m=2*(d*t-l*o),v=2*(l*r-u*t);return this.x=t+f*h+u*v-d*m,this.y=r+f*m+d*h-l*v,this.z=o+f*v+l*m-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_t(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,d=t.y,f=t.z;return this.x=o*f-l*d,this.y=l*u-r*f,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ef.copy(this).projectOnVector(e),this.sub(Ef)}reflect(e){return this.sub(Ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(_t(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jp.prototype.isVector3=!0;let se=Jp;const Ef=new se,nx=new Oo,Qp=class Qp{constructor(e,t,r,o,l,u,d,f,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,f,h)}set(e,t,r,o,l,u,d,f,h){const m=this.elements;return m[0]=e,m[1]=o,m[2]=d,m[3]=t,m[4]=l,m[5]=f,m[6]=r,m[7]=u,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[3],f=r[6],h=r[1],m=r[4],v=r[7],g=r[2],_=r[5],E=r[8],T=o[0],y=o[3],S=o[6],w=o[1],L=o[4],b=o[7],D=o[2],N=o[5],M=o[8];return l[0]=u*T+d*w+f*D,l[3]=u*y+d*L+f*N,l[6]=u*S+d*b+f*M,l[1]=h*T+m*w+v*D,l[4]=h*y+m*L+v*N,l[7]=h*S+m*b+v*M,l[2]=g*T+_*w+E*D,l[5]=g*y+_*L+E*N,l[8]=g*S+_*b+E*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],f=e[6],h=e[7],m=e[8];return t*u*m-t*d*h-r*l*m+r*d*f+o*l*h-o*u*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],f=e[6],h=e[7],m=e[8],v=m*u-d*h,g=d*f-m*l,_=h*l-u*f,E=t*v+r*g+o*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=v*T,e[1]=(o*h-m*r)*T,e[2]=(d*r-o*u)*T,e[3]=g*T,e[4]=(m*t-o*f)*T,e[5]=(o*l-d*t)*T,e[6]=_*T,e[7]=(r*f-h*t)*T,e[8]=(u*t-r*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,d){const f=Math.cos(l),h=Math.sin(l);return this.set(r*f,r*h,-r*(f*u+h*d)+u+e,-o*h,o*f,-o*(-h*u+f*d)+d+t,0,0,1),this}scale(e,t){return To("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tf.makeScale(e,t)),this}rotate(e){return To("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tf.makeRotation(-e)),this}translate(e,t){return To("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qp.prototype.isMatrix3=!0;let ut=Qp;const Tf=new ut,ix=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rx=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function XR(){const n={enabled:!0,workingColorSpace:sc,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Lt&&(o.r=Sr(o.r),o.g=Sr(o.g),o.b=Sr(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Lt&&(o.r=wo(o.r),o.g=wo(o.g),o.b=wo(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Kr?oc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[sc]:{primaries:e,whitePoint:r,transfer:oc,toXYZ:ix,fromXYZ:rx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:e,whitePoint:r,transfer:Lt,toXYZ:ix,fromXYZ:rx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),n}const St=XR();function Sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let no;class jR{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{no===void 0&&(no=ac("canvas")),no.width=e.width,no.height=e.height;const o=no.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=no}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ac("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=Sr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Sr(t[r]/255)*255):t[r]=Sr(t[r]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let YR=0;class Hp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:YR++}),this.uuid=Qa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(wf(o[u].image)):l.push(wf(o[u]))}else l=wf(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function wf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jR.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}let qR=0;const Af=new se;class Gn extends Ps{constructor(e=Gn.DEFAULT_IMAGE,t=Gn.DEFAULT_MAPPING,r=vr,o=vr,l=Zn,u=Zr,d=Ki,f=li,h=Gn.DEFAULT_ANISOTROPY,m=Kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qR++}),this.uuid=Qa(),this.name="",this.source=new Hp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=h,this.format=d,this.internalFormat=null,this.type=f,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Af).x}get height(){return this.source.getSize(Af).y}get depth(){return this.source.getSize(Af).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gh:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case vh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gh:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case vh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Vy;Gn.DEFAULT_ANISOTROPY=1;const em=class em{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const f=e.elements,h=f[0],m=f[4],v=f[8],g=f[1],_=f[5],E=f[9],T=f[2],y=f[6],S=f[10];if(Math.abs(m-g)<.01&&Math.abs(v-T)<.01&&Math.abs(E-y)<.01){if(Math.abs(m+g)<.1&&Math.abs(v+T)<.1&&Math.abs(E+y)<.1&&Math.abs(h+_+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(h+1)/2,b=(_+1)/2,D=(S+1)/2,N=(m+g)/4,M=(v+T)/4,C=(E+y)/4;return L>b&&L>D?L<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(L),o=N/r,l=M/r):b>D?b<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(b),r=N/o,l=C/o):D<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(D),r=M/l,o=C/l),this.set(r,o,l,t),this}let w=Math.sqrt((y-E)*(y-E)+(v-T)*(v-T)+(g-m)*(g-m));return Math.abs(w)<.001&&(w=1),this.x=(y-E)/w,this.y=(v-T)/w,this.z=(g-m)/w,this.w=Math.acos((h+_+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_t(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};em.prototype.isVector4=!0;let Kt=em;class $R extends Ps{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new Gn({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Hp(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends $R{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Qy extends Gn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class KR extends Gn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const cc=class cc{constructor(e,t,r,o,l,u,d,f,h,m,v,g,_,E,T,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,f,h,m,v,g,_,E,T,y)}set(e,t,r,o,l,u,d,f,h,m,v,g,_,E,T,y){const S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=o,S[1]=l,S[5]=u,S[9]=d,S[13]=f,S[2]=h,S[6]=m,S[10]=v,S[14]=g,S[3]=_,S[7]=E,S[11]=T,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cc().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/io.setFromMatrixColumn(e,0).length(),l=1/io.setFromMatrixColumn(e,1).length(),u=1/io.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),f=Math.cos(o),h=Math.sin(o),m=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const g=u*m,_=u*v,E=d*m,T=d*v;t[0]=f*m,t[4]=-f*v,t[8]=h,t[1]=_+E*h,t[5]=g-T*h,t[9]=-d*f,t[2]=T-g*h,t[6]=E+_*h,t[10]=u*f}else if(e.order==="YXZ"){const g=f*m,_=f*v,E=h*m,T=h*v;t[0]=g+T*d,t[4]=E*d-_,t[8]=u*h,t[1]=u*v,t[5]=u*m,t[9]=-d,t[2]=_*d-E,t[6]=T+g*d,t[10]=u*f}else if(e.order==="ZXY"){const g=f*m,_=f*v,E=h*m,T=h*v;t[0]=g-T*d,t[4]=-u*v,t[8]=E+_*d,t[1]=_+E*d,t[5]=u*m,t[9]=T-g*d,t[2]=-u*h,t[6]=d,t[10]=u*f}else if(e.order==="ZYX"){const g=u*m,_=u*v,E=d*m,T=d*v;t[0]=f*m,t[4]=E*h-_,t[8]=g*h+T,t[1]=f*v,t[5]=T*h+g,t[9]=_*h-E,t[2]=-h,t[6]=d*f,t[10]=u*f}else if(e.order==="YZX"){const g=u*f,_=u*h,E=d*f,T=d*h;t[0]=f*m,t[4]=T-g*v,t[8]=E*v+_,t[1]=v,t[5]=u*m,t[9]=-d*m,t[2]=-h*m,t[6]=_*v+E,t[10]=g-T*v}else if(e.order==="XZY"){const g=u*f,_=u*h,E=d*f,T=d*h;t[0]=f*m,t[4]=-v,t[8]=h*m,t[1]=g*v+T,t[5]=u*m,t[9]=_*v-E,t[2]=E*v-_,t[6]=d*m,t[10]=T*v+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ZR,e,JR)}lookAt(e,t,r){const o=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Gr.crossVectors(r,si),Gr.lengthSq()===0&&(Math.abs(r.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Gr.crossVectors(r,si)),Gr.normalize(),pu.crossVectors(si,Gr),o[0]=Gr.x,o[4]=pu.x,o[8]=si.x,o[1]=Gr.y,o[5]=pu.y,o[9]=si.y,o[2]=Gr.z,o[6]=pu.z,o[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[4],f=r[8],h=r[12],m=r[1],v=r[5],g=r[9],_=r[13],E=r[2],T=r[6],y=r[10],S=r[14],w=r[3],L=r[7],b=r[11],D=r[15],N=o[0],M=o[4],C=o[8],z=o[12],k=o[1],G=o[5],$=o[9],le=o[13],V=o[2],q=o[6],ue=o[10],j=o[14],J=o[3],K=o[7],Z=o[11],U=o[15];return l[0]=u*N+d*k+f*V+h*J,l[4]=u*M+d*G+f*q+h*K,l[8]=u*C+d*$+f*ue+h*Z,l[12]=u*z+d*le+f*j+h*U,l[1]=m*N+v*k+g*V+_*J,l[5]=m*M+v*G+g*q+_*K,l[9]=m*C+v*$+g*ue+_*Z,l[13]=m*z+v*le+g*j+_*U,l[2]=E*N+T*k+y*V+S*J,l[6]=E*M+T*G+y*q+S*K,l[10]=E*C+T*$+y*ue+S*Z,l[14]=E*z+T*le+y*j+S*U,l[3]=w*N+L*k+b*V+D*J,l[7]=w*M+L*G+b*q+D*K,l[11]=w*C+L*$+b*ue+D*Z,l[15]=w*z+L*le+b*j+D*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],d=e[5],f=e[9],h=e[13],m=e[2],v=e[6],g=e[10],_=e[14],E=e[3],T=e[7],y=e[11],S=e[15],w=f*_-h*g,L=d*_-h*v,b=d*g-f*v,D=u*_-h*m,N=u*g-f*m,M=u*v-d*m;return t*(T*w-y*L+S*b)-r*(E*w-y*D+S*N)+o*(E*L-T*D+S*M)-l*(E*b-T*N+y*M)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],u=e[5],d=e[9],f=e[2],h=e[6],m=e[10];return t*(u*m-d*h)-r*(l*m-d*f)+o*(l*h-u*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],f=e[6],h=e[7],m=e[8],v=e[9],g=e[10],_=e[11],E=e[12],T=e[13],y=e[14],S=e[15],w=t*d-r*u,L=t*f-o*u,b=t*h-l*u,D=r*f-o*d,N=r*h-l*d,M=o*h-l*f,C=m*T-v*E,z=m*y-g*E,k=m*S-_*E,G=v*y-g*T,$=v*S-_*T,le=g*S-_*y,V=w*le-L*$+b*G+D*k-N*z+M*C;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/V;return e[0]=(d*le-f*$+h*G)*q,e[1]=(o*$-r*le-l*G)*q,e[2]=(T*M-y*N+S*D)*q,e[3]=(g*N-v*M-_*D)*q,e[4]=(f*k-u*le-h*z)*q,e[5]=(t*le-o*k+l*z)*q,e[6]=(y*b-E*M-S*L)*q,e[7]=(m*M-g*b+_*L)*q,e[8]=(u*$-d*k+h*C)*q,e[9]=(r*k-t*$-l*C)*q,e[10]=(E*N-T*b+S*w)*q,e[11]=(v*b-m*N-_*w)*q,e[12]=(d*z-u*G-f*C)*q,e[13]=(t*G-r*z+o*C)*q,e[14]=(T*L-E*D-y*w)*q,e[15]=(m*D-v*L+g*w)*q,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,d=e.y,f=e.z,h=l*u,m=l*d;return this.set(h*u+r,h*d-o*f,h*f+o*d,0,h*d+o*f,m*d+r,m*f-o*u,0,h*f-o*d,m*f+o*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,d=t._z,f=t._w,h=l+l,m=u+u,v=d+d,g=l*h,_=l*m,E=l*v,T=u*m,y=u*v,S=d*v,w=f*h,L=f*m,b=f*v,D=r.x,N=r.y,M=r.z;return o[0]=(1-(T+S))*D,o[1]=(_+b)*D,o[2]=(E-L)*D,o[3]=0,o[4]=(_-b)*N,o[5]=(1-(g+S))*N,o[6]=(y+w)*N,o[7]=0,o[8]=(E+L)*M,o[9]=(y-w)*M,o[10]=(1-(g+T))*M,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let u=io.set(o[0],o[1],o[2]).length();const d=io.set(o[4],o[5],o[6]).length(),f=io.set(o[8],o[9],o[10]).length();l<0&&(u=-u),Li.copy(this);const h=1/u,m=1/d,v=1/f;return Li.elements[0]*=h,Li.elements[1]*=h,Li.elements[2]*=h,Li.elements[4]*=m,Li.elements[5]*=m,Li.elements[6]*=m,Li.elements[8]*=v,Li.elements[9]*=v,Li.elements[10]*=v,t.setFromRotationMatrix(Li),r.x=u,r.y=d,r.z=f,this}makePerspective(e,t,r,o,l,u,d=Fi,f=!1){const h=this.elements,m=2*l/(t-e),v=2*l/(r-o),g=(t+e)/(t-e),_=(r+o)/(r-o);let E,T;if(f)E=l/(u-l),T=u*l/(u-l);else if(d===Fi)E=-(u+l)/(u-l),T=-2*u*l/(u-l);else if(d===Xa)E=-u/(u-l),T=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=v,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=E,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,u,d=Fi,f=!1){const h=this.elements,m=2/(t-e),v=2/(r-o),g=-(t+e)/(t-e),_=-(r+o)/(r-o);let E,T;if(f)E=1/(u-l),T=u/(u-l);else if(d===Fi)E=-2/(u-l),T=-(u+l)/(u-l);else if(d===Xa)E=-1/(u-l),T=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=v,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=E,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};cc.prototype.isMatrix4=!0;let Xt=cc;const io=new se,Li=new Xt,ZR=new se(0,0,0),JR=new se(1,1,1),Gr=new se,pu=new se,si=new se,sx=new Xt,ox=new Oo;class ns{constructor(e=0,t=0,r=0,o=ns.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],f=o[1],h=o[5],m=o[9],v=o[2],g=o[6],_=o[10];switch(t){case"XYZ":this._y=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,_),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(d,_),this._z=Math.atan2(f,h)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(_t(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,_),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-_t(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,_),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(d,_));break;case"XZY":this._z=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-m,_),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return sx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sx,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ox.setFromEuler(this),this.setFromQuaternion(ox,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ns.DEFAULT_ORDER="XYZ";class eS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let QR=0;const ax=new se,ro=new Oo,dr=new Xt,mu=new se,Ea=new se,eC=new se,tC=new Oo,lx=new se(1,0,0),ux=new se(0,1,0),cx=new se(0,0,1),dx={type:"added"},nC={type:"removed"},so={type:"childadded",child:null},Rf={type:"childremoved",child:null};class Cn extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:QR++}),this.uuid=Qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const e=new se,t=new ns,r=new Oo,o=new se(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Xt},normalMatrix:{value:new ut}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.multiply(ro),this}rotateOnWorldAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.premultiply(ro),this}rotateX(e){return this.rotateOnAxis(lx,e)}rotateY(e){return this.rotateOnAxis(ux,e)}rotateZ(e){return this.rotateOnAxis(cx,e)}translateOnAxis(e,t){return ax.copy(e).applyQuaternion(this.quaternion),this.position.add(ax.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lx,e)}translateY(e){return this.translateOnAxis(ux,e)}translateZ(e){return this.translateOnAxis(cx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?mu.copy(e):mu.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(Ea,mu,this.up):dr.lookAt(mu,Ea,this.up),this.quaternion.setFromRotationMatrix(dr),o&&(dr.extractRotation(o.matrixWorld),ro.setFromRotationMatrix(dr),this.quaternion.premultiply(ro.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dx),so.child=e,this.dispatchEvent(so),so.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nC),Rf.child=e,this.dispatchEvent(Rf),Rf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dx),so.child=e,this.dispatchEvent(so),so.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,eC),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,tC,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let h=0,m=f.length;h<m;h++){const v=f[h];l(e.shapes,v)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,h=this.material.length;f<h;f++)d.push(l(e.materials,this.material[f]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];o.animations.push(l(e.animations,f))}}if(t){const d=u(e.geometries),f=u(e.materials),h=u(e.textures),m=u(e.images),v=u(e.shapes),g=u(e.skeletons),_=u(e.animations),E=u(e.nodes);d.length>0&&(r.geometries=d),f.length>0&&(r.materials=f),h.length>0&&(r.textures=h),m.length>0&&(r.images=m),v.length>0&&(r.shapes=v),g.length>0&&(r.skeletons=g),_.length>0&&(r.animations=_),E.length>0&&(r.nodes=E)}return r.object=o,r;function u(d){const f=[];for(const h in d){const m=d[h];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Cn.DEFAULT_UP=new se(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class So extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iC={type:"move"};class Cf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new So,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new So,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new So,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const d=this._targetRay,f=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const T of e.hand.values()){const y=t.getJointPose(T,r),S=this._getHandJoint(h,T);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const m=h.joints["index-finger-tip"],v=h.joints["thumb-tip"],g=m.position.distanceTo(v.position),_=.02,E=.005;h.inputState.pinching&&g>_+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=_-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(iC)))}return d!==null&&(d.visible=o!==null),f!==null&&(f.visible=l!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new So;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const tS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wr={h:0,s:0,l:0},gu={h:0,s:0,l:0};function bf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ct{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=St.workingColorSpace){return this.r=e,this.g=t,this.b=r,St.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=St.workingColorSpace){if(e=VR(e,1),t=_t(t,0,1),r=_t(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=bf(u,l,e+1/3),this.g=bf(u,l,e),this.b=bf(u,l,e-1/3)}return St.colorSpaceToWorking(this,o),this}setStyle(e,t=Si){function r(l){l!==void 0&&parseFloat(l)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Si){const r=tS[e.toLowerCase()];return r!==void 0?this.setHex(r,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=wo(e.r),this.g=wo(e.g),this.b=wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Si){return St.workingToColorSpace(Fn.copy(this),e),Math.round(_t(Fn.r*255,0,255))*65536+Math.round(_t(Fn.g*255,0,255))*256+Math.round(_t(Fn.b*255,0,255))}getHexString(e=Si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Fn.copy(this),t);const r=Fn.r,o=Fn.g,l=Fn.b,u=Math.max(r,o,l),d=Math.min(r,o,l);let f,h;const m=(d+u)/2;if(d===u)f=0,h=0;else{const v=u-d;switch(h=m<=.5?v/(u+d):v/(2-u-d),u){case r:f=(o-l)/v+(o<l?6:0);break;case o:f=(l-r)/v+2;break;case l:f=(r-o)/v+4;break}f/=6}return e.h=f,e.s=h,e.l=m,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Si){St.workingToColorSpace(Fn.copy(this),e);const t=Fn.r,r=Fn.g,o=Fn.b;return e!==Si?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Wr),this.setHSL(Wr.h+e,Wr.s+t,Wr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Wr),e.getHSL(gu);const r=Mf(Wr.h,gu.h,t),o=Mf(Wr.s,gu.s,t),l=Mf(Wr.l,gu.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new ct;ct.NAMES=tS;class Kh extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Di=new se,fr=new se,Pf=new se,hr=new se,oo=new se,ao=new se,fx=new se,Lf=new se,Df=new se,Nf=new se,If=new Kt,Uf=new Kt,Ff=new Kt;class Ui{constructor(e=new se,t=new se,r=new se){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Di.subVectors(e,t),o.cross(Di);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Di.subVectors(o,t),fr.subVectors(r,t),Pf.subVectors(e,t);const u=Di.dot(Di),d=Di.dot(fr),f=Di.dot(Pf),h=fr.dot(fr),m=fr.dot(Pf),v=u*h-d*d;if(v===0)return l.set(0,0,0),null;const g=1/v,_=(h*f-d*m)*g,E=(u*m-d*f)*g;return l.set(1-_-E,E,_)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,r,o,l,u,d,f){return this.getBarycoord(e,t,r,o,hr)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,hr.x),f.addScaledVector(u,hr.y),f.addScaledVector(d,hr.z),f)}static getInterpolatedAttribute(e,t,r,o,l,u){return If.setScalar(0),Uf.setScalar(0),Ff.setScalar(0),If.fromBufferAttribute(e,t),Uf.fromBufferAttribute(e,r),Ff.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(If,l.x),u.addScaledVector(Uf,l.y),u.addScaledVector(Ff,l.z),u}static isFrontFacing(e,t,r,o){return Di.subVectors(r,t),fr.subVectors(e,t),Di.cross(fr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),fr.subVectors(this.a,this.b),Di.cross(fr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Ui.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,d;oo.subVectors(o,r),ao.subVectors(l,r),Lf.subVectors(e,r);const f=oo.dot(Lf),h=ao.dot(Lf);if(f<=0&&h<=0)return t.copy(r);Df.subVectors(e,o);const m=oo.dot(Df),v=ao.dot(Df);if(m>=0&&v<=m)return t.copy(o);const g=f*v-m*h;if(g<=0&&f>=0&&m<=0&&f-m>0)return u=f/(f-m),t.copy(r).addScaledVector(oo,u);Nf.subVectors(e,l);const _=oo.dot(Nf),E=ao.dot(Nf);if(E>=0&&_<=E)return t.copy(l);const T=_*h-f*E;if(T<=0&&h>=0&&E<=0)return d=h/(h-E),t.copy(r).addScaledVector(ao,d);const y=m*E-_*v;if(y<=0&&v-m>=0&&_-E>=0)return fx.subVectors(l,o),d=(v-m)/(v-m+(_-E)),t.copy(o).addScaledVector(fx,d);const S=1/(y+T+g);return u=T*S,d=g*S,t.copy(r).addScaledVector(oo,u).addScaledVector(ao,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class el{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,Ni):Ni.fromBufferAttribute(l,u),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),vu.copy(r.boundingBox)),vu.applyMatrix4(e.matrixWorld),this.union(vu)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ta),xu.subVectors(this.max,Ta),lo.subVectors(e.a,Ta),uo.subVectors(e.b,Ta),co.subVectors(e.c,Ta),Xr.subVectors(uo,lo),jr.subVectors(co,uo),_s.subVectors(lo,co);let t=[0,-Xr.z,Xr.y,0,-jr.z,jr.y,0,-_s.z,_s.y,Xr.z,0,-Xr.x,jr.z,0,-jr.x,_s.z,0,-_s.x,-Xr.y,Xr.x,0,-jr.y,jr.x,0,-_s.y,_s.x,0];return!Of(t,lo,uo,co,xu)||(t=[1,0,0,0,1,0,0,0,1],!Of(t,lo,uo,co,xu))?!1:(_u.crossVectors(Xr,jr),t=[_u.x,_u.y,_u.z],Of(t,lo,uo,co,xu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pr=[new se,new se,new se,new se,new se,new se,new se,new se],Ni=new se,vu=new el,lo=new se,uo=new se,co=new se,Xr=new se,jr=new se,_s=new se,Ta=new se,xu=new se,_u=new se,ys=new se;function Of(n,e,t,r,o){for(let l=0,u=n.length-3;l<=u;l+=3){ys.fromArray(n,l);const d=o.x*Math.abs(ys.x)+o.y*Math.abs(ys.y)+o.z*Math.abs(ys.z),f=e.dot(ys),h=t.dot(ys),m=r.dot(ys);if(Math.max(-Math.max(f,h,m),Math.min(f,h,m))>d)return!1}return!0}const ln=new se,yu=new ft;let rC=0;class Oi extends Ps{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rC++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=FR,this.updateRanges=[],this.gpuType=$i,this.version=0,this._normalizationScale=e!==void 0?Vp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)yu.fromBufferAttribute(this,t),yu.applyMatrix3(e),this.setXY(t,yu.x,yu.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):GR(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):WR(e,this.array)}}class nS extends Oi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class iS extends Oi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Tn extends Oi{constructor(e,t,r){super(new Float32Array(e),t,r)}}const sC=new el,wa=new se,kf=new se;class _c{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):sC.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);const t=wa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(wa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(kf)),this.expandByPoint(wa.copy(e.center).sub(kf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let oC=0;const _i=new Xt,Bf=new Cn,fo=new se,oi=new el,Aa=new el,Sn=new se;class Ei extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oC++}),this.uuid=Qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(OR(e)?iS:nS)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ut().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,r){return _i.makeTranslation(e,t,r),this.applyMatrix4(_i),this}scale(e,t,r){return _i.makeScale(e,t,r),this.applyMatrix4(_i),this}lookAt(e){return Bf.lookAt(e),Bf.updateMatrix(),this.applyMatrix4(Bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Tn(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new el);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];oi.setFromBufferAttribute(l),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _c);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){const r=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];Aa.setFromBufferAttribute(d),this.morphTargetsRelative?(Sn.addVectors(oi.min,Aa.min),oi.expandByPoint(Sn),Sn.addVectors(oi.max,Aa.max),oi.expandByPoint(Sn)):(oi.expandByPoint(Aa.min),oi.expandByPoint(Aa.max))}oi.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)Sn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Sn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],f=this.morphTargetsRelative;for(let h=0,m=d.count;h<m;h++)Sn.fromBufferAttribute(d,h),f&&(fo.fromBufferAttribute(e,h),Sn.add(fo)),o=Math.max(o,r.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new Oi(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const d=[],f=[],h=new Uint8Array(r.count);for(let z=0;z<r.count;z++)d[z]=new se,f[z]=new se;const m=new se,v=new se,g=new se,_=new ft,E=new ft,T=new ft,y=new se,S=new se;function w(z,k,G){h[z]=h[k]=h[G]=1,m.fromBufferAttribute(r,z),v.fromBufferAttribute(r,k),g.fromBufferAttribute(r,G),_.fromBufferAttribute(l,z),E.fromBufferAttribute(l,k),T.fromBufferAttribute(l,G),v.sub(m),g.sub(m),E.sub(_),T.sub(_);const $=1/(E.x*T.y-T.x*E.y);isFinite($)&&(y.copy(v).multiplyScalar(T.y).addScaledVector(g,-E.y).multiplyScalar($),S.copy(g).multiplyScalar(E.x).addScaledVector(v,-T.x).multiplyScalar($),d[z].add(y),d[k].add(y),d[G].add(y),f[z].add(S),f[k].add(S),f[G].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let z=0,k=L.length;z<k;++z){const G=L[z],$=G.start,le=G.count;for(let V=$,q=$+le;V<q;V+=3)w(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const b=new se,D=new se,N=new se,M=new se;function C(z){N.fromBufferAttribute(o,z),M.copy(N);const k=d[z];b.copy(k),b.sub(N.multiplyScalar(N.dot(k))).normalize(),D.crossVectors(M,k);const $=D.dot(f[z])<0?-1:1;u.setXYZW(z,b.x,b.y,b.z,$)}for(let z=0,k=r.count;z<k;++z)h[z]&&C(z);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Oi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,_=r.count;g<_;g++)r.setXYZ(g,0,0,0);const o=new se,l=new se,u=new se,d=new se,f=new se,h=new se,m=new se,v=new se;if(e)for(let g=0,_=e.count;g<_;g+=3){const E=e.getX(g+0),T=e.getX(g+1),y=e.getX(g+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,y),m.subVectors(u,l),v.subVectors(o,l),m.cross(v),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,T),h.fromBufferAttribute(r,y),d.add(m),f.add(m),h.add(m),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(T,f.x,f.y,f.z),r.setXYZ(y,h.x,h.y,h.z)}else for(let g=0,_=t.count;g<_;g+=3)o.fromBufferAttribute(t,g+0),l.fromBufferAttribute(t,g+1),u.fromBufferAttribute(t,g+2),m.subVectors(u,l),v.subVectors(o,l),m.cross(v),r.setXYZ(g+0,m.x,m.y,m.z),r.setXYZ(g+1,m.x,m.y,m.z),r.setXYZ(g+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(d,f){const h=d.array,m=d.itemSize,v=d.normalized,g=new h.constructor(f.length*m);let _=0,E=0;for(let T=0,y=f.length;T<y;T++){d.isInterleavedBufferAttribute?_=f[T]*d.data.stride+d.offset:_=f[T]*m;for(let S=0;S<m;S++)g[E++]=h[_++]}return new Oi(g,m,v)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ei,r=this.index.array,o=this.attributes;for(const d in o){const f=o[d],h=e(f,r);t.setAttribute(d,h)}const l=this.morphAttributes;for(const d in l){const f=[],h=l[d];for(let m=0,v=h.length;m<v;m++){const g=h[m],_=e(g,r);f.push(_)}t.morphAttributes[d]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,f=u.length;d<f;d++){const h=u[d];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const h in f)f[h]!==void 0&&(e[h]=f[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const h=r[f];e.data.attributes[f]=h.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const h=this.morphAttributes[f],m=[];for(let v=0,g=h.length;v<g;v++){const _=h[v];m.push(_.toJSON(e.data))}m.length>0&&(o[f]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const h in o){const m=o[h];this.setAttribute(h,m.clone(t))}const l=e.morphAttributes;for(const h in l){const m=[],v=l[h];for(let g=0,_=v.length;g<_;g++)m.push(v[g].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,m=u.length;h<m;h++){const v=u[h];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zf=new se,aC=new se,lC=new ut;class $r{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=zf.subVectors(r,t).cross(aC.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(zf),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||lC.getNormalMatrix(e),o=this.coplanarPoint(zf).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let uC=0;class ko extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uC++}),this.uuid=Qa(),this.name="",this.type="Material",this.blending=Eo,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dy,this.blendDst=Ny,this.blendEquation=mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=PR,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yf,this.stencilZFail=yf,this.stencilZPass=yf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const d in l){const f=l[d];delete f.metadata,u.push(f)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new $r().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new ft().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const mr=new se,Vf=new se,Su=new se,Mu=new se;class rS{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,t),mr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Vf.copy(e).add(t).multiplyScalar(.5),Su.copy(t).sub(e).normalize(),Mu.copy(this.origin).sub(Vf);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Su),d=Mu.dot(this.direction),f=-Mu.dot(Su),h=Mu.lengthSq(),m=Math.abs(1-u*u);let v,g,_,E;if(m>0)if(v=u*f-d,g=u*d-f,E=l*m,v>=0)if(g>=-E)if(g<=E){const T=1/m;v*=T,g*=T,_=v*(v+u*g+2*d)+g*(u*v+g+2*f)+h}else g=l,v=Math.max(0,-(u*g+d)),_=-v*v+g*(g+2*f)+h;else g=-l,v=Math.max(0,-(u*g+d)),_=-v*v+g*(g+2*f)+h;else g<=-E?(v=Math.max(0,-(-u*l+d)),g=v>0?-l:Math.min(Math.max(-l,-f),l),_=-v*v+g*(g+2*f)+h):g<=E?(v=0,g=Math.min(Math.max(-l,-f),l),_=g*(g+2*f)+h):(v=Math.max(0,-(u*l+d)),g=v>0?l:Math.min(Math.max(-l,-f),l),_=-v*v+g*(g+2*f)+h);else g=u>0?-l:l,v=Math.max(0,-(u*g+d)),_=-v*v+g*(g+2*f)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Vf).addScaledVector(Su,g),_}intersectSphere(e,t){if(e.radius<0)return null;mr.subVectors(e.center,this.origin);const r=mr.dot(this.direction),o=mr.dot(mr)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=r-u,f=r+u;return f<0?null:d<0?this.at(f,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,d,f;const h=1/this.direction.x,m=1/this.direction.y,v=1/this.direction.z,g=this.origin;return h>=0?(r=(e.min.x-g.x)*h,o=(e.max.x-g.x)*h):(r=(e.max.x-g.x)*h,o=(e.min.x-g.x)*h),m>=0?(l=(e.min.y-g.y)*m,u=(e.max.y-g.y)*m):(l=(e.max.y-g.y)*m,u=(e.min.y-g.y)*m),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),v>=0?(d=(e.min.z-g.z)*v,f=(e.max.z-g.z)*v):(d=(e.max.z-g.z)*v,f=(e.min.z-g.z)*v),r>f||d>o)||((d>r||r!==r)&&(r=d),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,t,r,o,l){const u=this.origin,d=this.direction,f=d.x,h=d.y,m=d.z,v=e.x-u.x,g=e.y-u.y,_=e.z-u.z,E=t.x-u.x,T=t.y-u.y,y=t.z-u.z,S=r.x-u.x,w=r.y-u.y,L=r.z-u.z,b=Math.abs(f),D=Math.abs(h),N=Math.abs(m);let M,C,z,k,G,$,le,V,q,ue,j,J;if(b>=D&&b>=N?(z=f,$=v,q=E,J=S,f>=0?(M=h,C=m,k=g,G=_,le=T,V=y,ue=w,j=L):(M=m,C=h,k=_,G=g,le=y,V=T,ue=L,j=w)):D>=N?(z=h,$=g,q=T,J=w,h>=0?(M=m,C=f,k=_,G=v,le=y,V=E,ue=L,j=S):(M=f,C=m,k=v,G=_,le=E,V=y,ue=S,j=L)):(z=m,$=_,q=y,J=L,m>=0?(M=f,C=h,k=v,G=g,le=E,V=T,ue=S,j=w):(M=h,C=f,k=g,G=v,le=T,V=E,ue=w,j=S)),z===0)return null;const K=M/z,Z=C/z,U=1/z,ie=k-K*$,De=G-Z*$,re=le-K*q,ge=V-Z*q,Me=ue-K*J,Fe=j-Z*J,ve=Me*ge-Fe*re,Ve=ie*Fe-De*Me,Mt=re*De-ge*ie;if(o){if(ve<0||Ve<0||Mt<0)return null}else if((ve<0||Ve<0||Mt<0)&&(ve>0||Ve>0||Mt>0))return null;const et=ve+Ve+Mt;if(et===0)return null;const Tt=U*(ve*$+Ve*q+Mt*J);return(et>0?Tt<0:Tt>0)?null:this.at(Tt/et,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cC extends ko{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=Iy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hx=new Xt,Ss=new rS,Eu=new _c,px=new se,Tu=new se,wu=new se,Au=new se,Hf=new se,Ru=new se,mx=new se,Cu=new se;class Mi extends Cn{constructor(e=new Ei,t=new cC){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){Ru.set(0,0,0);for(let f=0,h=l.length;f<h;f++){const m=d[f],v=l[f];m!==0&&(Hf.fromBufferAttribute(v,e),u?Ru.addScaledVector(Hf,m):Ru.addScaledVector(Hf.sub(t),m))}t.add(Ru)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Eu.copy(r.boundingSphere),Eu.applyMatrix4(l),Ss.copy(e.ray).recast(e.near),!(Eu.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Eu,px)===null||Ss.origin.distanceToSquared(px)>(e.far-e.near)**2))&&(hx.copy(l).invert(),Ss.copy(e.ray).applyMatrix4(hx),!(r.boundingBox!==null&&Ss.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,d=l.index,f=l.attributes.position,h=l.attributes.uv,m=l.attributes.uv1,v=l.attributes.normal,g=l.groups,_=l.drawRange;if(d!==null)if(Array.isArray(u))for(let E=0,T=g.length;E<T;E++){const y=g[E],S=u[y.materialIndex],w=Math.max(y.start,_.start),L=Math.min(d.count,Math.min(y.start+y.count,_.start+_.count));for(let b=w,D=L;b<D;b+=3){const N=d.getX(b),M=d.getX(b+1),C=d.getX(b+2);o=bu(this,S,e,r,h,m,v,N,M,C),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const E=Math.max(0,_.start),T=Math.min(d.count,_.start+_.count);for(let y=E,S=T;y<S;y+=3){const w=d.getX(y),L=d.getX(y+1),b=d.getX(y+2);o=bu(this,u,e,r,h,m,v,w,L,b),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(u))for(let E=0,T=g.length;E<T;E++){const y=g[E],S=u[y.materialIndex],w=Math.max(y.start,_.start),L=Math.min(f.count,Math.min(y.start+y.count,_.start+_.count));for(let b=w,D=L;b<D;b+=3){const N=b,M=b+1,C=b+2;o=bu(this,S,e,r,h,m,v,N,M,C),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const E=Math.max(0,_.start),T=Math.min(f.count,_.start+_.count);for(let y=E,S=T;y<S;y+=3){const w=y,L=y+1,b=y+2;o=bu(this,u,e,r,h,m,v,w,L,b),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function dC(n,e,t,r,o,l,u,d){let f;if(e.side===Jn?f=r.intersectTriangle(u,l,o,!0,d):f=r.intersectTriangle(o,l,u,e.side===Rs,d),f===null)return null;Cu.copy(d),Cu.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Cu);return h<t.near||h>t.far?null:{distance:h,point:Cu.clone(),object:n}}function bu(n,e,t,r,o,l,u,d,f,h){n.getVertexPosition(d,Tu),n.getVertexPosition(f,wu),n.getVertexPosition(h,Au);const m=dC(n,e,t,r,Tu,wu,Au,mx);if(m){const v=new se;Ui.getBarycoord(mx,Tu,wu,Au,v),o&&(m.uv=Ui.getInterpolatedAttribute(o,d,f,h,v,new ft)),l&&(m.uv1=Ui.getInterpolatedAttribute(l,d,f,h,v,new ft)),u&&(m.normal=Ui.getInterpolatedAttribute(u,d,f,h,v,new se),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const g={a:d,b:f,c:h,normal:new se,materialIndex:0};Ui.getNormal(Tu,wu,Au,g.normal),m.face=g,m.barycoord=v}return m}class fC extends Gn{constructor(e=null,t=1,r=1,o,l,u,d,f,h=Rn,m=Rn,v,g){super(null,u,d,f,h,m,o,l,v,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ms=new _c,hC=new ft(.5,.5),Pu=new se;class ja{constructor(e=new $r,t=new $r,r=new $r,o=new $r,l=new $r,u=new $r){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Fi,r=!1){const o=this.planes,l=e.elements,u=l[0],d=l[1],f=l[2],h=l[3],m=l[4],v=l[5],g=l[6],_=l[7],E=l[8],T=l[9],y=l[10],S=l[11],w=l[12],L=l[13],b=l[14],D=l[15];if(o[0].setComponents(h-u,_-m,S-E,D-w).normalize(),o[1].setComponents(h+u,_+m,S+E,D+w).normalize(),o[2].setComponents(h+d,_+v,S+T,D+L).normalize(),o[3].setComponents(h-d,_-v,S-T,D-L).normalize(),r)o[4].setComponents(f,g,y,b).normalize(),o[5].setComponents(h-f,_-g,S-y,D-b).normalize();else if(o[4].setComponents(h-f,_-g,S-y,D-b).normalize(),t===Fi)o[5].setComponents(h+f,_+g,S+y,D+b).normalize();else if(t===Xa)o[5].setComponents(f,g,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);const t=hC.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Pu.x=o.normal.x>0?e.max.x:e.min.x,Pu.y=o.normal.y>0?e.max.y:e.min.y,Pu.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Pu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const gx=new Xt;class Gp{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];gx.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new ja),r[o].setFromProjectionMatrix(gx,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new ja),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Gp().copy(this)}}class pC extends ko{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const vx=new Xt,Zh=new rS,Lu=new _c,Du=new se;class mC extends Cn{constructor(e=new Ei,t=new pC){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Lu.copy(r.boundingSphere),Lu.applyMatrix4(o),Lu.radius+=l,e.ray.intersectsSphere(Lu)===!1)return;vx.copy(o).invert(),Zh.copy(e.ray).applyMatrix4(vx);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,h=r.index,v=r.attributes.position;if(h!==null){const g=Math.max(0,u.start),_=Math.min(h.count,u.start+u.count);for(let E=g,T=_;E<T;E++){const y=h.getX(E);Du.fromBufferAttribute(v,y),xx(Du,y,f,o,e,t,this)}}else{const g=Math.max(0,u.start),_=Math.min(v.count,u.start+u.count);for(let E=g,T=_;E<T;E++)Du.fromBufferAttribute(v,E),xx(Du,E,f,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function xx(n,e,t,r,o,l,u){const d=Zh.distanceSqToPoint(n);if(d<t){const f=new se;Zh.closestPointToPoint(n,f),f.applyMatrix4(r);const h=o.ray.origin.distanceTo(f);if(h<o.near||h>o.far)return;l.push({distance:h,distanceToRay:Math.sqrt(d),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class sS extends Gn{constructor(e=[],t=Po,r,o,l,u,d,f,h,m){super(e,t,r,o,l,u,d,f,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Do extends Gn{constructor(e,t,r=er,o,l,u,d=Rn,f=Rn,h,m=ts,v=1){if(m!==ts&&m!==Jr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:v};super(g,o,l,u,d,f,m,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class oS extends Do{constructor(e,t=er,r=Po,o,l,u=Rn,d=Rn,f,h=ts){const m={width:e,height:e,depth:1},v=[m,m,m,m,m,m];super(e,e,t,r,o,l,u,d,f,h),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class aS extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class tl extends Ei{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const f=[],h=[],m=[],v=[];let g=0,_=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,o,u,2),E("x","z","y",1,-1,e,r,-t,o,u,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(f),this.setAttribute("position",new Tn(h,3)),this.setAttribute("normal",new Tn(m,3)),this.setAttribute("uv",new Tn(v,2));function E(T,y,S,w,L,b,D,N,M,C,z){const k=b/M,G=D/C,$=b/2,le=D/2,V=N/2,q=M+1,ue=C+1;let j=0,J=0;const K=new se;for(let Z=0;Z<ue;Z++){const U=Z*G-le;for(let ie=0;ie<q;ie++){const De=ie*k-$;K[T]=De*w,K[y]=U*L,K[S]=V,h.push(K.x,K.y,K.z),K[T]=0,K[y]=0,K[S]=N>0?1:-1,m.push(K.x,K.y,K.z),v.push(ie/M),v.push(1-Z/C),j+=1}}for(let Z=0;Z<C;Z++)for(let U=0;U<M;U++){const ie=g+U+q*Z,De=g+U+q*(Z+1),re=g+(U+1)+q*(Z+1),ge=g+(U+1)+q*Z;f.push(ie,De,ge),f.push(De,re,ge),J+=6}d.addGroup(_,J,z),_+=J,g+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Wp extends Ei{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,d=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:f};const h=this;o=Math.floor(o),l=Math.floor(l);const m=[],v=[],g=[],_=[];let E=0;const T=[],y=r/2;let S=0;w(),u===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(m),this.setAttribute("position",new Tn(v,3)),this.setAttribute("normal",new Tn(g,3)),this.setAttribute("uv",new Tn(_,2));function w(){const b=new se,D=new se;let N=0;const M=(t-e)/r;for(let C=0;C<=l;C++){const z=[],k=C/l,G=k*(t-e)+e;for(let $=0;$<=o;$++){const le=$/o,V=le*f+d,q=Math.sin(V),ue=Math.cos(V);D.x=G*q,D.y=-k*r+y,D.z=G*ue,v.push(D.x,D.y,D.z),b.set(q,M,ue).normalize(),g.push(b.x,b.y,b.z),_.push(le,1-k),z.push(E++)}T.push(z)}for(let C=0;C<o;C++)for(let z=0;z<l;z++){const k=T[z][C],G=T[z+1][C],$=T[z+1][C+1],le=T[z][C+1];(e>0||z!==0)&&(m.push(k,G,le),N+=3),(t>0||z!==l-1)&&(m.push(G,$,le),N+=3)}h.addGroup(S,N,0),S+=N}function L(b){const D=E,N=new ft,M=new se;let C=0;const z=b===!0?e:t,k=b===!0?1:-1;for(let $=1;$<=o;$++)v.push(0,y*k,0),g.push(0,k,0),_.push(.5,.5),E++;const G=E;for(let $=0;$<=o;$++){const V=$/o*f+d,q=Math.cos(V),ue=Math.sin(V);M.x=z*ue,M.y=y*k,M.z=z*q,v.push(M.x,M.y,M.z),g.push(0,k,0),N.x=q*.5+.5,N.y=ue*.5*k+.5,_.push(N.x,N.y),E++}for(let $=0;$<o;$++){const le=D+$,V=G+$;b===!0?m.push(V,V+1,le):m.push(V+1,V,le),C+=3}h.addGroup(S,C,b===!0?1:2),S+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xp extends Ei{constructor(e=[],t=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:o};const l=[],u=[];d(o),h(r),m(),this.setAttribute("position",new Tn(l,3)),this.setAttribute("normal",new Tn(l.slice(),3)),this.setAttribute("uv",new Tn(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function d(w){const L=new se,b=new se,D=new se;for(let N=0;N<t.length;N+=3)_(t[N+0],L),_(t[N+1],b),_(t[N+2],D),f(L,b,D,w)}function f(w,L,b,D){const N=D+1,M=[];for(let C=0;C<=N;C++){M[C]=[];const z=w.clone().lerp(b,C/N),k=L.clone().lerp(b,C/N),G=N-C;for(let $=0;$<=G;$++)$===0&&C===N?M[C][$]=z:M[C][$]=z.clone().lerp(k,$/G)}for(let C=0;C<N;C++)for(let z=0;z<2*(N-C)-1;z++){const k=Math.floor(z/2);z%2===0?(g(M[C][k+1]),g(M[C+1][k]),g(M[C][k])):(g(M[C][k+1]),g(M[C+1][k+1]),g(M[C+1][k]))}}function h(w){const L=new se;for(let b=0;b<l.length;b+=3)L.x=l[b+0],L.y=l[b+1],L.z=l[b+2],L.normalize().multiplyScalar(w),l[b+0]=L.x,l[b+1]=L.y,l[b+2]=L.z}function m(){const w=new se;for(let L=0;L<l.length;L+=3){w.x=l[L+0],w.y=l[L+1],w.z=l[L+2];const b=y(w)/2/Math.PI+.5,D=S(w)/Math.PI+.5;u.push(b,1-D)}E(),v()}function v(){for(let w=0;w<u.length;w+=6){const L=u[w+0],b=u[w+2],D=u[w+4],N=Math.max(L,b,D),M=Math.min(L,b,D);N>.9&&M<.1&&(L<.2&&(u[w+0]+=1),b<.2&&(u[w+2]+=1),D<.2&&(u[w+4]+=1))}}function g(w){l.push(w.x,w.y,w.z)}function _(w,L){const b=w*3;L.x=e[b+0],L.y=e[b+1],L.z=e[b+2]}function E(){const w=new se,L=new se,b=new se,D=new se,N=new ft,M=new ft,C=new ft;for(let z=0,k=0;z<l.length;z+=9,k+=6){w.set(l[z+0],l[z+1],l[z+2]),L.set(l[z+3],l[z+4],l[z+5]),b.set(l[z+6],l[z+7],l[z+8]),N.set(u[k+0],u[k+1]),M.set(u[k+2],u[k+3]),C.set(u[k+4],u[k+5]),D.copy(w).add(L).add(b).divideScalar(3);const G=y(D);T(N,k+0,w,G),T(M,k+2,L,G),T(C,k+4,b,G)}}function T(w,L,b,D){D<0&&w.x===1&&(u[L]=w.x-1),b.x===0&&b.z===0&&(u[L]=D/2/Math.PI+.5)}function y(w){return Math.atan2(w.z,-w.x)}function S(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xp(e.vertices,e.indices,e.radius,e.detail)}}class jp extends Xp{constructor(e=1,t=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jp(e.radius,e.detail)}}class nl extends Ei{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(r),f=Math.floor(o),h=d+1,m=f+1,v=e/d,g=t/f,_=[],E=[],T=[],y=[];for(let S=0;S<m;S++){const w=S*g-u;for(let L=0;L<h;L++){const b=L*v-l;E.push(b,-w,0),T.push(0,0,1),y.push(L/d),y.push(1-S/f)}}for(let S=0;S<f;S++)for(let w=0;w<d;w++){const L=w+h*S,b=w+h*(S+1),D=w+1+h*(S+1),N=w+1+h*S;_.push(L,b,N),_.push(b,D,N)}this.setIndex(_),this.setAttribute("position",new Tn(E,3)),this.setAttribute("normal",new Tn(T,3)),this.setAttribute("uv",new Tn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Yp extends Ei{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2,u=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l,thetaStart:u,thetaLength:d},r=Math.floor(r),o=Math.floor(o);const f=[],h=[],m=[],v=[],g=new se,_=new se,E=new se;for(let T=0;T<=r;T++){const y=u+T/r*d;for(let S=0;S<=o;S++){const w=S/o*l;_.x=(e+t*Math.cos(y))*Math.cos(w),_.y=(e+t*Math.cos(y))*Math.sin(w),_.z=t*Math.sin(y),h.push(_.x,_.y,_.z),g.x=e*Math.cos(w),g.y=e*Math.sin(w),E.subVectors(_,g).normalize(),m.push(E.x,E.y,E.z),v.push(S/o),v.push(T/r)}}for(let T=1;T<=r;T++)for(let y=1;y<=o;y++){const S=(o+1)*T+y-1,w=(o+1)*(T-1)+y-1,L=(o+1)*(T-1)+y,b=(o+1)*T+y;f.push(S,w,b),f.push(w,L,b)}this.setIndex(f),this.setAttribute("position",new Tn(h,3)),this.setAttribute("normal",new Tn(m,3)),this.setAttribute("uv",new Tn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function No(n){const e={};for(const t in n){e[t]={};for(const r in n[t]){const o=n[t][r];if(_x(o))o.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(_x(o[0])){const l=[];for(let u=0,d=o.length;u<d;u++)l[u]=o[u].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function Hn(n){const e={};for(let t=0;t<n.length;t++){const r=No(n[t]);for(const o in r)e[o]=r[o]}return e}function _x(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gC(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lS(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const vC={clone:No,merge:Hn};var xC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_C=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tr extends ko{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xC,this.fragmentShader=_C,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=No(e.uniforms),this.uniformsGroups=gC(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new ct().setHex(o.value);break;case"v2":this.uniforms[r].value=new ft().fromArray(o.value);break;case"v3":this.uniforms[r].value=new se().fromArray(o.value);break;case"v4":this.uniforms[r].value=new Kt().fromArray(o.value);break;case"m3":this.uniforms[r].value=new ut().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Xt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class yC extends Tr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jh extends ko{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qh,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class SC extends Jh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return To('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){To('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class MC extends ko{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=CR,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class EC extends ko{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class qp extends Cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Gf=new Xt,yx=new se,Sx=new se;class uS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;yx.setFromMatrixPosition(e.matrixWorld),t.position.copy(yx),Sx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){Gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(Gf,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,u=o?o.z/l.x:1,d=o?o.w/l.y:1,f=o?o.x/l.x:0,h=o?o.y/l.y:0;e.coordinateSystem===Xa||e.reversedDepth?t.set(.5*u,0,0,.5*u+f,0,.5*d,0,.5*d+h,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+f,0,.5*d,0,.5*d+h,0,0,.5,.5,0,0,0,1),t.multiply(Gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Nu=new se,Iu=new Oo,ji=new se;class cS extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nu,Iu,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nu,Iu,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Nu,Iu,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nu,Iu,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Yr=new se,Mx=new ft,Ex=new ft;class ai extends cS{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$h*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $h*2*Math.atan(Math.tan(Sf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z),Yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z)}getViewSize(e,t){return this.getViewBounds(e,Mx,Ex),t.subVectors(Ex,Mx)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sf*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,h=u.fullHeight;l+=u.offsetX*o/f,t-=u.offsetY*r/h,o*=u.width/f,r*=u.height/h}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class TC extends uS{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0}}class Tx extends qp{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new TC}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class $p extends cS{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,u=l+h*this.view.width,d-=m*this.view.offsetY,f=d-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class wC extends uS{constructor(){super(new $p(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wx extends qp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new wC}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class AC extends qp{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const ho=-90,po=1;class Qh extends Cn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ai(ho,po,e,t);o.layers=this.layers,this.add(o);const l=new ai(ho,po,e,t);l.layers=this.layers,this.add(l);const u=new ai(ho,po,e,t);u.layers=this.layers,this.add(u);const d=new ai(ho,po,e,t);d.layers=this.layers,this.add(d);const f=new ai(ho,po,e,t);f.layers=this.layers,this.add(f);const h=new ai(ho,po,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,d,f]=t;for(const h of t)this.remove(h);if(e===Fi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Xa)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,f,h,m]=this.children,v=e.getRenderTarget(),g=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,3,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,4,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),r.texture.mipmapsAutoUpdate=T,e.setRenderTarget(r,5,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(v,g,_),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class RC extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class dS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,lt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ax(n,e,t,r){const o=CC(r);switch(t){case jy:return n*e;case qy:return n*e/o.components*o.byteLength;case kp:return n*e/o.components*o.byteLength;case Cs:return n*e*2/o.components*o.byteLength;case Bp:return n*e*2/o.components*o.byteLength;case Yy:return n*e*3/o.components*o.byteLength;case Ki:return n*e*4/o.components*o.byteLength;case zp:return n*e*4/o.components*o.byteLength;case Hu:case Gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wu:case Xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _h:case Sh:return Math.max(n,16)*Math.max(e,8)/4;case xh:case yh:return Math.max(n,8)*Math.max(e,8)/2;case Mh:case Eh:case wh:case Ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Th:case ic:case Rh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hh:case Gh:case Wh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xh:case jh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case rc:case Yh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function CC(n){switch(n){case li:case Hy:return{byteLength:1,components:1};case Wa:case Gy:case tr:return{byteLength:2,components:1};case Fp:case Op:return{byteLength:2,components:4};case er:case Up:case $i:return{byteLength:4,components:1};case Wy:case Xy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Np}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Np);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fS(){let n=null,e=!1,t=null,r=null;function o(l,u){r=n.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&n!==null&&(r=n.requestAnimationFrame(o),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){n=l}}}function bC(n){const e=new WeakMap;function t(d,f){const h=d.array,m=d.usage,v=h.byteLength,g=n.createBuffer();n.bindBuffer(f,g),n.bufferData(f,h,m),d.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=n.HALF_FLOAT;else if(h instanceof Uint16Array)d.isFloat16BufferAttribute?_=n.HALF_FLOAT:_=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:d.version,size:v}}function r(d,f,h){const m=f.array,v=f.updateRanges;if(n.bindBuffer(h,d),v.length===0)n.bufferSubData(h,0,m);else{v.sort((_,E)=>_.start-E.start);let g=0;for(let _=1;_<v.length;_++){const E=v[g],T=v[_];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++g,v[g]=T)}v.length=g+1;for(let _=0,E=v.length;_<E;_++){const T=v[_];n.bufferSubData(h,T.start*m.BYTES_PER_ELEMENT,m,T.start,T.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=e.get(d);f&&(n.deleteBuffer(f.buffer),e.delete(d))}function u(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const m=e.get(d);(!m||m.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const h=e.get(d);if(h===void 0)e.set(d,t(d,f));else if(h.version<d.version){if(h.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,d,f),h.version=d.version}}return{get:o,remove:l,update:u}}var PC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,LC=`#ifdef USE_ALPHAHASH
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
#endif`,DC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,UC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,FC=`#ifdef USE_AOMAP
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
#endif`,OC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kC=`#ifdef USE_BATCHING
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
#endif`,BC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,GC=`#ifdef USE_IRIDESCENCE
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
#endif`,WC=`#ifdef USE_BUMPMAP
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
#endif`,XC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,YC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$C=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,KC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ZC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,JC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,QC=`#define PI 3.141592653589793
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
} // validated`,eb=`vec3 transformedNormal = objectNormal;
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
#endif`,tb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ib=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sb="gl_FragColor = linearToOutputTexel( gl_FragColor );",ob=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ab=`#ifdef USE_ENVMAP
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
#endif`,lb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ub=`#ifdef USE_ENVMAP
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
#endif`,cb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,db=`#ifdef USE_ENVMAP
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
#endif`,fb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gb=`#ifdef USE_GRADIENTMAP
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
}`,vb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sb=`#ifdef USE_ENVMAP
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
#endif`,Mb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ab=`PhysicalMaterial material;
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
#endif`,Rb=`uniform sampler2D dfgLUT;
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
}`,Cb=`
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
#endif`,bb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ib=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ob=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bb=`#if defined( USE_POINTS_UV )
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
#endif`,zb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xb=`#ifdef USE_MORPHTARGETS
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
#endif`,jb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jb=`#ifdef USE_NORMALMAP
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
#endif`,Qb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p2=`float getShadowMask() {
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
}`,m2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g2=`#ifdef USE_SKINNING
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
#endif`,v2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x2=`#ifdef USE_SKINNING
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
#endif`,_2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E2=`#ifdef USE_TRANSMISSION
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
#endif`,T2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const b2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P2=`uniform sampler2D t2D;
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
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D2=`uniform float backgroundBlurriness;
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
}`,N2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U2=`#include <common>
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
}`,F2=`#if DEPTH_PACKING == 3200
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
}`,O2=`#define DISTANCE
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
}`,k2=`#define DISTANCE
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
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`uniform float scale;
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
}`,H2=`uniform vec3 diffuse;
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
}`,G2=`#include <common>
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
}`,W2=`uniform vec3 diffuse;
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
}`,X2=`#define LAMBERT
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
}`,j2=`#define LAMBERT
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
}`,Y2=`#define MATCAP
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
}`,q2=`#define MATCAP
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
}`,$2=`#define NORMAL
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
}`,K2=`#define NORMAL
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
}`,Z2=`#define PHONG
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
}`,J2=`#define PHONG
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
}`,Q2=`#define STANDARD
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
}`,e3=`#define STANDARD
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
}`,t3=`#define TOON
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
}`,n3=`#define TOON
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
}`,i3=`uniform float size;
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
}`,r3=`uniform vec3 diffuse;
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
}`,s3=`#include <common>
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
}`,o3=`uniform vec3 color;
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
}`,a3=`uniform float rotation;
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
}`,l3=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:PC,alphahash_pars_fragment:LC,alphamap_fragment:DC,alphamap_pars_fragment:NC,alphatest_fragment:IC,alphatest_pars_fragment:UC,aomap_fragment:FC,aomap_pars_fragment:OC,batching_pars_vertex:kC,batching_vertex:BC,begin_vertex:zC,beginnormal_vertex:VC,bsdfs:HC,iridescence_fragment:GC,bumpmap_pars_fragment:WC,clipping_planes_fragment:XC,clipping_planes_pars_fragment:jC,clipping_planes_pars_vertex:YC,clipping_planes_vertex:qC,color_fragment:$C,color_pars_fragment:KC,color_pars_vertex:ZC,color_vertex:JC,common:QC,defaultnormal_vertex:eb,displacementmap_pars_vertex:tb,displacementmap_vertex:nb,emissivemap_fragment:ib,emissivemap_pars_fragment:rb,colorspace_fragment:sb,colorspace_pars_fragment:ob,envmap_fragment:ab,envmap_common_pars_fragment:lb,envmap_pars_fragment:ub,envmap_pars_vertex:cb,envmap_physical_pars_fragment:Sb,envmap_vertex:db,fog_vertex:fb,fog_pars_vertex:hb,fog_fragment:pb,fog_pars_fragment:mb,gradientmap_pars_fragment:gb,lightmap_pars_fragment:vb,lights_lambert_fragment:xb,lights_lambert_pars_fragment:_b,lights_pars_begin:yb,lights_toon_fragment:Mb,lights_toon_pars_fragment:Eb,lights_phong_fragment:Tb,lights_phong_pars_fragment:wb,lights_physical_fragment:Ab,lights_physical_pars_fragment:Rb,lights_fragment_begin:Cb,lights_fragment_maps:bb,lights_fragment_end:Pb,lightprobes_pars_fragment:Lb,logdepthbuf_fragment:Db,logdepthbuf_pars_fragment:Nb,logdepthbuf_pars_vertex:Ib,logdepthbuf_vertex:Ub,map_fragment:Fb,map_pars_fragment:Ob,map_particle_fragment:kb,map_particle_pars_fragment:Bb,metalnessmap_fragment:zb,metalnessmap_pars_fragment:Vb,morphinstance_vertex:Hb,morphcolor_vertex:Gb,morphnormal_vertex:Wb,morphtarget_pars_vertex:Xb,morphtarget_vertex:jb,normal_fragment_begin:Yb,normal_fragment_maps:qb,normal_pars_fragment:$b,normal_pars_vertex:Kb,normal_vertex:Zb,normalmap_pars_fragment:Jb,clearcoat_normal_fragment_begin:Qb,clearcoat_normal_fragment_maps:e2,clearcoat_pars_fragment:t2,iridescence_pars_fragment:n2,opaque_fragment:i2,packing:r2,premultiplied_alpha_fragment:s2,project_vertex:o2,dithering_fragment:a2,dithering_pars_fragment:l2,roughnessmap_fragment:u2,roughnessmap_pars_fragment:c2,shadowmap_pars_fragment:d2,shadowmap_pars_vertex:f2,shadowmap_vertex:h2,shadowmask_pars_fragment:p2,skinbase_vertex:m2,skinning_pars_vertex:g2,skinning_vertex:v2,skinnormal_vertex:x2,specularmap_fragment:_2,specularmap_pars_fragment:y2,tonemapping_fragment:S2,tonemapping_pars_fragment:M2,transmission_fragment:E2,transmission_pars_fragment:T2,uv_pars_fragment:w2,uv_pars_vertex:A2,uv_vertex:R2,worldpos_vertex:C2,background_vert:b2,background_frag:P2,backgroundCube_vert:L2,backgroundCube_frag:D2,cube_vert:N2,cube_frag:I2,depth_vert:U2,depth_frag:F2,distance_vert:O2,distance_frag:k2,equirect_vert:B2,equirect_frag:z2,linedashed_vert:V2,linedashed_frag:H2,meshbasic_vert:G2,meshbasic_frag:W2,meshlambert_vert:X2,meshlambert_frag:j2,meshmatcap_vert:Y2,meshmatcap_frag:q2,meshnormal_vert:$2,meshnormal_frag:K2,meshphong_vert:Z2,meshphong_frag:J2,meshphysical_vert:Q2,meshphysical_frag:e3,meshtoon_vert:t3,meshtoon_frag:n3,points_vert:i3,points_frag:r3,shadow_vert:s3,shadow_frag:o3,sprite_vert:a3,sprite_frag:l3},Be={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},qi={basic:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Hn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Hn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new ct(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Hn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Hn([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Hn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Hn([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Hn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Hn([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Hn([Be.common,Be.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Hn([Be.lights,Be.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};qi.physical={uniforms:Hn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Uu={r:0,b:0,g:0},u3=new Xt,hS=new ut;hS.set(-1,0,0,0,1,0,0,0,1);function c3(n,e,t,r,o,l){const u=new ct(0);let d=o===!0?0:1,f,h,m=null,v=0,g=null;function _(w){let L=w.isScene===!0?w.background:null;if(L&&L.isTexture){const b=w.backgroundBlurriness>0;L=e.get(L,b)}return L}function E(w){let L=!1;const b=_(w);b===null?y(u,d):b&&b.isColor&&(y(b,1),L=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?t.buffers.color.setClear(0,0,0,1,l):D==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(n.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(w,L){const b=_(L);b&&b.isCubeTexture?(h===void 0&&(h=new Mi(new tl(1,1,1),new Tr({name:"BackgroundCubeMaterial",uniforms:No(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,N,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=b,h.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(u3.makeRotationFromEuler(L.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(hS),h.material.toneMapped=St.getTransfer(b.colorSpace)!==Lt,(m!==b||v!==b.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,m=b,v=b.version,g=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(f===void 0&&(f=new Mi(new nl(2,2),new Tr({name:"BackgroundMaterial",uniforms:No(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=b,f.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,f.material.toneMapped=St.getTransfer(b.colorSpace)!==Lt,b.matrixAutoUpdate===!0&&b.updateMatrix(),f.material.uniforms.uvTransform.value.copy(b.matrix),(m!==b||v!==b.version||g!==n.toneMapping)&&(f.material.needsUpdate=!0,m=b,v=b.version,g=n.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null))}function y(w,L){w.getRGB(Uu,lS(n)),t.buffers.color.setClear(Uu.r,Uu.g,Uu.b,L,l)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return u},setClearColor:function(w,L=1){u.set(w),d=L,y(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(w){d=w,y(u,d)},render:E,addToRenderList:T,dispose:S}}function d3(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},o=g(null);let l=o,u=!1;function d(G,$,le,V,q){let ue=!1;const j=v(G,V,le,$);l!==j&&(l=j,h(l.object)),ue=_(G,V,le,q),ue&&E(G,V,le,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(ue||u)&&(u=!1,b(G,$,le,V),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function f(){return n.createVertexArray()}function h(G){return n.bindVertexArray(G)}function m(G){return n.deleteVertexArray(G)}function v(G,$,le,V){const q=V.wireframe===!0;let ue=r[$.id];ue===void 0&&(ue={},r[$.id]=ue);const j=G.isInstancedMesh===!0?G.id:0;let J=ue[j];J===void 0&&(J={},ue[j]=J);let K=J[le.id];K===void 0&&(K={},J[le.id]=K);let Z=K[q];return Z===void 0&&(Z=g(f()),K[q]=Z),Z}function g(G){const $=[],le=[],V=[];for(let q=0;q<t;q++)$[q]=0,le[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:le,attributeDivisors:V,object:G,attributes:{},index:null}}function _(G,$,le,V){const q=l.attributes,ue=$.attributes;let j=0;const J=le.getAttributes();for(const K in J)if(J[K].location>=0){const U=q[K];let ie=ue[K];if(ie===void 0&&(K==="instanceMatrix"&&G.instanceMatrix&&(ie=G.instanceMatrix),K==="instanceColor"&&G.instanceColor&&(ie=G.instanceColor)),U===void 0||U.attribute!==ie||ie&&U.data!==ie.data)return!0;j++}return l.attributesNum!==j||l.index!==V}function E(G,$,le,V){const q={},ue=$.attributes;let j=0;const J=le.getAttributes();for(const K in J)if(J[K].location>=0){let U=ue[K];U===void 0&&(K==="instanceMatrix"&&G.instanceMatrix&&(U=G.instanceMatrix),K==="instanceColor"&&G.instanceColor&&(U=G.instanceColor));const ie={};ie.attribute=U,U&&U.data&&(ie.data=U.data),q[K]=ie,j++}l.attributes=q,l.attributesNum=j,l.index=V}function T(){const G=l.newAttributes;for(let $=0,le=G.length;$<le;$++)G[$]=0}function y(G){S(G,0)}function S(G,$){const le=l.newAttributes,V=l.enabledAttributes,q=l.attributeDivisors;le[G]=1,V[G]===0&&(n.enableVertexAttribArray(G),V[G]=1),q[G]!==$&&(n.vertexAttribDivisor(G,$),q[G]=$)}function w(){const G=l.newAttributes,$=l.enabledAttributes;for(let le=0,V=$.length;le<V;le++)$[le]!==G[le]&&(n.disableVertexAttribArray(le),$[le]=0)}function L(G,$,le,V,q,ue,j){j===!0?n.vertexAttribIPointer(G,$,le,q,ue):n.vertexAttribPointer(G,$,le,V,q,ue)}function b(G,$,le,V){T();const q=V.attributes,ue=le.getAttributes(),j=$.defaultAttributeValues;for(const J in ue){const K=ue[J];if(K.location>=0){let Z=q[J];if(Z===void 0&&(J==="instanceMatrix"&&G.instanceMatrix&&(Z=G.instanceMatrix),J==="instanceColor"&&G.instanceColor&&(Z=G.instanceColor)),Z!==void 0){const U=Z.normalized,ie=Z.itemSize,De=e.get(Z);if(De===void 0)continue;const re=De.buffer,ge=De.type,Me=De.bytesPerElement,Fe=ge===n.INT||ge===n.UNSIGNED_INT||Z.gpuType===Up;if(Z.isInterleavedBufferAttribute){const ve=Z.data,Ve=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Mt=Z.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let et=0;et<K.locationSize;et++)S(K.location+et,ve.meshPerAttribute);G.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let et=0;et<K.locationSize;et++)y(K.location+et);n.bindBuffer(n.ARRAY_BUFFER,re);for(let et=0;et<K.locationSize;et++)L(K.location+et,ie/K.locationSize,ge,U,Ve*Me,(Mt+ie/K.locationSize*et)*Me,Fe)}else{if(Z.isInstancedBufferAttribute){for(let ve=0;ve<K.locationSize;ve++)S(K.location+ve,Z.meshPerAttribute);G.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ve=0;ve<K.locationSize;ve++)y(K.location+ve);n.bindBuffer(n.ARRAY_BUFFER,re);for(let ve=0;ve<K.locationSize;ve++)L(K.location+ve,ie/K.locationSize,ge,U,ie*Me,ie/K.locationSize*ve*Me,Fe)}}else if(j!==void 0){const U=j[J];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(K.location,U);break;case 3:n.vertexAttrib3fv(K.location,U);break;case 4:n.vertexAttrib4fv(K.location,U);break;default:n.vertexAttrib1fv(K.location,U)}}}}w()}function D(){z();for(const G in r){const $=r[G];for(const le in $){const V=$[le];for(const q in V){const ue=V[q];for(const j in ue)m(ue[j].object),delete ue[j];delete V[q]}}delete r[G]}}function N(G){if(r[G.id]===void 0)return;const $=r[G.id];for(const le in $){const V=$[le];for(const q in V){const ue=V[q];for(const j in ue)m(ue[j].object),delete ue[j];delete V[q]}}delete r[G.id]}function M(G){for(const $ in r){const le=r[$];for(const V in le){const q=le[V];if(q[G.id]===void 0)continue;const ue=q[G.id];for(const j in ue)m(ue[j].object),delete ue[j];delete q[G.id]}}}function C(G){for(const $ in r){const le=r[$],V=G.isInstancedMesh===!0?G.id:0,q=le[V];if(q!==void 0){for(const ue in q){const j=q[ue];for(const J in j)m(j[J].object),delete j[J];delete q[ue]}delete le[V],Object.keys(le).length===0&&delete r[$]}}}function z(){k(),u=!0,l!==o&&(l=o,h(l.object))}function k(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:z,resetDefaultState:k,dispose:D,releaseStatesOfGeometry:N,releaseStatesOfObject:C,releaseStatesOfProgram:M,initAttributes:T,enableAttribute:y,disableUnusedAttributes:w}}function f3(n,e,t){let r;function o(f){r=f}function l(f,h){n.drawArrays(r,f,h),t.update(h,r,1)}function u(f,h,m){m!==0&&(n.drawArraysInstanced(r,f,h,m),t.update(h,r,m))}function d(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,h,0,m);let g=0;for(let _=0;_<m;_++)g+=h[_];t.update(g,r,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function h3(n,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(M){return!(M!==Ki&&r.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(M){const C=M===tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==li&&M!==$i&&!C&&r.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function f(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=f(h);m!==h&&(lt("WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const v=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&v===!1;t.reversedDepthBuffer===!0&&v===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&v===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),S=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),L=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),N=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:d,precision:h,logarithmicDepthBuffer:g,reversedDepthBuffer:v,maxTextures:_,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:w,maxVaryings:L,maxFragmentUniforms:b,maxSamples:D,samples:N}}function p3(n){const e=this;let t=null,r=0,o=!1,l=!1;const u=new $r,d=new ut,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){const _=v.length!==0||g||r!==0||o;return o=g,r=v.length,_},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,g){t=m(v,g,0)},this.setState=function(v,g,_){const E=v.clippingPlanes,T=v.clipIntersection,y=v.clipShadows,S=n.get(v);if(!o||E===null||E.length===0||l&&!y)l?m(null):h();else{const w=l?0:r,L=w*4;let b=S.clippingState||null;f.value=b,b=m(E,g,L,_);for(let D=0;D!==L;++D)b[D]=t[D];S.clippingState=b,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=w}};function h(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(v,g,_,E){const T=v!==null?v.length:0;let y=null;if(T!==0){if(y=f.value,E!==!0||y===null){const S=_+T*4,w=g.matrixWorldInverse;d.getNormalMatrix(w),(y===null||y.length<S)&&(y=new Float32Array(S));for(let L=0,b=_;L!==T;++L,b+=4)u.copy(v[L]).applyMatrix4(w,d),u.normal.toArray(y,b),y[b+3]=u.constant}f.value=y,f.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,y}}class Kp extends Qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new sS(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new tl(5,5,5),l=new Tr({name:"CubemapFromEquirect",uniforms:No(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Jn,blending:Mo});l.uniforms.tEquirect.value=t;const u=new Mi(o,l),d=t.minFilter;return t.minFilter===Zr&&(t.minFilter=Zn),new Qh(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const Rx=256,m3=3,g3=20,pS=256,mS=16,v3=3,x3=new se,_3=new ct;class lc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qh(1,10,null),this._boxMesh=new Mi(new tl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:u=256,position:d=x3}=l,f=this._renderer;this._setSize(u);const h=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);const v=f.autoClear,g=f.autoClearColor,_=f.autoClearDepth,E=f.autoClearStencil,T=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,T===null&&(e.background=f.getClearColor(_3));const y=new Qh(r,o,m);return y.position.copy(d),y.update(f,e),f.autoClear=v,f.autoClearColor=g,f.autoClearDepth=_,f.autoClearStencil=E,e.background=T,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Px(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rx,HR(e))}_fromTexture(e,t){e.mapping===Po||e.mapping===Ga?this._setSize(e.image.length===0?Rx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=Cx(e,!1,!1),r=Math.log2(e)-m3;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Cx(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Po||e.mapping===Ga?(this._cubemapMaterial===null&&(this._cubemapMaterial=Px()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=y3(),this._integrationMaterial=S3());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/mS);for(let u=0;u<=r;u++){const d=lc.lodToRoughness(u,r);if(u>r-v3)l.roughness.value=d,this._renderCube(e,u,this._integrationMaterial);else{const f=d>0?Math.log2(t)+.5*Math.log2(6/(pS*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=f,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=M3());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(l,0,r)}}function Cx(n,e,t){return new Kp(n,{minFilter:Zr,generateMipmaps:e,type:tr,colorSpace:sc,depthBuffer:t})}function il(n,e,t){return new Tr({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Jn,blending:Mo,depthTest:!1,depthWrite:!1})}function y3(){return il("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pS}u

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
	`)}function S3(){return il("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mS}},`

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
	`)}function M3(){return il("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g3}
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
	`)}function bx(){return il("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Px(){return il("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function E3(n){let e=new WeakMap,t=new WeakMap,r=null;function o(g,_=!1){return g==null?null:_?u(g):l(g)}function l(g){if(g&&g.isTexture){const _=g.mapping;if(_===vf||_===xf)if(e.has(g)){const E=e.get(g).texture;return d(E,g.mapping)}else{const E=g.image;if(E&&E.height>0){const T=new Kp(E.height);return T.fromEquirectangularTexture(n,g),e.set(g,T),g.addEventListener("dispose",h),d(T.texture,g.mapping)}else return null}}return g}function u(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const _=g.mapping,E=_===vf||_===xf,T=_===Po||_===Ga;if(E||T){let y=t.get(g);const S=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return r===null&&(r=new lc(n)),y=E?r.fromEquirectangular(g,y):r.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,t.set(g,y),y.texture;if(y!==void 0)return y.texture;{const w=g.image;return E&&w&&w.height>0||T&&w&&f(w)?(r===null&&(r=new lc(n)),y=E?r.fromEquirectangular(g):r.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,t.set(g,y),g.addEventListener("dispose",m),y.texture):null}}}return g}function d(g,_){return _===vf?g.mapping=Po:_===xf&&(g.mapping=Ga),g}function f(g){let _=0;const E=6;for(let T=0;T<E;T++)g[T]!==void 0&&_++;return _===E}function h(g){const _=g.target;_.removeEventListener("dispose",h);const E=e.get(_);E!==void 0&&(e.delete(_),E.dispose())}function m(g){const _=g.target;_.removeEventListener("dispose",m);const E=t.get(_);E!==void 0&&(t.delete(_),E.dispose())}function v(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:v}}function T3(n){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=n.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&To("WebGLRenderer: "+r+" extension not supported."),o}}}function w3(n,e,t,r){const o={},l=new WeakMap,u=new FinalizationRegistry(E=>delete o[E]);function d(E){f(E.target)}function f(E){E.index!==null&&e.remove(E.index);for(const y in E.attributes)e.remove(E.attributes[y]);E.removeEventListener("dispose",d),delete o[E.id],u.unregister(E);const T=l.get(E);T&&(e.remove(T),l.delete(E)),r.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function h(E,T){return o[T.id]!==void 0||(T.addEventListener("dispose",d),o[T.id]=new WeakRef(T),u.register(T,T.id,T),t.memory.geometries++),T}function m(E){const T=E.attributes;for(const y in T)e.update(T[y],n.ARRAY_BUFFER)}function v(E){const T=E.index,y=E.attributes.position;let S=0;if(y===void 0)return;const w=T!==null?T.array.length:y.array.length/3-1,L=y.count>=65535?iS:nS,b=new L(Math.ceil(w/3)*6,1),D=b.array;if(T!==null){const M=T.array;S=T.version;for(let C=0,z=0;C<w;C+=3){const k=M[C+0],G=M[C+1],$=M[C+2];D[z++]=k,D[z++]=G,D[z++]=G,D[z++]=$,D[z++]=$,D[z++]=k}}else{S=y.version;for(let M=0,C=0;M<w;M+=3){const z=M+0,k=M+1,G=M+2;D[C++]=z,D[C++]=k,D[C++]=k,D[C++]=G,D[C++]=G,D[C++]=z}}b.version=S;const N=l.get(E);N&&e.remove(N),l.set(E,b)}function g(E){const T=l.get(E);if(T){const y=E.index;y!==null&&T.version<y.version&&v(E)}else v(E);return l.get(E)}function _(){for(const E in o){const T=o[E].deref();T!==void 0&&f(T)}}return{get:h,update:m,getWireframeAttribute:g,dispose:_}}function A3(n,e,t){let r;function o(v){r=v}let l,u;function d(v){l=v.type,u=v.bytesPerElement}function f(v,g){n.drawElements(r,g,l,v*u),t.update(g,r,1)}function h(v,g,_){_!==0&&(n.drawElementsInstanced(r,g,l,v*u,_),t.update(g,r,_))}function m(v,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,l,v,0,_);let T=0;for(let y=0;y<_;y++)T+=g[y];t.update(T,r,1)}this.setMode=o,this.setIndex=d,this.render=f,this.renderInstances=h,this.renderMultiDraw=m}function R3(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=d*(l/3);break;case n.LINES:t.lines+=d*(l/2);break;case n.LINE_STRIP:t.lines+=d*(l-1);break;case n.LINE_LOOP:t.lines+=d*l;break;case n.POINTS:t.points+=d*l;break;default:bt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function C3(n,e,t){const r=new WeakMap,o=new Kt;function l(u,d,f){const h=u.morphTargetInfluences,m=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=m!==void 0?m.length:0;let g=r.get(d);if(g===void 0||g.count!==v){let k=function(){C.dispose(),r.delete(d),d.removeEventListener("dispose",k)};var _=k;g!==void 0&&g.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],w=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let b=0;E===!0&&(b=1),T===!0&&(b=2),y===!0&&(b=3);let D=d.attributes.position.count*b,N=1;D>e.maxTextureSize&&(N=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const M=new Float32Array(D*N*4*v),C=new Qy(M,D,N,v);C.type=$i,C.needsUpdate=!0;const z=b*4;for(let G=0;G<v;G++){const $=S[G],le=w[G],V=L[G],q=D*N*4*G;for(let ue=0;ue<$.count;ue++){const j=ue*z;E===!0&&(o.fromBufferAttribute($,ue),M[q+j+0]=o.x,M[q+j+1]=o.y,M[q+j+2]=o.z,M[q+j+3]=0),T===!0&&(o.fromBufferAttribute(le,ue),M[q+j+4]=o.x,M[q+j+5]=o.y,M[q+j+6]=o.z,M[q+j+7]=0),y===!0&&(o.fromBufferAttribute(V,ue),M[q+j+8]=o.x,M[q+j+9]=o.y,M[q+j+10]=o.z,M[q+j+11]=V.itemSize===4?o.w:1)}}g={count:v,texture:C,size:new ft(D,N)},r.set(d,g),d.addEventListener("dispose",k)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let E=0;for(let y=0;y<h.length;y++)E+=h[y];const T=d.morphTargetsRelative?1:1-E;f.getUniforms().setValue(n,"morphTargetBaseInfluence",T),f.getUniforms().setValue(n,"morphTargetInfluences",h)}f.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:l}}function b3(n,e,t,r,o){let l=new WeakMap;function u(h){const m=o.render.frame,v=h.geometry,g=e.get(h,v);if(l.get(g)!==m&&(e.update(g),l.set(g,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),l.get(h)!==m&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),l.set(h,m))),h.isSkinnedMesh){const _=h.skeleton;l.get(_)!==m&&(_.update(),l.set(_,m))}return g}function d(){l=new WeakMap}function f(h){const m=h.target;m.removeEventListener("dispose",f),r.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:u,dispose:d}}const P3={[Uy]:"LINEAR_TONE_MAPPING",[Fy]:"REINHARD_TONE_MAPPING",[Oy]:"CINEON_TONE_MAPPING",[Ip]:"ACES_FILMIC_TONE_MAPPING",[By]:"AGX_TONE_MAPPING",[zy]:"NEUTRAL_TONE_MAPPING",[ky]:"CUSTOM_TONE_MAPPING"};function L3(n,e,t,r,o,l){const u=new Qi(e,t,{type:n,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,f=null,h=null;const m=new Ei;m.setAttribute("position",new Tn([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Tn([0,2,0,0,2,0],2));const v=new yC({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Mi(m,v),_=new $p(-1,1,1,-1,0,1);let E=null,T=null,y=!1,S,w=null,L=[],b=!1;this.setSize=function(D,N){u.setSize(D,N),d!==null&&d.setSize(D,N),f!==null&&f.setSize(D,N);for(let M=0;M<L.length;M++){const C=L[M];C.setSize&&C.setSize(D,N)}},this.setEffects=function(D){L=D,b=L.length>0&&L[0].isRenderPass===!0;const N=u.width,M=u.height;L.length>0&&d===null&&(d=new Qi(N,M,{type:tr,depthBuffer:!1,stencilBuffer:!1}),f=new Qi(N,M,{type:tr,depthBuffer:!1,stencilBuffer:!1}));const C=o===!0&&L.some(z=>z.needsDepthTexture===!0);C!==(u.depthTexture!==null)&&(C===!0&&h===null&&(h=new Do(N,M),l===!0&&(h.format=Jr,h.type=Lo)),u.dispose(),u.depthTexture=C?h:null,u.resolveDepthBuffer=C,u.storeMultisampledDepthBuffer=C);for(let z=0;z<L.length;z++){const k=L[z];k.setSize&&k.setSize(N,M),C&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(h)}},this.begin=function(D,N){if(y||D.toneMapping===yr&&L.length===0)return!1;if(w=N,N!==null){const M=N.width,C=N.height;(u.width!==M||u.height!==C)&&this.setSize(M,C)}return b===!1&&D.setRenderTarget(u),S=D.toneMapping,D.toneMapping=yr,!0},this.hasRenderPass=function(){return b},this.end=function(D,N){D.toneMapping=S,y=!0;let M=u,C=d;for(let z=0;z<L.length;z++){const k=L[z];k.enabled!==!1&&(k.render(D,C,M,N),k.needsSwap!==!1&&(M=C,C=C===d?f:d))}if(E!==D.outputColorSpace||T!==D.toneMapping){E=D.outputColorSpace,T=D.toneMapping,v.defines={},St.getTransfer(E)===Lt&&(v.defines.SRGB_TRANSFER="");const z=P3[T];z&&(v.defines[z]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=M.texture,D.setRenderTarget(w),D.render(g,_),w=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){u.dispose(),d!==null&&d.dispose(),f!==null&&f.dispose(),m.dispose(),v.dispose()}}const gS=new Gn,vS=new Do(1,1),xS=new oS(1),_S=new Qy,yS=new KR,SS=new sS,Lx=[],Dx=[],Nx=new Float32Array(16),Ix=new Float32Array(9),Ux=new Float32Array(4);function Bo(n,e,t){const r=n[0];if(r<=0||r>0)return n;const o=e*t;let l=Lx[o];if(l===void 0&&(l=new Float32Array(o),Lx[o]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,n[u].toArray(l,d)}return l}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,r=n.length;t<r;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,r=e.length;t<r;t++)n[t]=e[t]}function yc(n,e){let t=Dx[e];t===void 0&&(t=new Int32Array(e),Dx[e]=t);for(let r=0;r!==e;++r)t[r]=n.allocateTextureUnit();return t}function D3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function N3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function I3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function U3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function F3(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;Ux.set(r),n.uniformMatrix2fv(this.addr,!1,Ux),mn(t,r)}}function O3(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;Ix.set(r),n.uniformMatrix3fv(this.addr,!1,Ix),mn(t,r)}}function k3(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;Nx.set(r),n.uniformMatrix4fv(this.addr,!1,Nx),mn(t,r)}}function B3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function z3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function V3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function H3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function G3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function W3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function X3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function j3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function Sc(n){return n.version===0&&(n.compareFunction=Zy,n.needsUpdate=!0),n}function Y3(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let l;this.type===n.SAMPLER_2D_SHADOW?l=Sc(vS):l=gS,t.setTexture2D(e||l,o)}function q3(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||yS,o)}function $3(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let l;this.type===n.SAMPLER_CUBE_SHADOW?l=Sc(xS):l=SS,t.setTextureCube(e||l,o)}function K3(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||_S,o)}function Z3(n){switch(n){case 5126:return D3;case 35664:return N3;case 35665:return I3;case 35666:return U3;case 35674:return F3;case 35675:return O3;case 35676:return k3;case 5124:case 35670:return B3;case 35667:case 35671:return z3;case 35668:case 35672:return V3;case 35669:case 35673:return H3;case 5125:return G3;case 36294:return W3;case 36295:return X3;case 36296:return j3;case 35678:case 36198:case 36298:case 36306:case 35682:return Y3;case 35679:case 36299:case 36307:return q3;case 35680:case 36300:case 36308:case 36293:return $3;case 36289:case 36303:case 36311:case 36292:return K3}}function J3(n,e){n.uniform1fv(this.addr,e)}function Q3(n,e){const t=Bo(e,this.size,2);n.uniform2fv(this.addr,t)}function eP(n,e){const t=Bo(e,this.size,3);n.uniform3fv(this.addr,t)}function tP(n,e){const t=Bo(e,this.size,4);n.uniform4fv(this.addr,t)}function nP(n,e){const t=Bo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function iP(n,e){const t=Bo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rP(n,e){const t=Bo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sP(n,e){n.uniform1iv(this.addr,e)}function oP(n,e){n.uniform2iv(this.addr,e)}function aP(n,e){n.uniform3iv(this.addr,e)}function lP(n,e){n.uniform4iv(this.addr,e)}function uP(n,e){n.uniform1uiv(this.addr,e)}function cP(n,e){n.uniform2uiv(this.addr,e)}function dP(n,e){n.uniform3uiv(this.addr,e)}function fP(n,e){n.uniform4uiv(this.addr,e)}function hP(n,e,t){const r=this.cache,o=e.length,l=yc(t,o);pn(r,l)||(n.uniform1iv(this.addr,l),mn(r,l));let u;this.type===n.SAMPLER_2D_SHADOW?u=Sc(vS):u=gS;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||u,l[d])}function pP(n,e,t){const r=this.cache,o=e.length,l=yc(t,o);pn(r,l)||(n.uniform1iv(this.addr,l),mn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||yS,l[u])}function mP(n,e,t){const r=this.cache,o=e.length,l=yc(t,o);pn(r,l)||(n.uniform1iv(this.addr,l),mn(r,l));let u;this.type===n.SAMPLER_CUBE_SHADOW?u=Sc(xS):u=SS;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||u,l[d])}function gP(n,e,t){const r=this.cache,o=e.length,l=yc(t,o);pn(r,l)||(n.uniform1iv(this.addr,l),mn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||_S,l[u])}function vP(n){switch(n){case 5126:return J3;case 35664:return Q3;case 35665:return eP;case 35666:return tP;case 35674:return nP;case 35675:return iP;case 35676:return rP;case 5124:case 35670:return sP;case 35667:case 35671:return oP;case 35668:case 35672:return aP;case 35669:case 35673:return lP;case 5125:return uP;case 36294:return cP;case 36295:return dP;case 36296:return fP;case 35678:case 36198:case 36298:case 36306:case 35682:return hP;case 35679:case 36299:case 36307:return pP;case 35680:case 36300:case 36308:case 36293:return mP;case 36289:case 36303:case 36311:case 36292:return gP}}class xP{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=Z3(t.type)}}class _P{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vP(t.type)}}class yP{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const Wf=/(\w+)(\])?(\[|\.)?/g;function Fx(n,e){n.seq.push(e),n.map[e.id]=e}function SP(n,e,t){const r=n.name,o=r.length;for(Wf.lastIndex=0;;){const l=Wf.exec(r),u=Wf.lastIndex;let d=l[1];const f=l[2]==="]",h=l[3];if(f&&(d=d|0),h===void 0||h==="["&&u+2===o){Fx(t,h===void 0?new xP(d,n,e):new _P(d,n,e));break}else{let v=t.map[d];v===void 0&&(v=new yP(d),Fx(t,v)),t=v}}}class ju{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const d=e.getActiveUniform(t,u),f=e.getUniformLocation(t,d.name);SP(d,f,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],f=r[d.id];f.needsUpdate!==!1&&d.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function Ox(n,e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}const MP=37297;let EP=0;function TP(n,e){const t=n.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const kx=new ut;function wP(n){St._getMatrix(kx,St.workingColorSpace,n);const e=`mat3( ${kx.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case oc:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bx(n,e,t){const r=n.getShaderParameter(e,n.COMPILE_STATUS),l=(n.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+TP(n.getShaderSource(e),d)}else return l}function AP(n,e){const t=wP(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const RP={[Uy]:"Linear",[Fy]:"Reinhard",[Oy]:"Cineon",[Ip]:"ACESFilmic",[By]:"AgX",[zy]:"Neutral",[ky]:"Custom"};function CP(n,e){const t=RP[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fu=new se;function bP(){St.getLuminanceCoefficients(Fu);const n=Fu.x.toFixed(4),e=Fu.y.toFixed(4),t=Fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PP(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function LP(n){const e=[];for(const t in n){const r=n[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function DP(n,e){const t={},r=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=n.getActiveAttrib(e,o),u=l.name;let d=1;l.type===n.FLOAT_MAT2&&(d=2),l.type===n.FLOAT_MAT3&&(d=3),l.type===n.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:n.getAttribLocation(e,u),locationSize:d}}return t}function Da(n){return n!==""}function zx(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const NP=/^[ \t]*#include +<([\w\d./]+)>/gm;function ep(n){return n.replace(NP,IP)}function IP(n,e){const t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ep(t)}const UP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hx(n){return n.replace(UP,FP)}function FP(n,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Gx(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const OP={[Vu]:"SHADOWMAP_TYPE_PCF",[La]:"SHADOWMAP_TYPE_VSM"};function kP(n){return OP[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const BP={[Ga]:"ENVMAP_MODE_REFRACTION"};function zP(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":BP[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const VP={[Iy]:"ENVMAP_BLENDING_MULTIPLY",[wR]:"ENVMAP_BLENDING_MIX",[AR]:"ENVMAP_BLENDING_ADD"};function HP(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":VP[n.combine]||"ENVMAP_BLENDING_NONE"}function GP(n,e,t,r){const o=n.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const f=kP(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=zP(t),v=HP(t),g=PP(t),_=LP(l),E=o.createProgram();let T,y,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Da).join(`
`),T.length>0&&(T+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Da).join(`
`),y.length>0&&(y+=`
`)):(T=[Gx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),y=[Gx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+v:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yr?"#define TONE_MAPPING":"",t.toneMapping!==yr?mt.tonemapping_pars_fragment:"",t.toneMapping!==yr?CP("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,AP("linearToOutputTexel",t.outputColorSpace),bP(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),u=ep(u),u=zx(u,t),u=Vx(u,t),d=ep(d),d=zx(d,t),d=Vx(d,t),u=Hx(u),d=Hx(d),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,T=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,y=["#define varying in",t.glslVersion===Qv?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const w=S+T+u,L=S+y+d,b=Ox(o,o.VERTEX_SHADER,w),D=Ox(o,o.FRAGMENT_SHADER,L);o.attachShader(E,b),o.attachShader(E,D),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function N(k){if(n.debug.checkShaderErrors){const G=o.getProgramInfoLog(E)||"",$=o.getShaderInfoLog(b)||"",le=o.getShaderInfoLog(D)||"",V=G.trim(),q=$.trim(),ue=le.trim();let j=!0,J=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,E,b,D);else{const K=Bx(o,b,"vertex"),Z=Bx(o,D,"fragment");bt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+V+`
`+K+`
`+Z)}else V!==""?lt("WebGLProgram: Program Info Log:",V):(q===""||ue==="")&&(J=!1);J&&(k.diagnostics={runnable:j,programLog:V,vertexShader:{log:q,prefix:T},fragmentShader:{log:ue,prefix:y}})}o.deleteShader(b),o.deleteShader(D),M=new ju(o,E),C=DP(o,E)}let M;this.getUniforms=function(){return M===void 0&&N(this),M};let C;this.getAttributes=function(){return C===void 0&&N(this),C};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=o.getProgramParameter(E,MP)),z},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=EP++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=b,this.fragmentShader=D,this}let WP=0;class XP{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new jP(e),t.set(e,r)),r}}class jP{constructor(e){this.id=WP++,this.code=e,this.usedTimes=0}}function YP(n){return n===Cs||n===ic||n===rc}function qP(n,e,t,r,o,l){const u=new eS,d=new XP,f=new Set,h=[],m=new Map,v=r.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return f.add(M),M===0?"uv":`uv${M}`}function E(M,C,z,k,G,$){const le=k.fog,V=G.geometry,q=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,ue=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,j=e.get(M.envMap||q,ue),J=g[M.type];let K=r.precision;M.precision!==null&&(K=r.getMaxPrecision(M.precision),K!==M.precision&&lt("WebGLProgram.getParameters:",M.precision,"not supported, using",K,"instead."));const Z=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,U=Z!==void 0?Z.length:0;let ie=0;V.morphAttributes.position!==void 0&&(ie=1),V.morphAttributes.normal!==void 0&&(ie=2),V.morphAttributes.color!==void 0&&(ie=3);let De,re,ge,Me;if(J){const ke=qi[J];De=ke.vertexShader,re=ke.fragmentShader}else{De=M.vertexShader,re=M.fragmentShader;const ke=d.getVertexShaderStage(M),yt=d.getFragmentShaderStage(M);d.update(M,ke,yt),ge=ke.id,Me=yt.id}const Fe=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ve=G.isInstancedMesh===!0,Mt=G.isBatchedMesh===!0,et=!!M.map,Tt=!!M.matcap,wt=!!j,pt=wt&&j.isPMREMTexture===!0,on=!!M.aoMap,Zt=!!M.lightMap,gn=!!M.bumpMap&&M.wireframe===!1,Ft=!!M.normalMap,Wn=!!M.displacementMap,Vt=!!M.emissiveMap,un=!!M.metalnessMap,bn=!!M.roughnessMap,kn=M.anisotropy>0,Y=M.clearcoat>0,Bn=M.diffuseRoughness>0,Nt=M.dispersion>0,Dt=M.retroreflectivity>0,Ie=M.iridescence>0,Jt=M.sheen>0,Qe=M.transmission>0,it=kn&&!!M.anisotropyMap,I=Y&&!!M.clearcoatMap,R=Y&&!!M.clearcoatNormalMap,te=Y&&!!M.clearcoatRoughnessMap,Se=Bn&&!!M.diffuseRoughnessMap,me=Ie&&!!M.iridescenceMap,Ce=Ie&&!!M.iridescenceThicknessMap,Le=Jt&&!!M.sheenColorMap,fe=Jt&&!!M.sheenRoughnessMap,he=!!M.specularMap,Ae=!!M.specularColorMap,B=!!M.specularIntensityMap,pe=Qe&&!!M.transmissionMap,de=Qe&&!!M.thicknessMap,Pe=!!M.gradientMap,we=!!M.alphaMap,be=M.alphaTest>0,$e=!!M.alphaHash,dt=!!M.extensions;let ye=yr;M.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ye=n.toneMapping);const Je=pt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,ot={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:De,fragmentShader:re,defines:M.defines,customVertexShaderID:ge,customFragmentShaderID:Me,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:K,batching:Mt,batchingColor:Mt&&G._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&G.instanceColor!==null,instancingMorph:Ve&&G.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:Tt,envMap:wt,envMapMode:wt&&j.mapping,envMapPMREM:pt,envMapMaxLod:pt?Je.length-1:null,envMapSize:pt?Je[0].width:null,aoMap:on,lightMap:Zt,bumpMap:gn,normalMap:Ft,displacementMap:Wn,emissiveMap:Vt,normalMapObjectSpace:Ft&&M.normalMapType===bR,normalMapTangentSpace:Ft&&M.normalMapType===qh,packedNormalMap:Ft&&M.normalMapType===qh&&YP(M.normalMap.format),metalnessMap:un,roughnessMap:bn,anisotropy:kn,anisotropyMap:it,clearcoat:Y,clearcoatMap:I,clearcoatNormalMap:R,clearcoatRoughnessMap:te,diffuseRoughness:Bn,diffuseRoughnessMap:Se,dispersion:Nt,retroreflection:Dt,iridescence:Ie,iridescenceMap:me,iridescenceThicknessMap:Ce,sheen:Jt,sheenColorMap:Le,sheenRoughnessMap:fe,specularMap:he,specularColorMap:Ae,specularIntensityMap:B,transmission:Qe,transmissionMap:pe,thicknessMap:de,gradientMap:Pe,opaque:M.transparent===!1&&M.blending===Eo&&M.alphaToCoverage===!1,alphaMap:we,alphaTest:be,alphaHash:$e,combine:M.combine,mapUv:et&&_(M.map.channel),aoMapUv:on&&_(M.aoMap.channel),lightMapUv:Zt&&_(M.lightMap.channel),bumpMapUv:gn&&_(M.bumpMap.channel),normalMapUv:Ft&&_(M.normalMap.channel),displacementMapUv:Wn&&_(M.displacementMap.channel),emissiveMapUv:Vt&&_(M.emissiveMap.channel),metalnessMapUv:un&&_(M.metalnessMap.channel),roughnessMapUv:bn&&_(M.roughnessMap.channel),anisotropyMapUv:it&&_(M.anisotropyMap.channel),clearcoatMapUv:I&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:R&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&_(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&_(M.diffuseRoughnessMap.channel),iridescenceMapUv:me&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:fe&&_(M.sheenRoughnessMap.channel),specularMapUv:he&&_(M.specularMap.channel),specularColorMapUv:Ae&&_(M.specularColorMap.channel),specularIntensityMapUv:B&&_(M.specularIntensityMap.channel),transmissionMapUv:pe&&_(M.transmissionMap.channel),thicknessMapUv:de&&_(M.thicknessMap.channel),alphaMapUv:we&&_(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ft||kn),vertexNormals:!!V.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!V.attributes.uv&&(et||we),fog:!!le,useFog:M.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||V.attributes.normal===void 0&&Ft===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:ve,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:ie,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:$.filter(ke=>ke.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:ye,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&St.getTransfer(M.map.colorSpace)===Lt,decodeVideoTextureEmissive:Vt&&M.emissiveMap.isVideoTexture===!0&&St.getTransfer(M.emissiveMap.colorSpace)===Lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===gr,flipSided:M.side===Jn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:dt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&M.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ot.vertexUv1s=f.has(1),ot.vertexUv2s=f.has(2),ot.vertexUv3s=f.has(3),f.clear(),ot}function T(M){const C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(const z in M.defines)C.push(z),C.push(M.defines[z]);return M.isRawShaderMaterial===!1&&(y(C,M),S(C,M),C.push(n.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function y(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapPMREM),M.push(C.envMapMaxLod),M.push(C.envMapSize),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.diffuseRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.numSunLights),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numSunLightShadows),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.numLightProbeGrids),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function S(M,C){u.disableAll(),C.instancing&&u.enable(0),C.instancingColor&&u.enable(1),C.instancingMorph&&u.enable(2),C.matcap&&u.enable(3),C.envMap&&u.enable(4),C.normalMapObjectSpace&&u.enable(5),C.normalMapTangentSpace&&u.enable(6),C.clearcoat&&u.enable(7),C.iridescence&&u.enable(8),C.alphaTest&&u.enable(9),C.vertexColors&&u.enable(10),C.vertexAlphas&&u.enable(11),C.vertexUv1s&&u.enable(12),C.vertexUv2s&&u.enable(13),C.vertexUv3s&&u.enable(14),C.vertexTangents&&u.enable(15),C.anisotropy&&u.enable(16),C.alphaHash&&u.enable(17),C.batching&&u.enable(18),C.dispersion&&u.enable(19),C.retroreflection&&u.enable(24),C.diffuseRoughness&&u.enable(25),C.batchingColor&&u.enable(20),C.gradientMap&&u.enable(21),C.packedNormalMap&&u.enable(22),C.vertexNormals&&u.enable(23),M.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reversedDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.decodeVideoTextureEmissive&&u.enable(20),C.alphaToCoverage&&u.enable(21),C.numLightProbeGrids>0&&u.enable(22),C.hasPositionAttribute&&u.enable(23),M.push(u.mask)}function w(M){const C=g[M.type];let z;if(C){const k=qi[C];z=vC.clone(k.uniforms)}else z=M.uniforms;return z}function L(M,C){let z=m.get(C);return z!==void 0?++z.usedTimes:(z=new GP(n,C,M,o),h.push(z),m.set(C,z)),z}function b(M){if(--M.usedTimes===0){const C=h.indexOf(M);h[C]=h[h.length-1],h.pop(),m.delete(M.cacheKey),M.destroy()}}function D(M){d.remove(M)}function N(){d.dispose()}return{getParameters:E,getProgramCacheKey:T,getUniforms:w,acquireProgram:L,releaseProgram:b,releaseShaderCache:D,programs:h,dispose:N}}function $P(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let d=n.get(u);return d===void 0&&(d={},n.set(u,d)),d}function r(u){n.delete(u)}function o(u,d,f){n.get(u)[d]=f}function l(){n=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function KP(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Wx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xx(){const n=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(g){let _=0;return g.isInstancedMesh&&(_+=2),g.isSkinnedMesh&&(_+=1),_}function d(g,_,E,T,y,S){let w=n[e];return w===void 0?(w={id:g.id,object:g,geometry:_,material:E,materialVariant:u(g),groupOrder:T,renderOrder:g.renderOrder,z:y,group:S},n[e]=w):(w.id=g.id,w.object=g,w.geometry=_,w.material=E,w.materialVariant=u(g),w.groupOrder=T,w.renderOrder=g.renderOrder,w.z=y,w.group=S),e++,w}function f(g,_,E,T,y,S,w){w.reversedDepth===!0&&(y=-y);const L=d(g,_,E,T,y,S);E.transmission>0?r.push(L):E.transparent===!0?o.push(L):t.push(L)}function h(g,_,E,T,y,S){const w=d(g,_,E,T,y,S);E.transmission>0?r.unshift(w):E.transparent===!0?o.unshift(w):t.unshift(w)}function m(g,_){t.length>1&&t.sort(g||KP),r.length>1&&r.sort(_||Wx),o.length>1&&o.sort(_||Wx)}function v(){for(let g=e,_=n.length;g<_;g++){const E=n[g];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:f,unshift:h,finish:v,sort:m}}function ZP(){let n=new WeakMap;function e(r,o){const l=n.get(r);let u;return l===void 0?(u=new Xx,n.set(r,[u])):o>=l.length?(u=new Xx,l.push(u)):u=l[o],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function JP(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new se,color:new ct};break;case"SpotLight":t={position:new se,direction:new se,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new se,halfWidth:new se,halfHeight:new se};break}return n[e.id]=t,t}}}function QP(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let eL=0;function tL(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function nL(n){const e=new JP,t=QP(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new se);const o=new se,l=new Xt,u=new Xt;function d(h){let m=0,v=0,g=0;for(let $=0;$<9;$++)r.probe[$].set(0,0,0);let _=0,E=0,T=0,y=0,S=0,w=0,L=0,b=0,D=0,N=0,M=0,C=0,z=0,k=0;h.sort(tL);for(let $=0,le=h.length;$<le;$++){const V=h[$],q=V.color,ue=V.intensity,j=V.distance;let J=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Cs?J=V.shadow.map.texture:J=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)m+=q.r*ue,v+=q.g*ue,g+=q.b*ue;else if(V.isLightProbe){for(let K=0;K<9;K++)r.probe[K].addScaledVector(V.sh.coefficients[K],ue);k++}else if(V.isSunLight){const K=e.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const Z=V.shadow,U=t.get(V);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),r.sunShadow[E]=U,r.sunShadowMap[E]=J;const ie=Z.getViewportCount();for(let De=0;De<ie;De++)r.sunShadowMatrix[T+De]=Z.getMatrix(De),r.sunShadowCascade[T+De]=Z._cascadeData[De];T+=ie,E++}r.sun[_]=K,_++}else if(V.isDirectionalLight){const K=e.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const Z=V.shadow,U=t.get(V);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,r.directionalShadow[y]=U,r.directionalShadowMap[y]=J,r.directionalShadowMatrix[y]=V.shadow.matrix,D++}r.directional[y]=K,y++}else if(V.isSpotLight){const K=e.get(V);K.position.setFromMatrixPosition(V.matrixWorld),K.color.copy(q).multiplyScalar(ue),K.distance=j,K.coneCos=Math.cos(V.angle),K.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),K.decay=V.decay,r.spot[w]=K;const Z=V.shadow;if(V.map&&(r.spotLightMap[C]=V.map,C++,Z.updateMatrices(V),V.castShadow&&z++),r.spotLightMatrix[w]=Z.matrix,V.castShadow){const U=t.get(V);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,r.spotShadow[w]=U,r.spotShadowMap[w]=J,M++}w++}else if(V.isRectAreaLight){const K=e.get(V);K.color.copy(q).multiplyScalar(ue),K.halfWidth.set(V.width*.5,0,0),K.halfHeight.set(0,V.height*.5,0),r.rectArea[L]=K,L++}else if(V.isPointLight){const K=e.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),K.distance=V.distance,K.decay=V.decay,V.castShadow){const Z=V.shadow,U=t.get(V);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,U.shadowCameraNear=Z.camera.near,U.shadowCameraFar=Z.camera.far,r.pointShadow[S]=U,r.pointShadowMap[S]=J,r.pointShadowMatrix[S]=V.shadow.matrix,N++}r.point[S]=K,S++}else if(V.isHemisphereLight){const K=e.get(V);K.skyColor.copy(V.color).multiplyScalar(ue),K.groundColor.copy(V.groundColor).multiplyScalar(ue),r.hemi[b]=K,b++}}L>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=v,r.ambient[2]=g;const G=r.hash;(G.sunLength!==_||G.directionalLength!==y||G.pointLength!==S||G.spotLength!==w||G.rectAreaLength!==L||G.hemiLength!==b||G.numSunShadows!==E||G.numDirectionalShadows!==D||G.numPointShadows!==N||G.numSpotShadows!==M||G.numSpotMaps!==C||G.numLightProbes!==k)&&(r.sun.length=_,r.directional.length=y,r.spot.length=w,r.rectArea.length=L,r.point.length=S,r.hemi.length=b,r.sunShadow.length=E,r.sunShadowMap.length=E,r.sunShadowMatrix.length=T,r.sunShadowCascade.length=T,r.directionalShadow.length=D,r.directionalShadowMap.length=D,r.directionalShadowMatrix.length=D,r.pointShadow.length=N,r.pointShadowMap.length=N,r.pointShadowMatrix.length=N,r.spotShadow.length=M,r.spotShadowMap.length=M,r.spotLightMatrix.length=M+C-z,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=k,G.sunLength=_,G.directionalLength=y,G.pointLength=S,G.spotLength=w,G.rectAreaLength=L,G.hemiLength=b,G.numSunShadows=E,G.numDirectionalShadows=D,G.numPointShadows=N,G.numSpotShadows=M,G.numSpotMaps=C,G.numLightProbes=k,r.version=eL++)}function f(h,m){let v=0,g=0,_=0,E=0,T=0,y=0;const S=m.matrixWorldInverse;for(let w=0,L=h.length;w<L;w++){const b=h[w];if(b.isSunLight){const D=r.sun[v];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(S),v++}else if(b.isDirectionalLight){const D=r.directional[g];D.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(S),g++}else if(b.isSpotLight){const D=r.spot[E];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(S),E++}else if(b.isRectAreaLight){const D=r.rectArea[T];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(S),u.identity(),l.copy(b.matrixWorld),l.premultiply(S),u.extractRotation(l),D.halfWidth.set(b.width*.5,0,0),D.halfHeight.set(0,b.height*.5,0),D.halfWidth.applyMatrix4(u),D.halfHeight.applyMatrix4(u),T++}else if(b.isPointLight){const D=r.point[_];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(S),_++}else if(b.isHemisphereLight){const D=r.hemi[y];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(S),y++}}}return{setup:d,setupView:f,state:r}}function jx(n){const e=new nL(n),t=[],r=[],o=[];function l(v){m.camera=v,t.length=0,r.length=0,o.length=0}function u(v){v.isLightProbeGrid?o.push(v):t.push(v)}function d(v){r.push(v)}function f(){e.setup(t),o.sort((v,g)=>v.priority-g.priority||v.id-g.id)}function h(v){e.setupView(t,v)}const m={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:m,setupLights:f,setupLightsView:h,pushLight:u,pushShadow:d}}function iL(n){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new jx(n),e.set(o,[d])):l>=u.length?(d=new jx(n),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const rL=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sL=`uniform sampler2D shadow_pass;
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
}`,oL=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],aL=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],Yx=new Xt,Ra=new se,Xf=new se;function lL(n,e,t){let r=new ja;const o=new ft,l=new ft,u=new Kt,d=new MC,f=new EC,h={},m=t.maxTextureSize,v={[Rs]:Jn,[Jn]:Rs,[gr]:gr},g=new Tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:rL,fragmentShader:sL}),_=g.clone();_.defines.HORIZONTAL_PASS=1;const E=new Ei;E.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Mi(E,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let S=this.type;this.render=function(N,M,C){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;this.type===oR&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vu);const z=n.getRenderTarget(),k=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),$=n.state;$.setBlending(Mo),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const le=S!==this.type;le&&M.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(q=>q.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,q=N.length;V<q;V++){const ue=N[V],j=ue.shadow;if(j===void 0){lt("WebGLShadowMap:",ue,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;o.copy(j.mapSize);const J=j.getFrameExtents();o.multiply(J),l.copy(j.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/J.x),o.x=l.x*J.x,j.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/J.y),o.y=l.y*J.y,j.mapSize.y=l.y));const K=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=K,j.map===null||le===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===La){if(ue.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Qi(o.x,o.y,{format:Cs,type:tr,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),j.map.texture.name=ue.name+".shadowMap",j.map.depthTexture=new Do(o.x,o.y,$i),j.map.depthTexture.name=ue.name+".shadowMapDepth",j.map.depthTexture.format=ts,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Rn,j.map.depthTexture.magFilter=Rn}else ue.isPointLight?(j.map=new Kp(o.x),j.map.depthTexture=new oS(o.x,er)):(j.map=new Qi(o.x,o.y),j.map.depthTexture=new Do(o.x,o.y,er)),j.map.depthTexture.name=ue.name+".shadowMap",j.map.depthTexture.format=ts,this.type===Vu?(j.map.depthTexture.compareFunction=K?Ky:$y,j.map.depthTexture.minFilter=Zn,j.map.depthTexture.magFilter=Zn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Rn,j.map.depthTexture.magFilter=Rn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==o.x||j.map.height!==o.y)&&j.map.setSize(o.x,o.y);const Z=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();ue.isPointLight!==!0&&j.updateMatrices(ue,C);const U=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:C.layers;for(let ie=0;ie<Z;ie++){const De=j.getCamera(ie);if(ue.isPointLight){const re=j.camera,ge=j.matrix,Me=ue.distance||re.far;Me!==re.far&&(re.far=Me,re.updateProjectionMatrix()),Ra.setFromMatrixPosition(ue.matrixWorld),re.position.copy(Ra),Xf.copy(re.position),Xf.add(oL[ie]),re.up.copy(aL[ie]),re.lookAt(Xf),re.updateMatrixWorld(),ge.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Yx.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Yx,re.coordinateSystem,re.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,ie),n.clear();else{ie===0&&(n.setRenderTarget(j.map),n.clear());const re=j.getViewport(ie);u.set(l.x*re.x,l.y*re.y,l.x*re.z,l.y*re.w),$.viewport(u)}r=j.getFrustum(ie),b(M,C,De,ue,U,this.type)}j.isPointLightShadow!==!0&&this.type===La&&w(j,C),j.needsUpdate=!1}S=this.type,y.needsUpdate=!1,n.setRenderTarget(z,k,G)};function w(N,M){const C=e.update(T);g.defines.VSM_SAMPLES!==N.blurSamples&&(g.defines.VSM_SAMPLES=N.blurSamples,_.defines.VSM_SAMPLES=N.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),N.mapPass===null?N.mapPass=new Qi(o.x,o.y,{format:Cs,type:tr}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),g.uniforms.shadow_pass.value=N.map.depthTexture,g.uniforms.resolution.value.set(N.map.width,N.map.height),g.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(M,null,C,g,T,null),_.uniforms.shadow_pass.value=N.mapPass.texture,_.uniforms.resolution.value.set(N.map.width,N.map.height),_.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(M,null,C,_,T,null)}function L(N,M,C,z){let k=null;const G=C.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(G!==void 0)k=G;else if(k=C.isPointLight===!0?f:d,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const $=k.uuid,le=M.uuid;let V=h[$];V===void 0&&(V={},h[$]=V);let q=V[le];q===void 0&&(q=k.clone(),V[le]=q,M.addEventListener("dispose",D)),k=q}if(k.visible=M.visible,k.wireframe=M.wireframe,z===La?k.side=M.shadowSide!==null?M.shadowSide:M.side:k.side=M.shadowSide!==null?M.shadowSide:v[M.side],k.alphaMap=M.alphaMap,k.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,k.map=M.map,k.clipShadows=M.clipShadows,k.clippingPlanes=M.clippingPlanes,k.clipIntersection=M.clipIntersection,k.displacementMap=M.displacementMap,k.displacementScale=M.displacementScale,k.displacementBias=M.displacementBias,k.wireframeLinewidth=M.wireframeLinewidth,k.linewidth=M.linewidth,C.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const $=n.properties.get(k);$.light=C}return k}function b(N,M,C,z,k,G){if(N.visible===!1)return;if(N.layers.test(k)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&G===La)&&(!N.frustumCulled||N.intersectsFrustum(r))){N.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,N.matrixWorld);const V=e.update(N),q=N.material;if(Array.isArray(q)){const ue=V.groups;for(let j=0,J=ue.length;j<J;j++){const K=ue[j],Z=q[K.materialIndex];if(Z&&Z.visible){const U=L(N,Z,z,G);N.onBeforeShadow(n,N,M,C,V,U,K),n.renderBufferDirect(C,null,V,U,N,K),N.onAfterShadow(n,N,M,C,V,U,K)}}}else if(q.visible){const ue=L(N,q,z,G);N.onBeforeShadow(n,N,M,C,V,ue,null),n.renderBufferDirect(C,null,V,ue,N,null),N.onAfterShadow(n,N,M,C,V,ue,null)}}const le=N.children;for(let V=0,q=le.length;V<q;V++)b(le[V],M,C,z,k,G)}function D(N){N.target.removeEventListener("dispose",D);for(const C in h){const z=h[C],k=N.target.uuid;k in z&&(z[k].dispose(),delete z[k])}}}function uL(n,e){function t(){let B=!1;const pe=new Kt;let de=null;const Pe=new Kt(0,0,0,0);return{setMask:function(we){de!==we&&!B&&(n.colorMask(we,we,we,we),de=we)},setLocked:function(we){B=we},setClear:function(we,be,$e,dt,ye){ye===!0&&(we*=dt,be*=dt,$e*=dt),pe.set(we,be,$e,dt),Pe.equals(pe)===!1&&(n.clearColor(we,be,$e,dt),Pe.copy(pe))},reset:function(){B=!1,de=null,Pe.set(-1,0,0,0)}}}function r(){let B=!1,pe=!1,de=null,Pe=null,we=null;return{setReversed:function(be){if(pe!==be){const $e=e.get("EXT_clip_control");be?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),pe=be;const dt=we;we=null,this.setClear(dt)}},getReversed:function(){return pe},setTest:function(be){be?ve(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(be){de!==be&&!B&&(n.depthMask(be),de=be)},setFunc:function(be){if(pe&&(be=zR[be]),Pe!==be){switch(be){case uh:n.depthFunc(n.NEVER);break;case ch:n.depthFunc(n.ALWAYS);break;case dh:n.depthFunc(n.LESS);break;case Ha:n.depthFunc(n.LEQUAL);break;case fh:n.depthFunc(n.EQUAL);break;case hh:n.depthFunc(n.GEQUAL);break;case ph:n.depthFunc(n.GREATER);break;case mh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=be}},setLocked:function(be){B=be},setClear:function(be){we!==be&&(we=be,pe&&(be=1-be),n.clearDepth(be))},reset:function(){B=!1,de=null,Pe=null,we=null,pe=!1}}}function o(){let B=!1,pe=null,de=null,Pe=null,we=null,be=null,$e=null,dt=null,ye=null;return{setTest:function(Je){B||(Je?ve(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Je){pe!==Je&&!B&&(n.stencilMask(Je),pe=Je)},setFunc:function(Je,ot,ke){(de!==Je||Pe!==ot||we!==ke)&&(n.stencilFunc(Je,ot,ke),de=Je,Pe=ot,we=ke)},setOp:function(Je,ot,ke){(be!==Je||$e!==ot||dt!==ke)&&(n.stencilOp(Je,ot,ke),be=Je,$e=ot,dt=ke)},setLocked:function(Je){B=Je},setClear:function(Je){ye!==Je&&(n.clearStencil(Je),ye=Je)},reset:function(){B=!1,pe=null,de=null,Pe=null,we=null,be=null,$e=null,dt=null,ye=null}}}const l=new t,u=new r,d=new o;let f={};const h=new WeakMap;let m={},v={},g={},_=new WeakMap,E=[],T=null,y=!1,S=null,w=null,L=null,b=null,D=null,N=null,M=null,C=new ct(0,0,0),z=0,k=!1,G=null,$=null,le=null,V=null,q=null;const ue=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,J=0;const K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=J>=1):K.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=J>=2);let Z=null,U={};const ie=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),re=new Kt().fromArray(ie),ge=new Kt().fromArray(De);function Me(B,pe,de,Pe){const we=new Uint8Array(4),be=n.createTexture();n.bindTexture(B,be),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<de;$e++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(pe+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return be}const Fe={};Fe[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),ve(n.DEPTH_TEST),u.setFunc(Ha),gn(!1),Ft($v),ve(n.CULL_FACE),on(Mo);function ve(B){m[B]!==!0&&(n.enable(B),m[B]=!0)}function Ve(B){m[B]!==!1&&(n.disable(B),m[B]=!1)}function Mt(B,pe){return g[B]!==pe?(n.bindFramebuffer(B,pe),g[B]=pe,B===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=pe),B===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function et(B,pe){let de=E,Pe=!1;if(B){de=_.get(pe),de===void 0&&(de=[],_.set(pe,de));const we=B.textures;if(de.length!==we.length||de[0]!==n.COLOR_ATTACHMENT0){for(let be=0,$e=we.length;be<$e;be++)de[be]=n.COLOR_ATTACHMENT0+be;de.length=we.length,Pe=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(de)}function Tt(B){return T!==B?(n.useProgram(B),T=B,!0):!1}const wt={[mo]:n.FUNC_ADD,[lR]:n.FUNC_SUBTRACT,[uR]:n.FUNC_REVERSE_SUBTRACT};wt[cR]=n.MIN,wt[dR]=n.MAX;const pt={[fR]:n.ZERO,[hR]:n.ONE,[pR]:n.SRC_COLOR,[Dy]:n.SRC_ALPHA,[yR]:n.SRC_ALPHA_SATURATE,[xR]:n.DST_COLOR,[gR]:n.DST_ALPHA,[mR]:n.ONE_MINUS_SRC_COLOR,[Ny]:n.ONE_MINUS_SRC_ALPHA,[_R]:n.ONE_MINUS_DST_COLOR,[vR]:n.ONE_MINUS_DST_ALPHA,[SR]:n.CONSTANT_COLOR,[MR]:n.ONE_MINUS_CONSTANT_COLOR,[ER]:n.CONSTANT_ALPHA,[TR]:n.ONE_MINUS_CONSTANT_ALPHA};function on(B,pe,de,Pe,we,be,$e,dt,ye,Je){if(B===Mo){y===!0&&(Ve(n.BLEND),y=!1);return}if(y===!1&&(ve(n.BLEND),y=!0),B!==aR){if(B!==S||Je!==k){if((w!==mo||D!==mo)&&(n.blendEquation(n.FUNC_ADD),w=mo,D=mo),Je)switch(B){case Eo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kv:n.blendFunc(n.ONE,n.ONE);break;case Zv:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jv:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:bt("WebGLState: Invalid blending: ",B);break}else switch(B){case Eo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kv:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zv:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jv:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",B);break}L=null,b=null,N=null,M=null,C.set(0,0,0),z=0,S=B,k=Je}return}we=we||pe,be=be||de,$e=$e||Pe,(pe!==w||we!==D)&&(n.blendEquationSeparate(wt[pe],wt[we]),w=pe,D=we),(de!==L||Pe!==b||be!==N||$e!==M)&&(n.blendFuncSeparate(pt[de],pt[Pe],pt[be],pt[$e]),L=de,b=Pe,N=be,M=$e),(dt.equals(C)===!1||ye!==z)&&(n.blendColor(dt.r,dt.g,dt.b,ye),C.copy(dt),z=ye),S=B,k=!1}function Zt(B,pe){B.side===gr?Ve(n.CULL_FACE):ve(n.CULL_FACE);let de=B.side===Jn;pe&&(de=!de),gn(de),B.blending===Eo&&B.transparent===!1?on(Mo):on(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),l.setMask(B.colorWrite);const Pe=B.stencilWrite;d.setTest(Pe),Pe&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Vt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function gn(B){G!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),G=B)}function Ft(B){B!==rR?(ve(n.CULL_FACE),B!==$&&(B===$v?n.cullFace(n.BACK):B===sR?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),$=B}function Wn(B){B!==le&&(j&&n.lineWidth(B),le=B)}function Vt(B,pe,de){B?(ve(n.POLYGON_OFFSET_FILL),(V!==pe||q!==de)&&(V=pe,q=de,u.getReversed()&&(pe=-pe,de=-de),n.polygonOffset(pe,de))):Ve(n.POLYGON_OFFSET_FILL)}function un(B){B?ve(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function bn(B){B===void 0&&(B=n.TEXTURE0+ue-1),Z!==B&&(n.activeTexture(B),Z=B)}function kn(B,pe,de){de===void 0&&(Z===null?de=n.TEXTURE0+ue-1:de=Z);let Pe=U[de];Pe===void 0&&(Pe={type:void 0,texture:void 0},U[de]=Pe),(Pe.type!==B||Pe.texture!==pe)&&(Z!==de&&(n.activeTexture(de),Z=de),n.bindTexture(B,pe||Fe[B]),Pe.type=B,Pe.texture=pe)}function Y(){const B=U[Z];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Bn(){try{n.compressedTexImage2D(...arguments)}catch(B){bt("WebGLState:",B)}}function Nt(){try{n.compressedTexImage3D(...arguments)}catch(B){bt("WebGLState:",B)}}function Dt(){try{n.texSubImage2D(...arguments)}catch(B){bt("WebGLState:",B)}}function Ie(){try{n.texSubImage3D(...arguments)}catch(B){bt("WebGLState:",B)}}function Jt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){bt("WebGLState:",B)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){bt("WebGLState:",B)}}function it(){try{n.texStorage2D(...arguments)}catch(B){bt("WebGLState:",B)}}function I(){try{n.texStorage3D(...arguments)}catch(B){bt("WebGLState:",B)}}function R(){try{n.texImage2D(...arguments)}catch(B){bt("WebGLState:",B)}}function te(){try{n.texImage3D(...arguments)}catch(B){bt("WebGLState:",B)}}function Se(B){return v[B]!==void 0?v[B]:n.getParameter(B)}function me(B,pe){v[B]!==pe&&(n.pixelStorei(B,pe),v[B]=pe)}function Ce(B){re.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),re.copy(B))}function Le(B){ge.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),ge.copy(B))}function fe(B,pe){let de=h.get(pe);de===void 0&&(de=new WeakMap,h.set(pe,de));let Pe=de.get(B);Pe===void 0&&(Pe=n.getUniformBlockIndex(pe,B.name),n.uniformBlockBinding(pe,Pe,Pe),de.set(B,Pe))}function he(B,pe,de){const we=h.get(pe).get(B);f[we]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,we,de),f[we]=de)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),u.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),m={},v={},Z=null,U={},g={},f={},_=new WeakMap,E=[],T=null,y=!1,S=null,w=null,L=null,b=null,D=null,N=null,M=null,C=new ct(0,0,0),z=0,k=!1,G=null,$=null,le=null,V=null,q=null,re.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:ve,disable:Ve,bindFramebuffer:Mt,drawBuffers:et,useProgram:Tt,setBlending:on,setMaterial:Zt,setFlipSided:gn,setCullFace:Ft,setLineWidth:Wn,setPolygonOffset:Vt,setScissorTest:un,activeTexture:bn,bindTexture:kn,unbindTexture:Y,compressedTexImage2D:Bn,compressedTexImage3D:Nt,texImage2D:R,texImage3D:te,pixelStorei:me,getParameter:Se,updateUBOMapping:fe,uniformBlockBinding:he,texStorage2D:it,texStorage3D:I,texSubImage2D:Dt,texSubImage3D:Ie,compressedTexSubImage2D:Jt,compressedTexSubImage3D:Qe,scissor:Ce,viewport:Le,reset:Ae}}function cL(n,e,t,r,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ft,m=new WeakMap,v=new Set;let g;const _=new WeakMap,E=new Set,T=new FinalizationRegistry(I=>E.delete(I));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(I,R){return y?new OffscreenCanvas(I,R):ac("canvas")}function w(I,R,te){let Se=1;const me=it(I);if((me.width>te||me.height>te)&&(Se=te/Math.max(me.width,me.height)),Se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Ce=Math.floor(Se*me.width),Le=Math.floor(Se*me.height);g===void 0&&(g=S(Ce,Le));const fe=R?S(Ce,Le):g;return fe.width=Ce,fe.height=Le,fe.getContext("2d").drawImage(I,0,0,Ce,Le),lt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ce+"x"+Le+")."),fe}else return"data"in I&&lt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),I;return I}function L(I){return I.generateMipmaps}function b(I){n.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function N(I,R,te,Se,me,Ce=!1){if(I!==null){if(n[I]!==void 0)return n[I];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Le;Se&&(Le=e.get("EXT_texture_norm16"),Le||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=R;if(R===n.RED&&(te===n.FLOAT&&(fe=n.R32F),te===n.HALF_FLOAT&&(fe=n.R16F),te===n.UNSIGNED_BYTE&&(fe=n.R8),te===n.UNSIGNED_SHORT&&Le&&(fe=Le.R16_EXT),te===n.SHORT&&Le&&(fe=Le.R16_SNORM_EXT)),R===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(fe=n.R8UI),te===n.UNSIGNED_SHORT&&(fe=n.R16UI),te===n.UNSIGNED_INT&&(fe=n.R32UI),te===n.BYTE&&(fe=n.R8I),te===n.SHORT&&(fe=n.R16I),te===n.INT&&(fe=n.R32I)),R===n.RG&&(te===n.FLOAT&&(fe=n.RG32F),te===n.HALF_FLOAT&&(fe=n.RG16F),te===n.UNSIGNED_BYTE&&(fe=n.RG8),te===n.UNSIGNED_SHORT&&Le&&(fe=Le.RG16_EXT),te===n.SHORT&&Le&&(fe=Le.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(fe=n.RG8UI),te===n.UNSIGNED_SHORT&&(fe=n.RG16UI),te===n.UNSIGNED_INT&&(fe=n.RG32UI),te===n.BYTE&&(fe=n.RG8I),te===n.SHORT&&(fe=n.RG16I),te===n.INT&&(fe=n.RG32I)),R===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),te===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),te===n.UNSIGNED_INT&&(fe=n.RGB32UI),te===n.BYTE&&(fe=n.RGB8I),te===n.SHORT&&(fe=n.RGB16I),te===n.INT&&(fe=n.RGB32I)),R===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),te===n.UNSIGNED_INT&&(fe=n.RGBA32UI),te===n.BYTE&&(fe=n.RGBA8I),te===n.SHORT&&(fe=n.RGBA16I),te===n.INT&&(fe=n.RGBA32I)),R===n.RGB&&(te===n.UNSIGNED_SHORT&&Le&&(fe=Le.RGB16_EXT),te===n.SHORT&&Le&&(fe=Le.RGB16_SNORM_EXT),te===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),te===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),R===n.RGBA){const he=Ce?oc:St.getTransfer(me);te===n.FLOAT&&(fe=n.RGBA32F),te===n.HALF_FLOAT&&(fe=n.RGBA16F),te===n.UNSIGNED_BYTE&&(fe=he===Lt?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT&&Le&&(fe=Le.RGBA16_EXT),te===n.SHORT&&Le&&(fe=Le.RGBA16_SNORM_EXT),te===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function M(I,R){let te;return I?R===null||R===er||R===Lo?te=n.DEPTH24_STENCIL8:R===$i?te=n.DEPTH32F_STENCIL8:R===Wa&&(te=n.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===er||R===Lo?te=n.DEPTH_COMPONENT24:R===$i?te=n.DEPTH_COMPONENT32F:R===Wa&&(te=n.DEPTH_COMPONENT16),te}function C(I,R){return L(I)===!0||I.isFramebufferTexture&&I.minFilter!==Rn&&I.minFilter!==Zn?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function z(I){const R=new WeakRef(I);r.get(I).__ref=R,E.add(R),T.register(I,R,R)}function k(I){const R=r.get(I).__ref;R!==void 0&&(E.delete(R),T.unregister(R))}function G(I){le(I.target)}function $(I){V(I.target)}function le(I){I.removeEventListener("dispose",G),k(I),ue(I),I.isVideoTexture&&m.delete(I),I.isHTMLTexture&&v.delete(I)}function V(I){I.removeEventListener("dispose",$),k(I),J(I)}function q(){for(const I of E){const R=I.deref();R!==void 0&&(R.isRenderTarget===!0?V(R):le(R))}E.clear(),v.clear()}function ue(I){const R=r.get(I);if(R.__webglInit===void 0)return;const te=I.source,Se=_.get(te);if(Se){const me=Se[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&j(I),Object.keys(Se).length===0&&_.delete(te)}r.remove(I)}function j(I){const R=r.get(I);n.deleteTexture(R.__webglTexture);const te=I.source,Se=_.get(te);delete Se[R.__cacheKey],u.memory.textures--}function J(I){const R=r.get(I);R.__depthDisposeCallback&&R.__depthDisposeCallback();const te=I.depthTexture;if(te&&te.renderTarget===I&&le(te),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(R.__webglFramebuffer[me]))for(let Ce=0;Ce<R.__webglFramebuffer[me].length;Ce++)n.deleteFramebuffer(R.__webglFramebuffer[me][Ce]);else n.deleteFramebuffer(R.__webglFramebuffer[me]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[me])}else{if(Array.isArray(R.__webglFramebuffer))for(let me=0;me<R.__webglFramebuffer.length;me++)n.deleteFramebuffer(R.__webglFramebuffer[me]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let me=0;me<R.__webglColorRenderbuffer.length;me++)R.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[me]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Se=I.textures;for(let me=0,Ce=Se.length;me<Ce;me++){const Le=r.get(Se[me]);Le.__webglTexture&&(n.deleteTexture(Le.__webglTexture),u.memory.textures--),r.remove(Se[me])}r.remove(I)}let K=0;function Z(){K=0}function U(){return K}function ie(I){K=I}function De(){const I=K;return I>=o.maxTextures&&lt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+o.maxTextures),K+=1,I}function re(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.mipmapsAutoUpdate),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function ge(I,R){const te=r.get(I);if(I.isVideoTexture&&Jt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&te.__version!==I.version){const Se=I.image;if(Se===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(te,I,R);return}}else I.isExternalTexture&&(te.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+R)}function Me(I,R){const te=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&te.__version!==I.version){Zt(te,I,R);return}else I.isExternalTexture&&(te.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+R)}function Fe(I,R){const te=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&te.__version!==I.version){Zt(te,I,R);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+R)}function ve(I,R){const te=r.get(I);if(I.version>0&&te.__version!==I.version){gn(te,I,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+R)}const Ve={[gh]:n.REPEAT,[vr]:n.CLAMP_TO_EDGE,[vh]:n.MIRRORED_REPEAT},Mt={[Rn]:n.NEAREST,[RR]:n.NEAREST_MIPMAP_NEAREST,[hu]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[_f]:n.LINEAR_MIPMAP_NEAREST,[Zr]:n.LINEAR_MIPMAP_LINEAR},et={[LR]:n.NEVER,[Zy]:n.ALWAYS,[DR]:n.LESS,[$y]:n.LEQUAL,[NR]:n.EQUAL,[Ky]:n.GEQUAL,[IR]:n.GREATER,[UR]:n.NOTEQUAL};function Tt(I,R){if(R.type===$i&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Zn||R.magFilter===_f||R.magFilter===hu||R.magFilter===Zr||R.minFilter===Zn||R.minFilter===_f||R.minFilter===hu||R.minFilter===Zr)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Ve[R.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ve[R.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ve[R.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Mt[R.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Mt[R.minFilter]),R.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,et[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Rn||R.minFilter!==hu&&R.minFilter!==Zr||R.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function wt(I,R){let te=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",G),z(R));const Se=R.source;let me=_.get(Se);me===void 0&&(me={},_.set(Se,me));const Ce=re(R);if(Ce!==I.__cacheKey){me[Ce]===void 0&&(me[Ce]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,te=!0),me[Ce].usedTimes++;const Le=me[I.__cacheKey];Le!==void 0&&(me[I.__cacheKey].usedTimes--,Le.usedTimes===0&&j(R)),I.__cacheKey=Ce,I.__webglTexture=me[Ce].texture}return te}function pt(I,R,te){return Math.floor(Math.floor(I/te)/R)}function on(I,R,te,Se){const Ce=I.updateRanges;if(Ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,te,Se,R.data);else{Ce.sort((B,pe)=>B.start-pe.start);let Le=0;for(let B=1;B<Ce.length;B++){const pe=Ce[Le],de=Ce[B],Pe=pe.start+pe.count,we=pt(de.start,R.width,4),be=pt(pe.start,R.width,4);de.start<=Pe+1&&we===be&&pt(de.start+de.count-1,R.width,4)===we?pe.count=Math.max(pe.count,de.start+de.count-pe.start):(++Le,Ce[Le]=de)}Ce.length=Le+1;const fe=t.getParameter(n.UNPACK_ROW_LENGTH),he=t.getParameter(n.UNPACK_SKIP_PIXELS),Ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let B=0,pe=Ce.length;B<pe;B++){const de=Ce[B],Pe=Math.floor(de.start/4),we=Math.ceil(de.count/4),be=Pe%R.width,$e=Math.floor(Pe/R.width),dt=we,ye=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,be),t.pixelStorei(n.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(n.TEXTURE_2D,0,be,$e,dt,ye,te,Se,R.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function Zt(I,R,te){let Se=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Se=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Se=n.TEXTURE_3D);const me=wt(I,R),Ce=R.source;t.bindTexture(Se,I.__webglTexture,n.TEXTURE0+te);const Le=r.get(Ce);if(Ce.version!==Le.__version||me===!0){if(t.activeTexture(n.TEXTURE0+te),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const ye=St.getPrimaries(St.workingColorSpace),Je=R.colorSpace===Kr?null:St.getPrimaries(R.colorSpace),ot=R.colorSpace===Kr||ye===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let he=w(R.image,!1,o.maxTextureSize);he=Qe(R,he);const Ae=l.convert(R.format,R.colorSpace),B=l.convert(R.type);let pe=N(R.internalFormat,Ae,B,R.normalized,R.colorSpace,R.isVideoTexture);Tt(Se,R);let de;const Pe=R.mipmaps,we=R.isVideoTexture!==!0,be=Le.__version===void 0||me===!0,$e=Ce.dataReady,dt=C(R,he);if(R.isDepthTexture)pe=M(R.format===Jr,R.type),be&&(we?t.texStorage2D(n.TEXTURE_2D,1,pe,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,pe,he.width,he.height,0,Ae,B,null));else if(R.isDataTexture)if(Pe.length>0){we&&be&&t.texStorage2D(n.TEXTURE_2D,dt,pe,Pe[0].width,Pe[0].height);for(let ye=0,Je=Pe.length;ye<Je;ye++)de=Pe[ye],we?$e&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,de.width,de.height,Ae,B,de.data):t.texImage2D(n.TEXTURE_2D,ye,pe,de.width,de.height,0,Ae,B,de.data);R.generateMipmaps=!1}else we?(be&&t.texStorage2D(n.TEXTURE_2D,dt,pe,he.width,he.height),$e&&on(R,he,Ae,B)):t.texImage2D(n.TEXTURE_2D,0,pe,he.width,he.height,0,Ae,B,he.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){we&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,pe,Pe[0].width,Pe[0].height,he.depth);for(let ye=0,Je=Pe.length;ye<Je;ye++)if(de=Pe[ye],R.format!==Ki)if(Ae!==null)if(we){if($e)if(R.layerUpdates.size>0){const ot=Ax(de.width,de.height,R.format,R.type);for(const ke of R.layerUpdates){const yt=de.data.subarray(ke*ot/de.data.BYTES_PER_ELEMENT,(ke+1)*ot/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,ke,de.width,de.height,1,Ae,yt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,de.width,de.height,he.depth,Ae,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ye,pe,de.width,de.height,he.depth,0,de.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?$e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,de.width,de.height,he.depth,Ae,B,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ye,pe,de.width,de.height,he.depth,0,Ae,B,de.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{we&&be&&t.texStorage2D(n.TEXTURE_2D,dt,pe,Pe[0].width,Pe[0].height);for(let ye=0,Je=Pe.length;ye<Je;ye++)de=Pe[ye],R.format!==Ki?Ae!==null?we?$e&&t.compressedTexSubImage2D(n.TEXTURE_2D,ye,0,0,de.width,de.height,Ae,de.data):t.compressedTexImage2D(n.TEXTURE_2D,ye,pe,de.width,de.height,0,de.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?$e&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,de.width,de.height,Ae,B,de.data):t.texImage2D(n.TEXTURE_2D,ye,pe,de.width,de.height,0,Ae,B,de.data)}else if(R.isDataArrayTexture)if(we){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,pe,he.width,he.height,he.depth),$e)if(R.layerUpdates.size>0){const ye=Ax(he.width,he.height,R.format,R.type);for(const Je of R.layerUpdates){const ot=he.data.subarray(Je*ye/he.data.BYTES_PER_ELEMENT,(Je+1)*ye/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,he.width,he.height,1,Ae,B,ot)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ae,B,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,he.width,he.height,he.depth,0,Ae,B,he.data);else if(R.isData3DTexture)we?(be&&t.texStorage3D(n.TEXTURE_3D,dt,pe,he.width,he.height,he.depth),$e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ae,B,he.data)):t.texImage3D(n.TEXTURE_3D,0,pe,he.width,he.height,he.depth,0,Ae,B,he.data);else if(R.isFramebufferTexture){if(be)if(we)t.texStorage2D(n.TEXTURE_2D,dt,pe,he.width,he.height);else{let ye=he.width,Je=he.height;for(let ot=0;ot<dt;ot++)t.texImage2D(n.TEXTURE_2D,ot,pe,ye,Je,0,Ae,B,null),ye>>=1,Je>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){const ye=n.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),he.parentNode!==ye){ye.appendChild(he),v.add(R),ye.onpaint=Je=>{const ot=Je.changedElements;for(const ke of v)ot.includes(ke.image)&&(ke.needsUpdate=!0)},ye.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,he);else{const ot=n.RGBA,ke=n.RGBA,yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ot,ke,yt,he)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(we&&be){const ye=it(Pe[0]);t.texStorage2D(n.TEXTURE_2D,dt,pe,ye.width,ye.height)}for(let ye=0,Je=Pe.length;ye<Je;ye++)de=Pe[ye],we?$e&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,Ae,B,de):t.texImage2D(n.TEXTURE_2D,ye,pe,Ae,B,de);R.generateMipmaps=!1}else if(we){if(be){const ye=it(he);t.texStorage2D(n.TEXTURE_2D,dt,pe,ye.width,ye.height)}$e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,B,he)}else t.texImage2D(n.TEXTURE_2D,0,pe,Ae,B,he);L(R)&&R.mipmapsAutoUpdate===!0&&b(Se),Le.__version=Ce.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function gn(I,R,te){if(R.image.length!==6)return;const Se=wt(I,R),me=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+te);const Ce=r.get(me);if(me.version!==Ce.__version||Se===!0){t.activeTexture(n.TEXTURE0+te);const Le=St.getPrimaries(St.workingColorSpace),fe=R.colorSpace===Kr?null:St.getPrimaries(R.colorSpace),he=R.colorSpace===Kr||Le===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Ae=R.isCompressedTexture||R.image[0].isCompressedTexture,B=R.image[0]&&R.image[0].isDataTexture,pe=[];for(let ke=0;ke<6;ke++)!Ae&&!B?pe[ke]=w(R.image[ke],!0,o.maxCubemapSize):pe[ke]=B?R.image[ke].image:R.image[ke],pe[ke]=Qe(R,pe[ke]);const de=pe[0],Pe=l.convert(R.format,R.colorSpace),we=l.convert(R.type);let be=N(R.internalFormat,Pe,we,R.normalized,R.colorSpace);const $e=R.isVideoTexture!==!0,dt=Ce.__version===void 0||Se===!0,ye=me.dataReady;let Je=C(R,de);Tt(n.TEXTURE_CUBE_MAP,R);let ot;if(R.isDepthTexture){if(be=M(R.format===Jr,R.type),dt)if($e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,be,de.width,de.height);else for(let ke=0;ke<6;ke++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,be,de.width,de.height,0,Pe,we,null)}else if(Ae){$e&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,be,de.width,de.height);for(let ke=0;ke<6;ke++){ot=pe[ke].mipmaps;for(let yt=0;yt<ot.length;yt++){const jt=ot[yt];R.format!==Ki?Pe!==null?$e?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,yt,0,0,jt.width,jt.height,Pe,jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,yt,be,jt.width,jt.height,0,jt.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,yt,0,0,jt.width,jt.height,Pe,we,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,yt,be,jt.width,jt.height,0,Pe,we,jt.data)}}}else{if(ot=R.mipmaps,$e&&dt){ot.length>0&&Je++;const ke=it(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,be,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(B){$e?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,pe[ke].width,pe[ke].height,Pe,we,pe[ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,be,pe[ke].width,pe[ke].height,0,Pe,we,pe[ke].data);for(let yt=0;yt<ot.length;yt++){const ei=ot[yt].image[ke].image;$e?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,yt+1,0,0,ei.width,ei.height,Pe,we,ei.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,yt+1,be,ei.width,ei.height,0,Pe,we,ei.data)}}else{$e?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Pe,we,pe[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,be,Pe,we,pe[ke]);for(let yt=0;yt<ot.length;yt++){const jt=ot[yt];$e?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,yt+1,0,0,Pe,we,jt.image[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,yt+1,be,Pe,we,jt.image[ke])}}}L(R)&&R.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Ce.__version=me.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Ft(I,R,te,Se,me,Ce){const Le=l.convert(te.format,te.colorSpace),fe=l.convert(te.type),he=N(te.internalFormat,Le,fe,te.normalized,te.colorSpace),Ae=r.get(R),B=r.get(te);if(B.__renderTarget=R,!Ae.__hasExternalTextures){const pe=Math.max(1,R.width>>Ce),de=Math.max(1,R.height>>Ce);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Ce,he,pe,de,R.depth,0,Le,fe,null):t.texImage2D(me,Ce,he,pe,de,0,Le,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ie(R)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,me,B.__webglTexture,0,Dt(R)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Se,me,B.__webglTexture,Ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Wn(I,R,te){if(n.bindRenderbuffer(n.RENDERBUFFER,I),R.depthBuffer){const Se=R.depthTexture,me=Se&&Se.isDepthTexture?Se.type:null,Ce=M(R.stencilBuffer,me),Le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ie(R)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt(R),Ce,R.width,R.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt(R),Ce,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,I)}else{const Se=R.textures;for(let me=0;me<Se.length;me++){const Ce=Se[me],Le=l.convert(Ce.format,Ce.colorSpace),fe=l.convert(Ce.type),he=N(Ce.internalFormat,Le,fe,Ce.normalized,Ce.colorSpace);Ie(R)?d.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt(R),he,R.width,R.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt(R),he,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,he,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(I,R,te){const Se=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=r.get(R.depthTexture);me.__renderTarget=R;const Ce=Se?R.depthTexture.image[0]:R.depthTexture.image;(!me.__webglTexture||Ce.width!==R.width||Ce.height!==R.height)&&(Ce.width=R.width,Ce.height=R.height,R.depthTexture.needsUpdate=!0),Se?ve(R.depthTexture,0):ge(R.depthTexture,0);const Le=me.__webglTexture,fe=Dt(R),he=Se?n.TEXTURE_CUBE_MAP_POSITIVE_X+te:n.TEXTURE_2D,Ae=R.depthTexture.format===Jr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===ts)Ie(R)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,he,Le,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,he,Le,0);else if(R.depthTexture.format===Jr)Ie(R)?d.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,he,Le,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,he,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(I){const R=r.get(I),te=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const Se=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Se){const me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Se.removeEventListener("dispose",me)};Se.addEventListener("dispose",me),R.__depthDisposeCallback=me}R.__boundDepthTexture=Se}if(I.depthTexture&&!R.__autoAllocateDepthBuffer)if(te)for(let Se=0;Se<6;Se++)Vt(R.__webglFramebuffer[Se],I,Se);else I.texture.mipmaps.length>0?Vt(R.__webglFramebuffer[0],I,0):Vt(R.__webglFramebuffer,I,0);else if(te){R.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[Se]),R.__webglDepthbuffer[Se]===void 0)R.__webglDepthbuffer[Se]=n.createRenderbuffer(),Wn(R.__webglDepthbuffer[Se],I,!1);else{const me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=R.__webglDepthbuffer[Se];n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ce)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Wn(R.__webglDepthbuffer,I,!1);else{const me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bn(I,R,te){const Se=r.get(I);R!==void 0&&Ft(Se.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&un(I)}function kn(I){const R=I.texture,te=r.get(I),Se=r.get(R);I.addEventListener("dispose",$),z(I);const me=I.textures,Ce=I.isWebGLCubeRenderTarget===!0,Le=me.length>1;if(Le||(Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture()),Se.__version=R.version,u.memory.textures++),Ce){te.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(R.mipmaps.length>0){te.__webglFramebuffer[fe]=[];for(let he=0;he<R.mipmaps.length;he++)te.__webglFramebuffer[fe][he]=n.createFramebuffer()}else te.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(R.mipmaps.length>0){te.__webglFramebuffer=[];for(let fe=0;fe<R.mipmaps.length;fe++)te.__webglFramebuffer[fe]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(Le)for(let fe=0,he=me.length;fe<he;fe++){const Ae=r.get(me[fe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),u.memory.textures++)}if(I.samples>0&&Ie(I)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let fe=0;fe<me.length;fe++){const he=me[fe];te.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[fe]);const Ae=l.convert(he.format,he.colorSpace),B=l.convert(he.type),pe=N(he.internalFormat,Ae,B,he.normalized,he.colorSpace,I.isXRRenderTarget===!0),de=Dt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,pe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,te.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),Wn(te.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(n.TEXTURE_CUBE_MAP,Se.__webglTexture),Tt(n.TEXTURE_CUBE_MAP,R);for(let fe=0;fe<6;fe++)if(R.mipmaps.length>0)for(let he=0;he<R.mipmaps.length;he++)Ft(te.__webglFramebuffer[fe][he],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,he);else Ft(te.__webglFramebuffer[fe],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);L(R)?b(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let fe=0,he=me.length;fe<he;fe++){const Ae=me[fe],B=r.get(Ae);let pe=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,B.__webglTexture),Tt(pe,Ae),Ft(te.__webglFramebuffer,I,Ae,n.COLOR_ATTACHMENT0+fe,pe,0),L(Ae)&&b(pe)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(fe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Se.__webglTexture),Tt(fe,R),R.mipmaps.length>0)for(let he=0;he<R.mipmaps.length;he++)Ft(te.__webglFramebuffer[he],I,R,n.COLOR_ATTACHMENT0,fe,he);else Ft(te.__webglFramebuffer,I,R,n.COLOR_ATTACHMENT0,fe,0);L(R)?b(fe):R.mipmaps.length>0&&n.texParameteri(fe,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&un(I)}function Y(I){const R=I.textures;for(let te=0,Se=R.length;te<Se;te++){const me=R[te];if(L(me)&&me.mipmapsAutoUpdate===!0){const Ce=D(I),Le=r.get(me).__webglTexture;t.bindTexture(Ce,Le),b(Ce),t.unbindTexture()}}}const Bn=[];function Nt(I){if(I.samples>0){if(Ie(I)===!1){const R=I.textures,te=I.width,Se=I.height;let me=n.COLOR_BUFFER_BIT;const Ce=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=r.get(I),fe=R.length>1;if(fe)for(let Ae=0;Ae<R.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ae=0;Ae<R.length;Ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ae]);const B=r.get(R[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,te,Se,0,0,te,Se,me,n.NEAREST),f===!0&&(Bn.length=0,Bn.push(n.COLOR_ATTACHMENT0+Ae),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Bn.push(Ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Bn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Ae=0;Ae<R.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ae]);const B=r.get(R[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,B,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&f){const R=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Dt(I){return Math.min(o.maxSamples,I.samples)}function Ie(I){const R=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Jt(I){const R=u.render.frame;m.get(I)!==R&&(m.set(I,R),I.update())}function Qe(I,R){const te=I.colorSpace,Se=I.format,me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||te!==sc&&te!==Kr&&(St.getTransfer(te)===Lt?(Se!==Ki||me!==li)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",te)),R}function it(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=De,this.resetTextureUnits=Z,this.getTextureUnits=U,this.setTextureUnits=ie,this.setTexture2D=ge,this.setTexture2DArray=Me,this.setTexture3D=Fe,this.setTextureCube=ve,this.rebindTextures=bn,this.setupRenderTarget=kn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Ie,this.dispose=q}function dL(n,e){function t(r,o=Kr){let l;const u=St.getTransfer(o);if(r===li)return n.UNSIGNED_BYTE;if(r===Fp)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Op)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Wy)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===Xy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(r===Hy)return n.BYTE;if(r===Gy)return n.SHORT;if(r===Wa)return n.UNSIGNED_SHORT;if(r===Up)return n.INT;if(r===er)return n.UNSIGNED_INT;if(r===$i)return n.FLOAT;if(r===tr)return n.HALF_FLOAT;if(r===jy)return n.ALPHA;if(r===Yy)return n.RGB;if(r===Ki)return n.RGBA;if(r===ts)return n.DEPTH_COMPONENT;if(r===Jr)return n.DEPTH_STENCIL;if(r===qy)return n.RED;if(r===kp)return n.RED_INTEGER;if(r===Cs)return n.RG;if(r===Bp)return n.RG_INTEGER;if(r===zp)return n.RGBA_INTEGER;if(r===Hu||r===Gu||r===Wu||r===Xu)if(u===Lt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Hu)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Gu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Wu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Xu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Hu)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Gu)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Wu)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Xu)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xh||r===_h||r===yh||r===Sh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===xh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===_h)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Sh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Mh||r===Eh||r===Th||r===wh||r===Ah||r===ic||r===Rh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Mh||r===Eh)return u===Lt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Th)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===wh)return l.COMPRESSED_R11_EAC;if(r===Ah)return l.COMPRESSED_SIGNED_R11_EAC;if(r===ic)return l.COMPRESSED_RG11_EAC;if(r===Rh)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Ch||r===bh||r===Ph||r===Lh||r===Dh||r===Nh||r===Ih||r===Uh||r===Fh||r===Oh||r===kh||r===Bh||r===zh||r===Vh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Ch)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===bh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ph)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Lh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Dh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Nh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ih)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Uh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Fh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Oh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===kh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Vh)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Hh||r===Gh||r===Wh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Hh)return u===Lt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Gh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Xh||r===jh||r===rc||r===Yh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Xh)return l.COMPRESSED_RED_RGTC1_EXT;if(r===jh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Lo?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:t}}const fL=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hL=`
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

}`;class pL{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new aS(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Tr({vertexShader:fL,fragmentShader:hL,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mi(new nl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mL extends Ps{constructor(e,t){super();const r=this;let o=null,l=1,u=null,d="local-floor",f=1,h=null,m=null,v=null,g=null,_=null,E=null;const T=typeof XRWebGLBinding<"u",y=new pL,S={},w=t.getContextAttributes();let L=null,b=null;const D=[],N=[],M=new ft;let C=null,z=null;const k=new ai;k.viewport=new Kt;const G=new ai;G.viewport=new Kt;const $=[k,G],le=new RC;let V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ge=D[re];return ge===void 0&&(ge=new Cf,D[re]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(re){let ge=D[re];return ge===void 0&&(ge=new Cf,D[re]=ge),ge.getGripSpace()},this.getHand=function(re){let ge=D[re];return ge===void 0&&(ge=new Cf,D[re]=ge),ge.getHandSpace()};function ue(re){const ge=N.indexOf(re.inputSource);if(ge===-1)return;const Me=D[ge];Me!==void 0&&(Me.update(re.inputSource,re.frame,h||u),Me.dispatchEvent({type:re.type,data:re.inputSource}))}function j(){o.removeEventListener("select",ue),o.removeEventListener("selectstart",ue),o.removeEventListener("selectend",ue),o.removeEventListener("squeeze",ue),o.removeEventListener("squeezestart",ue),o.removeEventListener("squeezeend",ue),o.removeEventListener("end",j),o.removeEventListener("inputsourceschange",J);for(let re=0;re<D.length;re++){const ge=N[re];ge!==null&&(N[re]=null,D[re].disconnect(ge))}V=null,q=null,y.reset();for(const re in S)delete S[re];if(e.setRenderTarget(L),_=null,g=null,v=null,o=null,b=null,De.stop(),r.isPresenting=!1,e.setPixelRatio(C),e.setSize(M.width,M.height,!1),z!==null){const re=z.camera;re.fov=z.fov,re.zoom=z.zoom,re.updateProjectionMatrix(),z=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){l=re,r.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){d=re,r.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(re){h=re},this.getBaseLayer=function(){return g!==null?g:_},this.getBinding=function(){return v===null&&T&&(v=new XRWebGLBinding(o,t)),v},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(re){if(o=re,o!==null){if(L=e.getRenderTarget(),o.addEventListener("select",ue),o.addEventListener("selectstart",ue),o.addEventListener("selectend",ue),o.addEventListener("squeeze",ue),o.addEventListener("squeezestart",ue),o.addEventListener("squeezeend",ue),o.addEventListener("end",j),o.addEventListener("inputsourceschange",J),w.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(M),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Fe=null,ve=null;w.depth&&(ve=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=w.stencil?Jr:ts,Fe=w.stencil?Lo:er);const Ve={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:l};v=this.getBinding(),g=v.createProjectionLayer(Ve),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),b=new Qi(g.textureWidth,g.textureHeight,{format:Ki,type:li,depthTexture:new Do(g.textureWidth,g.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const Me={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:l};_=new XRWebGLLayer(o,t,Me),o.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),b=new Qi(_.framebufferWidth,_.framebufferHeight,{format:Ki,type:li,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(f),h=null,u=await o.requestReferenceSpace(d),De.setContext(o),De.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(re){for(let ge=0;ge<re.removed.length;ge++){const Me=re.removed[ge],Fe=N.indexOf(Me);Fe>=0&&(N[Fe]=null,D[Fe].disconnect(Me))}for(let ge=0;ge<re.added.length;ge++){const Me=re.added[ge];let Fe=N.indexOf(Me);if(Fe===-1){for(let Ve=0;Ve<D.length;Ve++)if(Ve>=N.length){N.push(Me),Fe=Ve;break}else if(N[Ve]===null){N[Ve]=Me,Fe=Ve;break}if(Fe===-1)break}const ve=D[Fe];ve&&ve.connect(Me)}}function K(re,ge){ge===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ge.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(o===null)return;let ge=re.near,Me=re.far;y.texture!==null&&(y.depthNear>0&&(ge=y.depthNear),y.depthFar>0&&(Me=y.depthFar)),le.near=G.near=k.near=ge,le.far=G.far=k.far=Me,(V!==le.near||q!==le.far)&&(o.updateRenderState({depthNear:le.near,depthFar:le.far}),V=le.near,q=le.far),le.layers.mask=re.layers.mask|6,k.layers.mask=le.layers.mask&-5,G.layers.mask=le.layers.mask&-3;const Fe=re.parent,ve=le.cameras;K(le,Fe);for(let Ve=0;Ve<ve.length;Ve++)K(ve[Ve],Fe);le.projectionMatrix.copy(k.projectionMatrix),le.projectionMatrixInverse.copy(k.projectionMatrixInverse),z===null&&re.isPerspectiveCamera&&(z={camera:re,fov:re.fov,zoom:re.zoom}),Z(re,le,Fe)};function Z(re,ge,Me){Me===null?re.matrix.copy(ge.matrixWorld):(re.matrix.copy(Me.matrixWorld),re.matrix.invert(),re.matrix.multiply(ge.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ge.projectionMatrix),re.projectionMatrixInverse.copy(ge.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=$h*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return le},this.getFoveation=function(){if(!(g===null&&_===null))return f},this.setFoveation=function(re){f=re,g!==null&&(g.fixedFoveation=re),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=re)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(le)},this.getCameraTexture=function(re){return S[re]};let U=null;function ie(re,ge){if(m=ge.getViewerPose(h||u),E=ge,m!==null){const Me=m.views;_!==null&&(e.setRenderTargetFramebuffer(b,_.framebuffer),e.setRenderTarget(b));let Fe=!1;Me.length!==le.cameras.length&&(le.cameras.length=0,Fe=!0);for(let et=0;et<Me.length;et++){const Tt=Me[et];let wt=null;if(_!==null)wt=_.getViewport(Tt);else{const on=v.getViewSubImage(g,Tt);wt=on.viewport,et===0&&(e.setRenderTargetTextures(b,on.colorTexture,on.depthStencilTexture),e.setRenderTarget(b))}let pt=$[et];pt===void 0&&(pt=new ai,pt.layers.enable(et),pt.viewport=new Kt,$[et]=pt),pt.matrix.fromArray(Tt.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Tt.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(wt.x,wt.y,wt.width,wt.height),et===0&&(le.matrix.copy(pt.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale)),Fe===!0&&le.cameras.push(pt)}const ve=o.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){v=r.getBinding();const et=v.getDepthInformation(Me[0]);et&&et.isValid&&et.texture&&y.init(et,o.renderState)}if(ve&&ve.includes("camera-access")&&T){e.state.unbindTexture(),v=r.getBinding();for(let et=0;et<Me.length;et++){const Tt=Me[et].camera;if(Tt){let wt=S[Tt];wt||(wt=new aS,S[Tt]=wt);const pt=v.getCameraImage(Tt);wt.sourceTexture=pt}}}}for(let Me=0;Me<D.length;Me++){const Fe=N[Me],ve=D[Me];Fe!==null&&ve!==void 0&&ve.update(Fe,ge,h||u)}U&&U(re,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),E=null}const De=new fS;De.setAnimationLoop(ie),this.setAnimationLoop=function(re){U=re},this.dispose=function(){}}}const gL=new Xt,MS=new ut;MS.set(-1,0,0,0,1,0,0,0,1);function vL(n,e){function t(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function r(y,S){S.color.getRGB(y.fogColor.value,lS(n)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function o(y,S,w,L,b){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?l(y,S):S.isMeshLambertMaterial?(l(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(l(y,S),v(y,S)):S.isMeshPhongMaterial?(l(y,S),m(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(l(y,S),g(y,S),S.isMeshPhysicalMaterial&&_(y,S,b)):S.isMeshMatcapMaterial?(l(y,S),E(y,S)):S.isMeshDepthMaterial?l(y,S):S.isMeshDistanceMaterial?(l(y,S),T(y,S)):S.isMeshNormalMaterial?l(y,S):S.isLineBasicMaterial?(u(y,S),S.isLineDashedMaterial&&d(y,S)):S.isPointsMaterial?f(y,S,w,L):S.isSpriteMaterial?h(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,t(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Jn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,t(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Jn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,t(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,t(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const w=e.get(S),L=w.envMap,b=w.envMapRotation;L&&(y.envMap.value=L,y.envMapRotation.value.setFromMatrix4(gL.makeRotationFromEuler(b)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(MS),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,y.aoMapTransform))}function u(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform))}function d(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function f(y,S,w,L){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*w,y.scale.value=L*.5,S.map&&(y.map.value=S.map,t(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,t(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,t(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function m(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function v(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function g(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function _(y,S,w){y.ior.value=S.ior,S.diffuseRoughness>0&&(y.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Jn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.retroreflectivity>0&&(y.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,S){S.matcap&&(y.matcap.value=S.matcap)}function T(y,S){const w=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function xL(n,e,t,r){let o={},l={};function u(w,L){const b=L.program;r.uniformBlockBinding(w,b,o[w.id])}function d(w,L){let b=o[w.id];b===void 0&&(E(w),b=f(w),o[w.id]=b,w.addEventListener("dispose",y));const D=L.program;r.updateUBOMapping(w,D);const N=e.render.frame;l[w.id]!==N&&(h(w),l[w.id]=N)}function f(w){const L=n.createBuffer(),b=w.__size,D=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,L),n.bufferData(n.UNIFORM_BUFFER,b,D),n.bindBuffer(n.UNIFORM_BUFFER,null),L}function h(w){const L=o[w.id],b=w.uniforms,D=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,L);for(let N=0,M=b.length;N<M;N++){const C=b[N];if(Array.isArray(C))for(let z=0,k=C.length;z<k;z++)m(C[z],N,z,D);else m(C,N,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,L,b,D){if(g(w,L,b,D)===!0){const N=w.__offset,M=w.value;if(Array.isArray(M)){let C=0;for(let z=0;z<M.length;z++){const k=M[z],G=T(k,!0);v(k,w.__data,C),C+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else v(M,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,N,w.__data)}}function v(w,L,b){typeof w=="number"||typeof w=="boolean"?L[b]=w:w.isMatrix3?(L[b]=w.elements[0],L[b+1]=w.elements[1],L[b+2]=w.elements[2],L[b+3]=0,L[b+4]=w.elements[3],L[b+5]=w.elements[4],L[b+6]=w.elements[5],L[b+7]=0,L[b+8]=w.elements[6],L[b+9]=w.elements[7],L[b+10]=w.elements[8],L[b+11]=0):ArrayBuffer.isView(w)?L.set(w.subarray(0,L.length-b),b):w.toArray(L,b)}function g(w,L,b,D){const N=w.value,M=L+"_"+b;if(Array.isArray(N)){D[M]===void 0&&(D[M]=[]);const C=D[M];let z=!1;for(let k=0;k<N.length;k++)_(N[k],C,k)===!0&&(z=!0);return z}return _(N,D,M)}function _(w,L,b){if(L[b]===void 0)return typeof w=="number"||typeof w=="boolean"?L[b]=w:ArrayBuffer.isView(w)?L[b]=w.slice():L[b]=w.clone(),!0;{const D=L[b];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return L[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(D.equals(w)===!1)return D.copy(w),!0}}return!1}function E(w){const L=w.uniforms;let b=0;const D=16;for(let M=0,C=L.length;M<C;M++){const z=Array.isArray(L[M])?L[M]:[L[M]];for(let k=0,G=z.length;k<G;k++){const $=z[k],le=Array.isArray($.value)?$.value:[$.value],V=Array.isArray(L[M])||Array.isArray($.value);let q=b;for(let j=0,J=le.length;j<J;j++){const K=le[j],Z=T(K,V),U=b%D,ie=U%Z.boundary,De=U+ie;b+=ie,De!==0&&D-De<Z.storage&&(b+=D-De),j===0&&(q=b),b+=Z.storage}const ue=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new ue((b-q)/Float32Array.BYTES_PER_ELEMENT),$.__offset=q}}const N=b%D;return N>0&&(b+=D-N),w.__size=b,w.__cache={},this}function T(w,L){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",w),L===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function y(w){const L=w.target;L.removeEventListener("dispose",y),n.deleteBuffer(o[L.id]),delete o[L.id],delete l[L.id]}function S(){for(const w in o)n.deleteBuffer(o[w]);o={},l={}}return{bind:u,update:d,dispose:S}}const _L=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Yi=null;function yL(){return Yi===null&&(Yi=new fC(_L,16,16,Cs,tr),Yi.name="DFG_LUT",Yi.minFilter=Zn,Yi.magFilter=Zn,Yi.wrapS=vr,Yi.wrapT=vr,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}class ES{constructor(e={}){const{canvas:t=kR(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:g=!1,outputBufferType:_=li}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=u;const T=_,y=new Set([zp,Bp,kp]),S=new Set([li,er,Wa,Lo,Fp,Op]),w=new Uint32Array(4),L=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let D=null,N=null;const M=[],C=[];let z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let G=!1,$=null,le=null,V=null,q=null;this._outputColorSpace=Si;let ue=0,j=0,J=null,K=-1,Z=null;const U=new Kt,ie=new Kt;let De=null;const re=new ct(0);let ge=0,Me=t.width,Fe=t.height,ve=1,Ve=null,Mt=null;const et=new Kt(0,0,Me,Fe),Tt=new Kt(0,0,Me,Fe);let wt=!1;const pt=new ja,on=new Gp;let Zt=!1,gn=!1;const Ft=new Xt,Wn=new se,Vt=new Kt,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bn=!1;function kn(){return J===null?ve:1}let Y=r;function Bn(P,H){return t.getContext(P,H)}let Nt,Dt,Ie,Jt,Qe,it,I,R,te,Se,me,Ce,Le,fe,he,Ae,B,pe,de,Pe,we,be,$e;try{const P={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Np}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",ke,!1),Y===null){const H="webgl2";if(Y=Bn(H,P),Y===null)throw Bn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(P){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),bt("WebGLRenderer: "+P.message),P}function dt(){Nt=new T3(Y),Nt.init(),we=new dL(Y,Nt),Dt=new h3(Y,Nt,e,we),Ie=new uL(Y,Nt),Dt.reversedDepthBuffer&&g&&Ie.buffers.depth.setReversed(!0),le=Y.createFramebuffer(),V=Y.createFramebuffer(),q=Y.createFramebuffer(),Jt=new R3(Y),Qe=new $P,it=new cL(Y,Nt,Ie,Qe,Dt,we,Jt),I=new E3(k),R=new bC(Y),be=new d3(Y,R),te=new w3(Y,R,Jt,be),Se=new b3(Y,te,R,be,Jt),pe=new C3(Y,Dt,it),he=new p3(Qe),me=new qP(k,I,Nt,Dt,be,he),Ce=new vL(k,Qe),Le=new ZP,fe=new iL(Nt),B=new c3(k,I,Ie,Se,E,f),Ae=new lL(k,Se,Dt),$e=new xL(Y,Jt,Dt,Ie),de=new f3(Y,Nt,Jt),Pe=new A3(Y,Nt,Jt),Jt.programs=me.programs,k.capabilities=Dt,k.extensions=Nt,k.properties=Qe,k.renderLists=Le,k.shadowMap=Ae,k.state=Ie,k.info=Jt}T!==li&&(z=new L3(T,t.width,t.height,d,o,l));const ye=new mL(k,Y);this.xr=ye,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const P=Nt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Nt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(P){P!==void 0&&(ve=P,this.setSize(Me,Fe,!1))},this.getSize=function(P){return P.set(Me,Fe)},this.setSize=function(P,H,oe=!0){if(ye.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=P,Fe=H,t.width=Math.floor(P*ve),t.height=Math.floor(H*ve),oe===!0&&(t.style.width=P+"px",t.style.height=H+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(Me*ve,Fe*ve).floor()},this.setDrawingBufferSize=function(P,H,oe){Me=P,Fe=H,ve=oe,t.width=Math.floor(P*oe),t.height=Math.floor(H*oe),this.setViewport(0,0,P,H)},this.setEffects=function(P){if(T===li){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let H=0;H<P.length;H++)if(P[H].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(U)},this.getViewport=function(P){return P.copy(et)},this.setViewport=function(P,H,oe,ee){P.isVector4?et.set(P.x,P.y,P.z,P.w):et.set(P,H,oe,ee),Ie.viewport(U.copy(et).multiplyScalar(kn()).round())},this.getScissor=function(P){return P.copy(Tt)},this.setScissor=function(P,H,oe,ee){P.isVector4?Tt.set(P.x,P.y,P.z,P.w):Tt.set(P,H,oe,ee),Ie.scissor(ie.copy(Tt).multiplyScalar(kn()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(P){Ie.setScissorTest(wt=P)},this.setOpaqueSort=function(P){Ve=P},this.setTransparentSort=function(P){Mt=P},this.getClearColor=function(P){return P.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,oe=!0){let ee=0;if(P){let Q=!1;if(J!==null){const Ue=J.texture.format;Q=y.has(Ue)}if(Q){const Ue=J.texture.type,He=S.has(Ue),Ne=B.getClearColor(),Oe=B.getClearAlpha(),We=Ne.r,rt=Ne.g,ht=Ne.b;He?(w[0]=We,w[1]=rt,w[2]=ht,w[3]=Oe,Y.clearBufferuiv(Y.COLOR,0,w)):(L[0]=We,L[1]=rt,L[2]=ht,L[3]=Oe,Y.clearBufferiv(Y.COLOR,0,L))}else ee|=Y.COLOR_BUFFER_BIT}H&&(ee|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ee|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&Y.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),$=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),B.dispose(),Le.dispose(),fe.dispose(),it.dispose(),Qe.dispose(),I.dispose(),Se.dispose(),te.dispose(),be.dispose(),$e.dispose(),me.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",rl),ye.removeEventListener("sessionend",ki),Bi.stop()};function Je(P){P.preventDefault(),tx("WebGLRenderer: Context Lost."),G=!0}function ot(){tx("WebGLRenderer: Context Restored."),G=!1;const P=Jt.autoReset,H=Ae.enabled,oe=Ae.autoUpdate,ee=Ae.needsUpdate,Q=Ae.type;dt(),Jt.autoReset=P,Ae.enabled=H,Ae.autoUpdate=oe,Ae.needsUpdate=ee,Ae.type=Q}function ke(P){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function yt(P){const H=P.target;H.removeEventListener("dispose",yt),jt(H)}function jt(P){ei(P),Qe.remove(P)}function ei(P){const H=Qe.get(P).programs;H!==void 0&&(H.forEach(function(oe){me.releaseProgram(oe)}),P.isShaderMaterial&&me.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,oe,ee,Q,Ue){H===null&&(H=un);const He=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ne=Wo(P,H,oe,ee,Q);Ie.setMaterial(ee,He);let Oe=oe.index,We=1;if(ee.wireframe===!0){if(Oe=te.getWireframeAttribute(oe),Oe===void 0)return;We=2}const rt=oe.drawRange,ht=oe.attributes.position;let Xe=rt.start*We,gt=(rt.start+rt.count)*We;Ue!==null&&(Xe=Math.max(Xe,Ue.start*We),gt=Math.min(gt,(Ue.start+Ue.count)*We)),Oe!==null?(Xe=Math.max(Xe,0),gt=Math.min(gt,Oe.count)):ht!=null&&(Xe=Math.max(Xe,0),gt=Math.min(gt,ht.count));const Gt=gt-Xe;if(Gt<0||Gt===1/0)return;be.setup(Q,ee,Ne,oe,Oe);let Pt,Ct=de;if(Oe!==null&&(Pt=R.get(Oe),Ct=Pe,Ct.setIndex(Pt)),Q.isMesh)ee.wireframe===!0?(Ie.setLineWidth(ee.wireframeLinewidth*kn()),Ct.setMode(Y.LINES)):Ct.setMode(Y.TRIANGLES);else if(Q.isLine){let Qt=ee.linewidth;Qt===void 0&&(Qt=1),Ie.setLineWidth(Qt*kn()),Q.isLineSegments?Ct.setMode(Y.LINES):Q.isLineLoop?Ct.setMode(Y.LINE_LOOP):Ct.setMode(Y.LINE_STRIP)}else Q.isPoints?Ct.setMode(Y.POINTS):Q.isSprite&&Ct.setMode(Y.TRIANGLES);if(Q.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Qt=Q._multiDrawStarts,je=Q._multiDrawCounts,cn=Q._multiDrawCount,Ke=Oe?R.get(Oe).bytesPerElement:1,zi=Qe.get(ee).currentProgram.getUniforms();for(let dn=0;dn<cn;dn++)zi.setValue(Y,"_gl_DrawID",dn),Ct.render(Qt[dn]/Ke,je[dn])}else if(Q.isInstancedMesh)Ct.renderInstances(Xe,Gt,Q.count);else if(oe.isInstancedBufferGeometry){const Qt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,je=Math.min(oe.instanceCount,Qt);Ct.renderInstances(Xe,Gt,je)}else Ct.render(Xe,Gt)};function Ls(P,H,oe,ee){$!==null&&P.isNodeMaterial&&$.setObject(ee,P),Zt===!0&&he.setState(P,oe,!1),P.transparent===!0&&P.side===gr&&P.forceSinglePass===!1?(P.side=Jn,P.needsUpdate=!0,ss(P,H,ee),P.side=Rs,P.needsUpdate=!0,ss(P,H,ee),P.side=gr):ss(P,H,ee)}this.compile=function(P,H,oe=null){oe===null&&(oe=P),$!==null&&$.renderStart(P,H,oe),N=fe.get(oe),N.init(H),C.push(N),oe.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(N.pushLight(Q),Q.castShadow&&N.pushShadow(Q))}),P!==oe&&P.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(N.pushLight(Q),Q.castShadow&&N.pushShadow(Q))}),N.setupLights(),$!==null&&$.updateLights(N.state.lightsArray),gn=this.localClippingEnabled,Zt=he.init(this.clippingPlanes,gn),Zt===!0&&he.setGlobalState(this.clippingPlanes,H),$!==null&&Ae.render(N.state.shadowsArray,oe,H);const ee=new Set;return P.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ue=Q.material;if(Ue)if(Array.isArray(Ue))for(let He=0;He<Ue.length;He++){const Ne=Ue[He];Ls(Ne,oe,H,Q),ee.add(Ne)}else Ls(Ue,oe,H,Q),ee.add(Ue)}),N=C.pop(),$!==null&&$.renderEnd(),ee},this.compileAsync=function(P,H,oe=null){const ee=this.compile(P,H,oe);return new Promise(Q=>{function Ue(){if(ee.forEach(function(He){const Oe=Qe.get(He).currentProgram;(Oe===void 0||Oe.isReady())&&ee.delete(He)}),ee.size===0){Q(P);return}setTimeout(Ue,10)}Nt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let zo=null;function Mc(P){zo&&zo(P)}function rl(){Bi.stop()}function ki(){Bi.start()}const Bi=new fS;Bi.setAnimationLoop(Mc),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(P){zo=P,ye.setAnimationLoop(P),P===null?Bi.stop():Bi.start()},ye.addEventListener("sessionstart",rl),ye.addEventListener("sessionend",ki),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;$!==null&&$.renderStart(P,H);const oe=ye.enabled===!0&&ye.isPresenting===!0,ee=z!==null&&(J===null||oe)&&z.begin(k,J);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(H),H=ye.getCamera()),P.isScene===!0&&P.onBeforeRender(k,P,H,J),N=fe.get(P,C.length),N.init(H),N.state.textureUnits=it.getTextureUnits(),C.push(N),Ft.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?on.setFromArrayCamera(H):pt.setFromProjectionMatrix(Ft,Fi,H.reversedDepth),gn=this.localClippingEnabled,Zt=he.init(this.clippingPlanes,gn),D=Le.get(P,M.length),D.init(),M.push(D),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const He=k.xr.getDepthSensingMesh();He!==null&&Ds(He,H,-1/0,k.sortObjects)}Ds(P,H,0,k.sortObjects),D.finish(),$!==null&&$.updateLights(N.state.lightsArray),k.sortObjects===!0&&D.sort(Ve,Mt),bn=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,bn&&B.addToRenderList(D,P),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&he.beginShadows();const Q=N.state.shadowsArray;if(Ae.render(Q,P,H),Zt===!0&&he.endShadows(),(ee&&z.hasRenderPass())===!1){const He=D.opaque,Ne=D.transmissive;if(N.setupLights(),H.isArrayCamera){const Oe=H.cameras;if(Ne.length>0)for(let We=0,rt=Oe.length;We<rt;We++){const ht=Oe[We];Vo(He,Ne,P,ht)}bn&&B.render(P);for(let We=0,rt=Oe.length;We<rt;We++){const ht=Oe[We];sl(D,P,ht,ht.viewport)}}else Ne.length>0&&Vo(He,Ne,P,H),bn&&B.render(P),sl(D,P,H)}J!==null&&j===0&&(it.updateMultisampleRenderTarget(J),it.updateRenderTargetMipmap(J)),ee&&z.end(k),P.isScene===!0&&P.onAfterRender(k,P,H),be.resetDefaultState(),K=-1,Z=null,C.pop(),C.length>0?(N=C[C.length-1],it.setTextureUnits(N.state.textureUnits),Zt===!0&&he.setGlobalState(k.clippingPlanes,N.state.camera)):N=null,M.pop(),M.length>0?D=M[M.length-1]:D=null,$!==null&&$.renderEnd()};function Ds(P,H,oe,ee){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)oe=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)N.pushLight(P),P.castShadow&&N.pushShadow(P);else if(P.isSprite){const He=H.isArrayCamera?on:pt;if(!P.frustumCulled||P.intersectsFrustum(He)){ee&&Vt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ft);const Ne=Se.update(P),Oe=P.material;Oe.visible&&D.push(P,Ne,Oe,oe,Vt.z,null,H)}}else if(P.isMesh||P.isLine||P.isPoints){const He=H.isArrayCamera?on:pt;if(!P.frustumCulled||P.intersectsFrustum(He)){const Ne=Se.update(P),Oe=P.material;if(ee&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Vt.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Vt.copy(Ne.boundingSphere.center)),Vt.applyMatrix4(P.matrixWorld).applyMatrix4(Ft)),Array.isArray(Oe)){const We=Ne.groups;for(let rt=0,ht=We.length;rt<ht;rt++){const Xe=We[rt],gt=Oe[Xe.materialIndex];gt&&gt.visible&&D.push(P,Ne,gt,oe,Vt.z,Xe,H)}}else Oe.visible&&D.push(P,Ne,Oe,oe,Vt.z,null,H)}}}const Ue=P.children;for(let He=0,Ne=Ue.length;He<Ne;He++)Ds(Ue[He],H,oe,ee)}function sl(P,H,oe,ee){const{opaque:Q,transmissive:Ue,transparent:He}=P;N.setupLightsView(oe),Zt===!0&&he.setGlobalState(k.clippingPlanes,oe),ee&&Ie.viewport(U.copy(ee)),Q.length>0&&rs(Q,H,oe),Ue.length>0&&rs(Ue,H,oe),He.length>0&&rs(He,H,oe),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Vo(P,H,oe,ee){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[ee.id]===void 0){const Xe=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[ee.id]=new Qi(1,1,{generateMipmaps:!0,type:Xe?tr:li,minFilter:Zr,samples:Math.max(4,Dt.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const Ue=N.state.transmissionRenderTarget[ee.id],He=ee.viewport||U;Ue.setSize(He.z*k.transmissionResolutionScale,He.w*k.transmissionResolutionScale);const Ne=k.getRenderTarget(),Oe=k.getActiveCubeFace(),We=k.getActiveMipmapLevel();k.setRenderTarget(Ue),k.getClearColor(re),ge=k.getClearAlpha(),ge<1&&k.setClearColor(16777215,.5),k.clear(),bn&&B.render(oe);const rt=k.toneMapping;k.toneMapping=yr;const ht=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),N.setupLightsView(ee),Zt===!0&&he.setGlobalState(k.clippingPlanes,ee),rs(P,oe,ee),it.updateMultisampleRenderTarget(Ue),it.updateRenderTargetMipmap(Ue),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let gt=0,Gt=H.length;gt<Gt;gt++){const Pt=H[gt],{object:Ct,geometry:Qt,material:je,group:cn}=Pt;if(je.side===gr&&Ct.layers.test(ee.layers)){const Ke=je.side;je.side=Jn,je.needsUpdate=!0,Ho(Ct,oe,ee,Qt,je,cn),je.side=Ke,je.needsUpdate=!0,Xe=!0}}Xe===!0&&(it.updateMultisampleRenderTarget(Ue),it.updateRenderTargetMipmap(Ue))}k.setRenderTarget(Ne,Oe,We),k.setClearColor(re,ge),ht!==void 0&&(ee.viewport=ht),k.toneMapping=rt}function rs(P,H,oe){const ee=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Ue=P.length;Q<Ue;Q++){const He=P[Q],{object:Ne,geometry:Oe,group:We}=He;let rt=He.material;rt.allowOverride===!0&&ee!==null&&(rt=ee),Ne.layers.test(oe.layers)&&Ho(Ne,H,oe,Oe,rt,We)}}function Ho(P,H,oe,ee,Q,Ue){$!==null&&Q.isNodeMaterial&&$.setObject(P,Q),P.onBeforeRender(k,H,oe,ee,Q,Ue),P.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Q.onBeforeRender(k,H,oe,ee,P,Ue),Q.transparent===!0&&Q.side===gr&&Q.forceSinglePass===!1?(Q.side=Jn,Q.needsUpdate=!0,k.renderBufferDirect(oe,H,ee,Q,P,Ue),Q.side=Rs,Q.needsUpdate=!0,k.renderBufferDirect(oe,H,ee,Q,P,Ue),Q.side=gr):k.renderBufferDirect(oe,H,ee,Q,P,Ue),P.onAfterRender(k,H,oe,ee,Q,Ue)}function Go(P){let H=0;for(const oe of P)oe.texture!==null&&H++;return H}function ss(P,H,oe){H.isScene!==!0&&(H=un);const ee=Qe.get(P),Q=N.state.lights,Ue=N.state.shadowsArray,He=Q.state.version,Ne=me.getParameters(P,Q.state,Ue,H,oe,N.state.lightProbeGridArray),Oe=me.getProgramCacheKey(Ne);let We=ee.programs;ee.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?H.environment:null,ee.fog=H.fog;const rt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ee.envMap=I.get(P.envMap||ee.environment,rt),ee.envMapRotation=ee.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,We===void 0&&(P.addEventListener("dispose",yt),We=new Map,ee.programs=We,ee.programVariants=new Map);let ht=We.get(Oe);if(ht!==void 0){if(ee.currentProgram===ht&&ee.lightsStateVersion===He)return ol(P,Ne),ht}else Ne.uniforms=me.getUniforms(P),$!==null&&P.isNodeMaterial&&$.build(P,oe,Ne),P.onBeforeCompile(Ne,k),ht=me.acquireProgram(Ne,Oe),We.set(Oe,ht),ee.uniforms=Ne.uniforms;const Xe=ee.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xe.clippingPlanes=he.uniform),ol(P,Ne),ee.needsLights=Ns(P),ee.lightsStateVersion=He,ee.needsLights&&(Xe.ambientLightColor.value=Q.state.ambient,Xe.lightProbe.value=Q.state.probe,Xe.sunLights.value=Q.state.sun,Xe.sunLightShadows.value=Q.state.sunShadow,Xe.directionalLights.value=Q.state.directional,Xe.directionalLightShadows.value=Q.state.directionalShadow,Xe.spotLights.value=Q.state.spot,Xe.spotLightShadows.value=Q.state.spotShadow,Xe.rectAreaLights.value=Q.state.rectArea,Xe.ltc_1.value=Q.state.rectAreaLTC1,Xe.ltc_2.value=Q.state.rectAreaLTC2,Xe.pointLights.value=Q.state.point,Xe.pointLightShadows.value=Q.state.pointShadow,Xe.hemisphereLights.value=Q.state.hemi,Xe.sunShadowMatrix.value=Q.state.sunShadowMatrix,Xe.sunShadowCascade.value=Q.state.sunShadowCascade,Xe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Xe.spotLightMatrix.value=Q.state.spotLightMatrix,Xe.spotLightMap.value=Q.state.spotLightMap,Xe.pointShadowMatrix.value=Q.state.pointShadowMatrix),ee.numLightProbeGrids=Go(N.state.lightProbeGridArray),ee.currentProgram=ht,ee.uniformsList=null,ht}function Ec(P,H,oe,ee,Q){const Ue=Qe.get(P),He=Ue.currentProgram.id+","+ee+","+Q;let Ne=Ue.programVariants.get(He);return Ne===void 0?(Ne=ss(P,H,oe),Ue.programVariants.set(He,Ne)):(Ue.currentProgram=Ne,Ue.uniformsList=null,Ue.outputColorSpace=ee,Ue.toneMapping=Q),Ne}function Ht(P){if(P.uniformsList===null){const H=P.currentProgram.getUniforms();P.uniformsList=ju.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function ol(P,H){const oe=Qe.get(P);oe.outputColorSpace=H.outputColorSpace,oe.batching=H.batching,oe.batchingColor=H.batchingColor,oe.instancing=H.instancing,oe.instancingColor=H.instancingColor,oe.instancingMorph=H.instancingMorph,oe.skinning=H.skinning,oe.morphTargets=H.morphTargets,oe.morphNormals=H.morphNormals,oe.morphColors=H.morphColors,oe.morphTargetsCount=H.morphTargetsCount,oe.numClippingPlanes=H.numClippingPlanes,oe.numIntersection=H.numClipIntersection,oe.vertexAlphas=H.vertexAlphas,oe.vertexTangents=H.vertexTangents,oe.toneMapping=H.toneMapping}function Wo(P,H,oe,ee,Q){H.isScene!==!0&&(H=un),it.resetTextureUnits();const Ue=H.fog,He=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?H.environment:null,Ne=J===null?k.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:St.workingColorSpace,Oe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,We=I.get(ee.envMap||He,Oe),rt=ee.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ht=!!oe.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Xe=!!oe.morphAttributes.position,gt=!!oe.morphAttributes.normal,Gt=!!oe.morphAttributes.color;let Pt=yr;ee.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Pt=k.toneMapping);const Ct=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Qt=Ct!==void 0?Ct.length:0,je=Qe.get(ee),cn=N.state.lights;if(Zt===!0&&(gn===!0||P!==Z)){const At=P===Z&&ee.id===K;he.setState(ee,P,At)}let Ke=!1,zi=!1;ee.version===je.__version?je.needsLights&&je.lightsStateVersion!==cn.state.version||Q.isBatchedMesh&&je.batching===!1||!Q.isBatchedMesh&&je.batching===!0||Q.isBatchedMesh&&je.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&je.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&je.instancing===!1||!Q.isInstancedMesh&&je.instancing===!0||Q.isSkinnedMesh&&je.skinning===!1||!Q.isSkinnedMesh&&je.skinning===!0||Q.isInstancedMesh&&je.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&je.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&je.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&je.instancingMorph===!1&&Q.morphTexture!==null||je.envMap!==We||ee.fog===!0&&je.fog!==Ue||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==he.numPlanes||je.numIntersection!==he.numIntersection)||je.vertexAlphas!==rt||je.vertexTangents!==ht||je.morphTargets!==Xe||je.morphNormals!==gt||je.morphColors!==Gt||je.morphTargetsCount!==Qt||je.numLightProbeGrids!==Go(N.state.lightProbeGridArray)?Ke=!0:(je.outputColorSpace!==Ne||je.toneMapping!==Pt)&&(zi=!0):(Ke=!0,je.__version=ee.version);let dn=je.currentProgram;(Ke===!0||zi===!0)&&(dn=zi===!0?Ec(ee,H,Q,Ne,Pt):ss(ee,H,Q),$&&ee.isNodeMaterial&&$.onUpdateProgram(ee,dn,je));let wr=!1,Ti=!1,Vi=!1;const xt=dn.getUniforms(),nn=je.uniforms;if(Ie.useProgram(dn.program)&&(wr=!0,Ti=!0,Vi=!0),ee.id!==K&&(K=ee.id,Ti=!0),wr||Z!==P){Ie.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),xt.setValue(Y,"projectionMatrix",P.projectionMatrix),xt.setValue(Y,"viewMatrix",P.matrixWorldInverse);const It=xt.map.cameraPosition;It!==void 0&&It.setValue(Y,Wn.setFromMatrixPosition(P.matrixWorld)),Dt.logarithmicDepthBuffer&&xt.setValue(Y,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&xt.setValue(Y,"isOrthographic",P.isOrthographicCamera===!0),Z!==P&&(Z=P,Ti=!0,Vi=!0)}if(je.needsLights&&(cn.state.sunShadowMap.length>0&&xt.setValue(Y,"sunShadowMap",cn.state.sunShadowMap,it),cn.state.directionalShadowMap.length>0&&xt.setValue(Y,"directionalShadowMap",cn.state.directionalShadowMap,it),cn.state.spotShadowMap.length>0&&xt.setValue(Y,"spotShadowMap",cn.state.spotShadowMap,it),cn.state.pointShadowMap.length>0&&xt.setValue(Y,"pointShadowMap",cn.state.pointShadowMap,it)),Q.isSkinnedMesh){xt.setOptional(Y,Q,"bindMatrix"),xt.setOptional(Y,Q,"bindMatrixInverse");const At=Q.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),xt.setValue(Y,"boneTexture",At.boneTexture,it))}Q.isBatchedMesh&&(xt.setOptional(Y,Q,"batchingTexture"),xt.setValue(Y,"batchingTexture",Q._matricesTexture,it),xt.setOptional(Y,Q,"batchingIdTexture"),xt.setValue(Y,"batchingIdTexture",Q._indirectTexture,it),xt.setOptional(Y,Q,"batchingColorTexture"),Q._colorsTexture!==null&&xt.setValue(Y,"batchingColorTexture",Q._colorsTexture,it));const Pn=oe.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&pe.update(Q,oe,dn),(Ti||je.receiveShadow!==Q.receiveShadow)&&(je.receiveShadow=Q.receiveShadow,xt.setValue(Y,"receiveShadow",Q.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&H.environment!==null&&(nn.envMapIntensity.value=H.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=yL()),Ti){if(xt.setValue(Y,"toneMappingExposure",k.toneMappingExposure),je.needsLights&&al(nn,Vi),Ue&&ee.fog===!0&&Ce.refreshFogUniforms(nn,Ue),Ce.refreshMaterialUniforms(nn,ee,ve,Fe,N.state.transmissionRenderTarget[P.id]),je.needsLights&&je.numLightProbeGrids>0){const At=b;let It=0;for(const vn of N.state.lightProbeGridArray)vn.texture!==null&&(At.textures[It]=vn.texture,At.min[It]=vn.boundingBox.min,At.max[It]=vn.boundingBox.max,At.resolution[It]=vn.resolution,It++);for(const vn in At)At[vn].length=It;nn.probesSH.value=At.textures,nn.probesMin.value=At.min,nn.probesMax.value=At.max,nn.probesResolution.value=At.resolution}ju.upload(Y,Ht(je),nn,it)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ju.upload(Y,Ht(je),nn,it),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&xt.setValue(Y,"center",Q.center),xt.setValue(Y,"modelViewMatrix",Q.modelViewMatrix),xt.setValue(Y,"normalMatrix",Q.normalMatrix),xt.setValue(Y,"modelMatrix",Q.matrixWorld),ee.uniformsGroups!==void 0){const At=ee.uniformsGroups;for(let It=0,vn=At.length;It<vn;It++){const Ar=At[It];$e.update(Ar,dn),$e.bind(Ar,dn)}}return dn}function al(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.sunLights.needsUpdate=H,P.sunLightShadows.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function Ns(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(P,H,oe){const ee=Qe.get(P);ee.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Qe.get(P.texture).__webglTexture=H,Qe.get(P.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:oe,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){const oe=Qe.get(P);oe.__webglFramebuffer=H,oe.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,oe=0){J=P,ue=H,j=oe;let ee=null,Q=!1,Ue=!1;if(P){const Ne=Qe.get(P);if(Ne.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(Y.FRAMEBUFFER,Ne.__webglFramebuffer),U.copy(P.viewport),ie.copy(P.scissor),De=P.scissorTest,Ie.viewport(U),Ie.scissor(ie),Ie.setScissorTest(De),K=-1;return}else if(Ne.__webglFramebuffer===void 0)it.setupRenderTarget(P);else if(Ne.__hasExternalTextures)it.rebindTextures(P,Qe.get(P.texture).__webglTexture,Qe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const rt=P.depthTexture;if(Ne.__boundDepthTexture!==rt){if(rt!==null&&Qe.has(rt)&&(P.width!==rt.image.width||P.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(P)}}const Oe=P.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ue=!0);const We=Qe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(We[H])?ee=We[H][oe]:ee=We[H],Q=!0):P.samples>0&&it.useMultisampledRTT(P)===!1?ee=Qe.get(P).__webglMultisampledFramebuffer:Array.isArray(We)?ee=We[oe]:ee=We,U.copy(P.viewport),ie.copy(P.scissor),De=P.scissorTest}else U.copy(et).multiplyScalar(ve).floor(),ie.copy(Tt).multiplyScalar(ve).floor(),De=wt;if(oe!==0&&(ee=le),Ie.bindFramebuffer(Y.FRAMEBUFFER,ee)&&Ie.drawBuffers(P,ee),Ie.viewport(U),Ie.scissor(ie),Ie.setScissorTest(De),Q){const Ne=Qe.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ne.__webglTexture,oe)}else if(Ue){const Ne=H;for(let Oe=0;Oe<P.textures.length;Oe++){const We=Qe.get(P.textures[Oe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Oe,We.__webglTexture,oe,Ne)}}else if(P!==null&&oe!==0){const Ne=Qe.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ne.__webglTexture,oe)}K=-1};function ll(P){const H=Qe.get(P);return(H.__readFormat!==P.format||H.__readType!==P.type)&&(H.__readFormat=P.format,H.__readType=P.type,H.__formatReadable=Dt.textureFormatReadable(P.format),H.__typeReadable=Dt.textureTypeReadable(P.type)),H}this.readRenderTargetPixels=function(P,H,oe,ee,Q,Ue,He,Ne=0){if(!(P&&P.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Qe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Ie.bindFramebuffer(Y.FRAMEBUFFER,Oe);try{const We=P.textures[Ne],rt=We.format,ht=We.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne);const Xe=ll(We);if(Xe.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-ee&&oe>=0&&oe<=P.height-Q&&Y.readPixels(H,oe,ee,Q,we.convert(rt),we.convert(ht),Ue)}finally{const We=J!==null?Qe.get(J).__webglFramebuffer:null;Ie.bindFramebuffer(Y.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(P,H,oe,ee,Q,Ue,He,Ne=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Qe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(H>=0&&H<=P.width-ee&&oe>=0&&oe<=P.height-Q){Ie.bindFramebuffer(Y.FRAMEBUFFER,Oe);const We=P.textures[Ne],rt=We.format,ht=We.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne);const Xe=ll(We);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,gt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ue.byteLength,Y.STREAM_READ),Y.readPixels(H,oe,ee,Q,we.convert(rt),we.convert(ht),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const Gt=J!==null?Qe.get(J).__webglFramebuffer:null;Ie.bindFramebuffer(Y.FRAMEBUFFER,Gt);const Pt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await BR(Y,Pt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,gt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ue),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(gt),Y.deleteSync(Pt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,oe=0){const ee=Math.pow(2,-oe),Q=Math.floor(P.image.width*ee),Ue=Math.floor(P.image.height*ee),He=H!==null?H.x:0,Ne=H!==null?H.y:0;it.setTexture2D(P,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,oe,0,0,He,Ne,Q,Ue),Ie.unbindTexture()},this.copyTextureToTexture=function(P,H,oe=null,ee=null,Q=0,Ue=0){let He,Ne,Oe,We,rt,ht,Xe,gt,Gt;const Pt=P.isCompressedTexture?P.mipmaps[Ue]:P.image;if(oe!==null)He=oe.max.x-oe.min.x,Ne=oe.max.y-oe.min.y,Oe=oe.isBox3?oe.max.z-oe.min.z:1,We=oe.min.x,rt=oe.min.y,ht=oe.isBox3?oe.min.z:0;else{const xt=Math.pow(2,-Q);He=Math.floor(Pt.width*xt),Ne=Math.floor(Pt.height*xt),P.isDataArrayTexture?Oe=Pt.depth:P.isData3DTexture?Oe=Math.floor(Pt.depth*xt):Oe=1,We=0,rt=0,ht=0}ee!==null?(Xe=ee.x,gt=ee.y,Gt=ee.z):(Xe=0,gt=0,Gt=0);const Ct=we.convert(H.format),Qt=we.convert(H.type);let je;H.isData3DTexture?(it.setTexture3D(H,0),je=Y.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(it.setTexture2DArray(H,0),je=Y.TEXTURE_2D_ARRAY):(it.setTexture2D(H,0),je=Y.TEXTURE_2D),Ie.activeTexture(Y.TEXTURE0),Ie.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,H.flipY),Ie.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ie.pixelStorei(Y.UNPACK_ALIGNMENT,H.unpackAlignment);const cn=Ie.getParameter(Y.UNPACK_ROW_LENGTH),Ke=Ie.getParameter(Y.UNPACK_IMAGE_HEIGHT),zi=Ie.getParameter(Y.UNPACK_SKIP_PIXELS),dn=Ie.getParameter(Y.UNPACK_SKIP_ROWS),wr=Ie.getParameter(Y.UNPACK_SKIP_IMAGES);Ie.pixelStorei(Y.UNPACK_ROW_LENGTH,Pt.width),Ie.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Pt.height),Ie.pixelStorei(Y.UNPACK_SKIP_PIXELS,We),Ie.pixelStorei(Y.UNPACK_SKIP_ROWS,rt),Ie.pixelStorei(Y.UNPACK_SKIP_IMAGES,ht);const Ti=P.isDataArrayTexture||P.isData3DTexture,Vi=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){const xt=Qe.get(P),nn=Qe.get(H),Pn=Qe.get(xt.__renderTarget),At=Qe.get(nn.__renderTarget);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let It=0;It<Oe;It++)Ti&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Qe.get(P).__webglTexture,Q,ht+It),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Qe.get(H).__webglTexture,Ue,Gt+It)),Y.blitFramebuffer(We,rt,We+He,rt+Ne,Xe,gt,Xe+He,gt+Ne,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(Q!==0||P.isRenderTargetTexture||Qe.has(P)){const xt=Qe.get(P),nn=Qe.get(H);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,V),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,q);for(let Pn=0;Pn<Oe;Pn++)Ti?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,xt.__webglTexture,Q,ht+Pn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,xt.__webglTexture,Q),Vi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,nn.__webglTexture,Ue,Gt+Pn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,nn.__webglTexture,Ue),Q!==0?Y.blitFramebuffer(We,rt,We+He,rt+Ne,Xe,gt,Xe+He,gt+Ne,Y.COLOR_BUFFER_BIT,Y.NEAREST):Vi?Y.copyTexSubImage3D(je,Ue,Xe,gt,Gt+Pn,We,rt,He,Ne):Y.copyTexSubImage2D(je,Ue,Xe,gt,We,rt,He,Ne);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Vi?P.isDataTexture||P.isData3DTexture?Y.texSubImage3D(je,Ue,Xe,gt,Gt,He,Ne,Oe,Ct,Qt,Pt.data):H.isCompressedArrayTexture?Y.compressedTexSubImage3D(je,Ue,Xe,gt,Gt,He,Ne,Oe,Ct,Pt.data):Y.texSubImage3D(je,Ue,Xe,gt,Gt,He,Ne,Oe,Ct,Qt,Pt):P.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ue,Xe,gt,He,Ne,Ct,Qt,Pt.data):P.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ue,Xe,gt,Pt.width,Pt.height,Ct,Pt.data):Y.texSubImage2D(Y.TEXTURE_2D,Ue,Xe,gt,He,Ne,Ct,Qt,Pt);Ie.pixelStorei(Y.UNPACK_ROW_LENGTH,cn),Ie.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ke),Ie.pixelStorei(Y.UNPACK_SKIP_PIXELS,zi),Ie.pixelStorei(Y.UNPACK_SKIP_ROWS,dn),Ie.pixelStorei(Y.UNPACK_SKIP_IMAGES,wr),Ue===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&Y.generateMipmap(je),Ie.unbindTexture()},this.initRenderTarget=function(P){Qe.get(P).__webglFramebuffer===void 0&&it.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?it.setTextureCube(P,0):P.isData3DTexture?it.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?it.setTexture2DArray(P,0):it.setTexture2D(P,0),Ie.unbindTexture()},this.resetState=function(){ue=0,j=0,J=null,Ie.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}const SL=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,ML=`
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform vec2 uResolution;

  // Smooth organic wave field for flowing satin-silk folds
  float waveField(vec2 p, float t) {
    float w = 0.0;
    w += sin(p.x * 2.4 + t * 0.45 + sin(p.y * 1.8 - t * 0.3));
    w += 0.55 * cos(p.y * 3.1 - t * 0.35 + sin(p.x * 2.2 + t * 0.25));
    w += 0.35 * sin((p.x + p.y) * 3.8 + t * 0.5);
    return w / 1.9;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    vec2 mouseOffset = (uMouse - 0.5) * 0.25;

    float t = uTime * 0.55;
    vec2 p = uv + mouseOffset + vec2(0.0, uScroll * 0.35);

    float f1 = waveField(p * 1.15, t);
    float f2 = waveField(p * 1.75 + vec2(f1 * 0.45, -f1 * 0.35), t * 0.85);
    float silk = 0.5 + 0.5 * sin(f2 * 2.2 + 0.6);

    // Luxury blush-ivory, dusty rose-quartz, and warm champagne palette
    vec3 ivoryBase = vec3(0.985, 0.958, 0.942);
    vec3 blushSilk = vec3(0.955, 0.895, 0.875);
    vec3 champagneGlow = vec3(0.945, 0.885, 0.805);
    vec3 sageWhisper = vec3(0.910, 0.932, 0.915);

    vec3 col = mix(ivoryBase, blushSilk, smoothstep(0.15, 0.85, silk));
    col = mix(col, champagneGlow, 0.35 * smoothstep(0.45, 0.95, f1 * 0.5 + 0.5));
    col = mix(col, sageWhisper, 0.16 * smoothstep(0.2, 0.9, sin(p.x * 1.5 - p.y * 1.2 + t * 0.3) * 0.5 + 0.5));

    // Soft radial vignette & cursor specular warmth
    float distMouse = length(uv - mouseOffset * 1.4);
    float cursorGlow = exp(-distMouse * 2.2) * 0.065;
    col += vec3(0.96, 0.88, 0.78) * cursorGlow;

    gl_FragColor = vec4(col, 1.0);
  }
`,EL=`
  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  uniform float uTime;
  uniform float uPixelRatio;

  void main() {
    vColor = aColor;
    vec3 pos = position;
    pos.y += sin(uTime * 0.35 + aPhase) * 0.25;
    pos.x += cos(uTime * 0.28 + aPhase * 1.3) * 0.18;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0));
    vAlpha = 0.35 + 0.4 * (0.5 + 0.5 * sin(uTime * 1.2 + aPhase * 2.0));
  }
`,TL=`
  precision mediump float;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float glow = pow(1.0 - dist * 2.0, 2.2);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;function wL(){const n=Te.useRef(null);return Te.useEffect(()=>{const e=n.current;if(!e)return;let t,r;try{t=new ES({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{return}const o=Math.min(window.devicePixelRatio||1,2);t.setPixelRatio(o),t.setSize(window.innerWidth,window.innerHeight),t.domElement.style.display="block",t.domElement.style.width="100%",t.domElement.style.height="100%",e.appendChild(t.domElement);const l=new Kh,u=new $p(-1,1,1,-1,0,1),d={uTime:{value:0},uMouse:{value:new ft(.5,.5)},uScroll:{value:0},uResolution:{value:new ft(window.innerWidth,window.innerHeight)}},f=new nl(2,2),h=new Tr({vertexShader:SL,fragmentShader:ML,uniforms:d,depthWrite:!1,depthTest:!1});l.add(new Mi(f,h));const m=new Kh,v=new ai(50,window.innerWidth/Math.max(window.innerHeight,1),.1,40);v.position.z=8;const g=160,_=new Float32Array(g*3),E=new Float32Array(g),T=new Float32Array(g),y=new Float32Array(g*3),S=[new ct("#D5AF7A"),new ct("#DDA6A0"),new ct("#FFFFFF"),new ct("#C4B1D0")];for(let q=0;q<g;q+=1){_[q*3]=(Math.random()-.5)*16,_[q*3+1]=(Math.random()-.5)*12,_[q*3+2]=(Math.random()-.5)*6,E[q]=4+Math.random()*14,T[q]=Math.random()*Math.PI*2;const ue=S[q%S.length];y[q*3]=ue.r,y[q*3+1]=ue.g,y[q*3+2]=ue.b}const w=new Ei;w.setAttribute("position",new Oi(_,3)),w.setAttribute("aScale",new Oi(E,1)),w.setAttribute("aPhase",new Oi(T,1)),w.setAttribute("aColor",new Oi(y,3));const L={uTime:{value:0},uPixelRatio:{value:o}},b=new Tr({vertexShader:EL,fragmentShader:TL,uniforms:L,transparent:!0,depthWrite:!1,blending:Eo}),D=new mC(w,b);m.add(D);const N=new ft(.5,.5),M=new ft(.5,.5);let C=0,z=0;const k=q=>{N.x=q.clientX/Math.max(window.innerWidth,1),N.y=1-q.clientY/Math.max(window.innerHeight,1)},G=()=>{const q=Math.max(document.documentElement.scrollHeight-window.innerHeight,1);C=window.scrollY/q},$=()=>{const q=window.innerWidth,ue=Math.max(window.innerHeight,1);t.setSize(q,ue),d.uResolution.value.set(q,ue),v.aspect=q/ue,v.updateProjectionMatrix()};window.addEventListener("pointermove",k,{passive:!0}),window.addEventListener("scroll",G,{passive:!0}),window.addEventListener("resize",$,{passive:!0}),t.autoClear=!1;const le=new dS,V=()=>{r=requestAnimationFrame(V);const q=le.getElapsedTime();M.lerp(N,.045),z+=(C-z)*.05,d.uTime.value=q,d.uMouse.value.copy(M),d.uScroll.value=z,L.uTime.value=q,v.position.x=(M.x-.5)*.85,v.position.y=(M.y-.5)*.55-z*1.4,v.lookAt(0,-z*1.4,0),t.clear(),t.render(l,u),t.clearDepth(),t.render(m,v)};return V(),()=>{cancelAnimationFrame(r),window.removeEventListener("pointermove",k),window.removeEventListener("scroll",G),window.removeEventListener("resize",$),f.dispose(),h.dispose(),w.dispose(),b.dispose(),t.dispose(),t.domElement.parentNode===e&&e.removeChild(t.domElement)}},[]),F.jsx("div",{ref:n,"aria-hidden":"true",className:"pointer-events-none fixed inset-0 z-0"})}function AL(n){return Qn({attr:{viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true"},child:[{tag:"path",attr:{fillRule:"evenodd",d:"M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",clipRule:"evenodd"},child:[]}]})(n)}function RL(n){return Qn({attr:{viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":"true"},child:[{tag:"path",attr:{fillRule:"evenodd",d:"M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM9 15a1 1 0 011-1h6a1 1 0 110 2h-6a1 1 0 01-1-1z",clipRule:"evenodd"},child:[]}]})(n)}function uc(n){return Qn({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M255.157 123c-68.66 0-137.1 18.922-182.867 55.275.234 14.35 1.818 35.624 9.332 48.23 110.634-60.336 236.436-60.336 347.07 0 7.513-12.606 9.098-33.88 9.332-48.23C392.257 141.922 323.817 123 255.157 123zm199.81 76.057c-.324 2.98-.718 6.02-1.246 9.082-2.226 12.93-6.213 26.458-15.99 35.98-14.436 18.637-40.806 30.462-72.858 38.603C332.392 290.973 293.79 295 255.157 295c-38.632 0-77.235-4.028-109.715-12.277-31.907-8.104-58.17-19.868-72.648-38.36-11.983-11.982-16.234-28.786-17.77-43.857-13.73 27.256-11.503 62.122.672 98.648C69.988 342.03 129.406 389 255.156 389c125.75 0 185.17-46.97 199.462-89.846l.1-.297.12-.287c15.134-36.712 15.61-71.983.13-99.513z"},child:[]}]})(n)}function CL(n){return Qn({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M191.02 25.346l-22.9 34.35h30.714l22.9-34.35H191.02zm52.347 0l-22.898 34.35h71.06l-22.897-34.35h-25.266zm46.9 0l22.9 34.35h30.714l-22.9-34.35h-30.714zm-117.234 52.35l50.115 50.115-25.058-50.115h-25.057zm45.182 0L256 153.265l37.785-75.57h-75.57zm95.695 0l-25.058 50.115 50.115-50.115H313.91zm-134.435 31.898C109.163 139.5 59.693 209.29 59.693 290.348c0 108.185 88.122 196.306 196.307 196.306 108.185 0 196.307-88.12 196.307-196.306 0-81.057-49.47-150.848-119.782-180.754l-30.517 30.517c64.397 19.592 111.037 79.292 111.037 150.238 0 86.966-70.08 157.045-157.045 157.045-86.966 0-157.045-70.08-157.045-157.045 0-70.946 46.64-130.646 111.037-150.237l-30.517-30.516z"},child:[]}]})(n)}function bL(){const{lang:n,setLang:e}=nr();return F.jsxs("div",{className:"inline-flex items-center rounded-full border border-mauve/45 bg-ivory-paper/85 p-0.5 text-[11px] font-medium shadow-sm",role:"group","aria-label":"Language selector",children:[F.jsx("button",{type:"button",onClick:()=>e("en"),"aria-pressed":n==="en",className:`rounded-full px-2.5 py-1 transition-all ${n==="en"?"bg-mauve-deep text-ivory-paper font-semibold shadow-sm":"text-ink-soft hover:text-ink"}`,children:"EN"}),F.jsx("button",{type:"button",onClick:()=>e("hi"),"aria-pressed":n==="hi",className:`rounded-full px-2.5 py-1 transition-all ${n==="hi"?"bg-mauve-deep text-ivory-paper font-semibold shadow-sm":"text-ink-soft hover:text-ink"}`,children:"हिंदी"})]})}function PL(){const{content:n}=nr(),[e,t]=Te.useState(!1),[r,o]=Te.useState(!1);Te.useEffect(()=>{const u=()=>{t(window.scrollY>40)};return u(),window.addEventListener("scroll",u,{passive:!0}),()=>window.removeEventListener("scroll",u)},[]);const l=()=>{o(!1)};return F.jsxs("header",{className:`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${e?"bg-ivory-paper/90 backdrop-blur-md border-b border-mauve/25 shadow-sm py-3":"bg-transparent py-5"}`,children:[F.jsxs("div",{className:"mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8",children:[F.jsxs("a",{href:"#home",className:"group flex items-center gap-2.5 text-ink focus:outline-none",children:[F.jsx("span",{className:"flex h-9 w-9 items-center justify-center rounded-full border border-mauve/55 bg-ivory-paper/85 text-mauve-deep shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:border-mauve-deep",children:F.jsx(CL,{className:"text-lg"})}),F.jsx("span",{className:"font-serif text-xl sm:text-2xl font-semibold uppercase tracking-[0.16em] text-antique-gradient leading-none",children:n.couple.monogram})]}),F.jsx("nav",{className:"hidden md:flex items-center gap-7","aria-label":"Main navigation",children:n.navigation.map(u=>F.jsx("a",{href:u.href,className:"relative text-xs uppercase tracking-[0.2em] text-ink-soft transition-colors hover:text-mauve-deep after:absolute after:-bottom-1.5 after:left-0 after:h-[1px] after:w-0 after:bg-mauve-deep after:transition-all after:duration-300 hover:after:w-full",children:u.label},u.href))}),F.jsxs("div",{className:"flex items-center gap-2.5 sm:gap-3",children:[F.jsx(bL,{}),F.jsx("a",{href:"#date",className:"hidden md:inline-block rounded-full border border-mauve-deep/45 bg-ivory-paper/85 px-5 py-2 text-xs font-medium uppercase tracking-[0.18em] text-mauve-deep transition-all hover:bg-mauve-deep hover:text-ivory-paper shadow-sm",children:n.navCta}),F.jsx("button",{type:"button",onClick:()=>o(u=>!u),"aria-label":r?"Close navigation menu":"Open navigation menu","aria-expanded":r,className:"md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-mauve/45 bg-ivory-paper/85 text-mauve-deep transition hover:border-mauve-deep",children:r?F.jsx(AL,{className:"text-xl"}):F.jsx(RL,{className:"text-xl"})})]})]}),F.jsx(Zx,{children:r&&F.jsx(zt.nav,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:{duration:.28},"aria-label":"Mobile navigation",className:"md:hidden overflow-hidden border-t border-mauve/25 bg-ivory-paper/95 backdrop-blur-lg",children:F.jsx("div",{className:"flex flex-col space-y-1 px-6 py-5",children:n.navigation.map(u=>F.jsx("a",{href:u.href,onClick:l,className:"rounded-lg px-3 py-2.5 text-sm uppercase tracking-[0.2em] text-ink transition hover:bg-ivory-blush hover:text-mauve-deep",children:u.label},u.href))})})})]})}function qx(n){const e=new Date(n).getTime(),t=Date.now(),r=Math.max(0,e-t);return{total:r,days:Math.floor(r/(1e3*60*60*24)),hours:Math.floor(r/(1e3*60*60)%24),minutes:Math.floor(r/(1e3*60)%60),seconds:Math.floor(r/1e3%60)}}function LL(){const{content:n}=nr(),e=n.event.isoStartDateTime,[t,r]=Te.useState(()=>qx(e));if(Te.useEffect(()=>{const l=setInterval(()=>{r(qx(e))},1e3);return()=>clearInterval(l)},[e]),t.total===0)return F.jsx("div",{className:"ivory-card mx-auto inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wider text-mauve-deep",children:F.jsx("span",{children:n.countdown.todayBanner})});const o=[{key:"days",label:n.countdown.units.days,value:t.days},{key:"hours",label:n.countdown.units.hours,value:t.hours},{key:"minutes",label:n.countdown.units.minutes,value:t.minutes},{key:"seconds",label:n.countdown.units.seconds,value:t.seconds}];return F.jsx("div",{className:"mx-auto grid max-w-md grid-cols-4 gap-2.5 sm:gap-4",role:"timer","aria-label":n.countdown.ariaLabel,children:o.map(l=>F.jsxs(zt.div,{whileHover:{y:-3},className:"ivory-card flex flex-col items-center justify-center rounded-2xl px-2 py-3 sm:px-4 sm:py-4",children:[F.jsx("span",{className:"font-serif text-2xl font-semibold text-ink sm:text-4xl tabular-nums",children:String(l.value).padStart(2,"0")}),F.jsx("span",{className:"mt-1 text-[10px] uppercase tracking-[0.2em] text-mauve-deep sm:text-xs",children:l.label})]},l.key))})}function DL({className:n=""}){const e=Te.useRef(null);return Te.useEffect(()=>{const t=e.current;if(!t)return;let r,o;try{r=new ES({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}const l=t.clientWidth||180,u=t.clientHeight||105;r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.setSize(l,u),r.toneMapping=Ip,r.toneMappingExposure=1.25,t.appendChild(r.domElement);const d=new Kh,f=new ai(34,l/u,.1,30);f.position.set(0,.25,5.2);const h=new AC("#FFF5EB",1.4);d.add(h);const m=new wx("#FFF6E3",3.4);m.position.set(3.5,4.5,5),d.add(m);const v=new wx("#F4C6C2",2);v.position.set(-4,-1.5,3),d.add(v);const g=new Tx("#FFE7B8",5,14);g.position.set(0,2.8,-2.5),d.add(g);const _=new Tx("#FFFFFF",4,10);_.position.set(1.5,1.5,3),d.add(_);const E=new So;d.add(E);const T=new Jh({color:new ct("#D9B46F"),metalness:.92,roughness:.16}),y=new Yp(.82,.105,32,96),S=new Mi(y,T);S.position.set(-.46,-.05,0),S.rotation.set(.38,.42,-.2),E.add(S);const w=new Jh({color:new ct("#D79A92"),metalness:.9,roughness:.18}),L=new Mi(y,w);L.position.set(.46,.02,.05),L.rotation.set(-.32,-.45,.22),E.add(L);const b=new So;b.position.set(0,.93,0),L.add(b);const D=new Wp(.15,.09,.12,8),N=new Mi(D,T);b.add(N);const M=new jp(.22,0),C=new SC({color:new ct("#FFFFFF"),metalness:.08,roughness:.04,clearcoat:1,clearcoatRoughness:.05,reflectivity:1,emissive:new ct("#F8E7D8"),emissiveIntensity:.28}),z=new Mi(M,C);z.position.y=.12,z.scale.set(1.05,.85,1.05),b.add(z);let k=0,G=0;const $=q=>{const ue=t.getBoundingClientRect();!ue.width||!ue.height||(k=((q.clientX-ue.left)/ue.width-.5)*2,G=((q.clientY-ue.top)/ue.height-.5)*2)};window.addEventListener("pointermove",$,{passive:!0});const le=new dS,V=()=>{o=requestAnimationFrame(V);const q=le.getElapsedTime();E.rotation.y=Math.sin(q*.7)*.28+k*.22,E.rotation.x=Math.cos(q*.55)*.12+G*.15,E.position.y=Math.sin(q*1.4)*.06,z.rotation.y=q*1.2,_.position.x=Math.cos(q*1.5)*2.5,_.position.y=Math.sin(q*1.2)*1.8+1,r.render(d,f)};return V(),()=>{cancelAnimationFrame(o),window.removeEventListener("pointermove",$),y.dispose(),T.dispose(),w.dispose(),D.dispose(),M.dispose(),C.dispose(),r.dispose(),r.domElement.parentNode===t&&t.removeChild(r.domElement)}},[]),F.jsx("div",{ref:e,"aria-hidden":"true",className:`mx-auto h-24 w-44 sm:h-28 sm:w-48 select-none ${n}`})}function Ou({className:n="",flipX:e=!1,flipY:t=!1}){const r=e?-1:1,o=t?-1:1;return F.jsxs("svg",{viewBox:"0 0 180 180",fill:"none","aria-hidden":"true",style:{transform:`scale(${r}, ${o})`},className:`pointer-events-none select-none ${n}`,children:[F.jsxs("defs",{children:[F.jsxs("linearGradient",{id:"botanicalStem",x1:"0",y1:"0",x2:"1",y2:"1",children:[F.jsx("stop",{offset:"0%",stopColor:"#6D8778",stopOpacity:"0.85"}),F.jsx("stop",{offset:"100%",stopColor:"#B48D86",stopOpacity:"0.55"})]}),F.jsxs("linearGradient",{id:"petalSoftRose",x1:"0",y1:"0",x2:"1",y2:"1",children:[F.jsx("stop",{offset:"0%",stopColor:"#F9E8E5",stopOpacity:"0.92"}),F.jsx("stop",{offset:"100%",stopColor:"#CFA19A",stopOpacity:"0.72"})]}),F.jsxs("linearGradient",{id:"leafSageFine",x1:"0",y1:"0",x2:"1",y2:"1",children:[F.jsx("stop",{offset:"0%",stopColor:"#9DB3A6",stopOpacity:"0.75"}),F.jsx("stop",{offset:"100%",stopColor:"#5C7567",stopOpacity:"0.6"})]})]}),F.jsx("path",{d:"M16 146 C24 88, 56 44, 148 18",stroke:"url(#botanicalStem)",strokeWidth:"1.35",strokeLinecap:"round"}),F.jsx("path",{d:"M28 118 C46 102, 68 92, 92 92",stroke:"url(#botanicalStem)",strokeWidth:"1",strokeLinecap:"round"}),F.jsx("path",{d:"M52 72 C56 48, 70 30, 88 20",stroke:"url(#botanicalStem)",strokeWidth:"1",strokeLinecap:"round"}),F.jsx("path",{d:"M98 30 C116 18, 136 20, 144 32 C126 38, 108 38, 98 30 Z",fill:"url(#leafSageFine)"}),F.jsx("path",{d:"M74 44 C64 26, 72 10, 86 6 C92 22, 86 36, 74 44 Z",fill:"url(#leafSageFine)"}),F.jsx("path",{d:"M40 94 C22 86, 12 70, 18 54 C34 62, 42 78, 40 94 Z",fill:"url(#leafSageFine)"}),F.jsx("path",{d:"M58 98 C72 84, 90 84, 100 94 C84 104, 68 104, 58 98 Z",fill:"url(#leafSageFine)"}),F.jsx("path",{d:"M24 128 C10 122, 4 106, 10 92 C22 100, 28 114, 24 128 Z",fill:"url(#leafSageFine)"}),F.jsxs("g",{transform:"translate(56, 56)",children:[[0,72,144,216,288].map(l=>F.jsx("path",{d:"M0 0 C-10 -12, -10 -28, 0 -30 C10 -28, 10 -12, 0 0 Z",transform:`rotate(${l})`,fill:"url(#petalSoftRose)",stroke:"#B48D86",strokeWidth:"0.6",strokeOpacity:"0.45"},l)),F.jsx("circle",{cx:"0",cy:"0",r:"5",fill:"#DFC39D"}),F.jsx("circle",{cx:"0",cy:"0",r:"2.2",fill:"#9E7944"})]}),F.jsxs("g",{transform:"translate(108, 28) scale(0.65)",children:[[0,60,120,180,240,300].map(l=>F.jsx("path",{d:"M0 0 C-8 -10, -8 -24, 0 -26 C8 -24, 8 -10, 0 0 Z",transform:`rotate(${l})`,fill:"#EAE0F0",stroke:"#9E8AA8",strokeWidth:"0.7",strokeOpacity:"0.55"},l)),F.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#D5B17E"})]}),F.jsx("circle",{cx:"136",cy:"22",r:"3",fill:"#C4A068",fillOpacity:"0.75"}),F.jsx("circle",{cx:"22",cy:"140",r:"2.5",fill:"#C4A068",fillOpacity:"0.75"}),F.jsx("circle",{cx:"88",cy:"70",r:"2",fill:"#B48D86",fillOpacity:"0.7"})]})}function NL({className:n=""}){return F.jsx("svg",{viewBox:"0 0 240 240",fill:"none","aria-hidden":"true",className:`pointer-events-none select-none ${n}`,children:F.jsxs("g",{opacity:"0.16",children:[[0,45,90,135,180,225,270,315].map(e=>F.jsx("ellipse",{cx:"120",cy:"78",rx:"28",ry:"44",transform:`rotate(${e} 120 120)`,fill:"#DFC0B9"},e)),F.jsx("circle",{cx:"120",cy:"120",r:"32",fill:"#F2DFDB"})]})})}function Io({className:n=""}){return F.jsxs("svg",{viewBox:"0 0 180 20",fill:"none","aria-hidden":"true",className:`mx-auto h-4 w-36 text-mauve-deep ${n}`,children:[F.jsx("path",{d:"M8 10 H72 M108 10 H172",stroke:"currentColor",strokeWidth:"0.85",strokeOpacity:"0.55"}),F.jsx("path",{d:"M90 3 C93 7, 98 8, 102 10 C98 12, 93 13, 90 17 C87 13, 82 12, 78 10 C82 8, 87 7, 90 3 Z",fill:"currentColor",fillOpacity:"0.7"}),F.jsx("circle",{cx:"68",cy:"10",r:"1.5",fill:"currentColor",fillOpacity:"0.6"}),F.jsx("circle",{cx:"112",cy:"10",r:"1.5",fill:"currentColor",fillOpacity:"0.6"})]})}function IL(){const{lang:n,content:e}=nr(),t=Te.useRef(null),r=ec(0),o=ec(0),l={stiffness:120,damping:18,mass:.6},u=Gv(Wv(o,[-.5,.5],[4,-4]),l),d=Gv(Wv(r,[-.5,.5],[-5,5]),l),f=y=>{var w;const S=(w=t.current)==null?void 0:w.getBoundingClientRect();S&&(r.set((y.clientX-S.left)/S.width-.5),o.set((y.clientY-S.top)/S.height-.5))},h=()=>{r.set(0),o.set(0)},{bismillah:m,bismillahTranslation:v,couple:g,event:_,venue:E,scrollLabel:T}=e;return F.jsxs("section",{id:"home",className:"relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-20 pb-14 px-3 sm:px-6",children:[F.jsxs(zt.div,{initial:{opacity:0,y:-12},animate:{opacity:1,y:0},transition:{duration:.75},className:"relative z-20 mb-5 sm:mb-7 text-center px-3",children:[F.jsx("p",{className:"font-arabic text-xl sm:text-2xl text-mauve-deep drop-shadow-sm",dir:"rtl",lang:"ar",children:m}),F.jsx("p",{className:"mt-1 text-[10px] sm:text-xs tracking-[0.16em] uppercase text-ink-soft/85",children:v})]}),F.jsxs(zt.div,{ref:t,onMouseMove:f,onMouseLeave:h,initial:{opacity:0,y:20,scale:.98},animate:{opacity:1,y:0,scale:1},transition:{duration:.85,ease:"easeOut"},style:{perspective:1100,rotateX:u,rotateY:d,transformStyle:"preserve-3d"},className:"relative z-10 mx-auto w-full max-w-[490px] px-2 sm:px-3",children:[F.jsx(Ou,{className:"absolute -top-6 -left-4 sm:-top-7 sm:-left-7 z-20 w-28 sm:w-36"}),F.jsx(Ou,{flipX:!0,className:"absolute -top-6 -right-4 sm:-top-7 sm:-right-7 z-20 w-28 sm:w-36"}),F.jsx(Ou,{flipY:!0,className:"absolute -bottom-6 -left-4 sm:-bottom-7 sm:-left-7 z-20 w-28 sm:w-36"}),F.jsx(Ou,{flipX:!0,flipY:!0,className:"absolute -bottom-6 -right-4 sm:-bottom-7 sm:-right-7 z-20 w-28 sm:w-36"}),F.jsxs("div",{className:"arch-outer-frame relative rounded-t-[250px] rounded-b-[28px] p-2.5 sm:p-4",children:[F.jsx("div",{"aria-hidden":"true",className:"absolute left-1/2 -top-1 z-10 -translate-x-1/2 h-7 w-10 rounded-b-lg border border-mauve-deep/30 bg-gradient-to-b from-[#EFE0DA] to-[#C8A69E] shadow-sm"}),F.jsx("div",{className:"rounded-t-[238px] rounded-b-[20px] border border-[#9E7872]/35 bg-[#EAD8D2]/55 p-1.5 sm:p-2.5",children:F.jsxs("div",{className:"arch-inner-paper relative overflow-hidden rounded-t-[228px] rounded-b-[14px] px-5 pt-10 pb-9 sm:px-9 sm:pt-12 sm:pb-10 text-center",children:[F.jsx(NL,{className:"absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 sm:w-68"}),F.jsxs("div",{className:"relative z-10",children:[F.jsx(DL,{className:"mb-1"}),F.jsx(Io,{className:"mb-3"}),F.jsx("h2",{className:"font-display text-base sm:text-xl font-medium tracking-[0.22em] uppercase text-ink",children:_.title}),F.jsx("p",{className:"mt-2 font-display text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-ink-soft leading-relaxed max-w-xs mx-auto",children:g.inviteEyebrow}),F.jsx("div",{className:"my-4 sm:my-5",children:F.jsxs("h1",{className:`font-serif font-semibold text-4xl sm:text-5xl leading-[1.12] text-antique-gradient ${n==="hi"?"not-italic":"italic"}`,children:[F.jsx("span",{className:"block",children:g.bride}),F.jsx("span",{className:"my-0.5 block font-serif text-xl sm:text-2xl italic text-mauve-deep",children:"&"}),F.jsx("span",{className:"block",children:g.groom})]})}),F.jsxs("div",{className:"mx-auto my-4 sm:my-5 flex max-w-[340px] items-center justify-center gap-3 sm:gap-4",children:[F.jsx("div",{className:"flex-1 border-y border-ink-soft/35 py-1 text-xs sm:text-sm font-display tracking-[0.16em] text-ink",children:_.year}),F.jsxs("div",{className:"flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 flex-col items-center justify-center rounded-full border border-ink-soft/60 bg-ivory-paper/90 shadow-sm",children:[F.jsx("span",{className:"font-serif text-xl sm:text-2xl font-semibold leading-none text-ink",children:_.dayNumber}),F.jsx("span",{className:"mt-0.5 font-display text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-ink-soft",children:_.shortMonth})]}),F.jsx("div",{className:"flex-1 border-y border-ink-soft/35 py-1 text-[10px] sm:text-xs font-display tracking-[0.08em] uppercase text-ink",children:_.timeDisplay})]}),F.jsx("p",{className:"font-display text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-ink",children:E.name}),F.jsx("p",{className:"mt-1 text-[10px] sm:text-xs tracking-[0.12em] uppercase text-ink-muted",children:E.addressLine2}),F.jsx("p",{className:"mx-auto mt-3 max-w-xs text-[11px] sm:text-xs leading-relaxed text-ink-soft/90",children:g.tagline}),F.jsx(Io,{className:"mt-4"})]})]})})]})]}),F.jsx(zt.div,{initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.75,delay:.35},className:"relative z-10 mt-8 w-full max-w-md",children:F.jsx(LL,{})}),F.jsxs(zt.a,{href:"#date","aria-label":"Scroll down to Save the Date",initial:{opacity:0},animate:{opacity:1},transition:{delay:.8},className:"relative z-10 mt-7 inline-flex flex-col items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-mauve-deep transition hover:text-ink",children:[F.jsx("span",{children:T}),F.jsx(zt.span,{animate:{y:[0,6,0]},transition:{repeat:1/0,duration:1.8,ease:"easeInOut"},children:F.jsx(eR,{className:"text-sm"})})]})]})}function UL(n){const{couple:e,event:t,venue:r}=n,o=m=>{const v=new Date(m),g=_=>String(_).padStart(2,"0");return`${v.getUTCFullYear()}${g(v.getUTCMonth()+1)}${g(v.getUTCDate())}T${g(v.getUTCHours())}${g(v.getUTCMinutes())}${g(v.getUTCSeconds())}Z`},l=m=>String(m).replace(/\\/g,"\\\\").replace(/,/g,"\\,").replace(/;/g,"\\;").replace(/\n/g,"\\n"),u=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//MehvishAndFahad//EngagementInvitation//EN","CALSCALE:GREGORIAN","METHOD:PUBLISH","BEGIN:VEVENT",`UID:engagement-mehvish-fahad-${t.year}@oasisgreenfarms`,`DTSTAMP:${o(new Date().toISOString())}`,`DTSTART:${o(t.isoStartDateTime)}`,`DTEND:${o(t.isoEndDateTime)}`,`SUMMARY:${l(`${e.bride} & ${e.groom} — Engagement & Ring Ceremony`)}`,`DESCRIPTION:${l(t.calendarDescription)}`,`LOCATION:${l(`${r.name}, ${r.addressLine1}`)}`,"STATUS:CONFIRMED","END:VEVENT","END:VCALENDAR"].join(`\r
`),d=new Blob([u],{type:"text/calendar;charset=utf-8"}),f=URL.createObjectURL(d),h=document.createElement("a");h.href=f,h.download="Mehvish-and-Fahad-Engagement-29-Dec.ics",document.body.appendChild(h),h.click(),document.body.removeChild(h),URL.revokeObjectURL(f)}function FL(){const{content:n}=nr(),{event:e,saveTheDate:t,venue:r}=n,o=Te.useMemo(()=>{const u=Number(e.dayNumber)||29,d=new Date(e.year,11,1).getDay(),f=31,h=[];for(let m=0;m<d;m+=1)h.push({key:`empty-${m}`,day:null,isTarget:!1});for(let m=1;m<=f;m+=1)h.push({key:`day-${m}`,day:m,isTarget:m===u});return h},[e.dayNumber,e.year]),l=t.weekdays;return F.jsxs("section",{id:"date",className:"relative overflow-hidden bg-ivory-blush/40 backdrop-blur-[1px] py-20 sm:py-28 px-4 sm:px-6",children:[F.jsx("div",{className:"pointer-events-none absolute inset-0 botanical-lattice opacity-55","aria-hidden":"true"}),F.jsxs("div",{className:"relative z-10 mx-auto max-w-5xl",children:[F.jsxs(zt.div,{initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.25},transition:{duration:.7},className:"text-center mb-12 sm:mb-16",children:[F.jsx("p",{className:"font-display text-xs uppercase tracking-[0.3em] text-mauve-deep font-medium",children:t.eyebrow}),F.jsx("h2",{className:"mt-3 font-serif text-3xl sm:text-5xl font-semibold text-ink",children:t.heading}),F.jsx(Io,{className:"mt-3"}),F.jsx("p",{className:"mx-auto mt-4 max-w-2xl text-sm sm:text-base text-ink-soft leading-relaxed",children:t.description})]}),F.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",children:[F.jsxs(zt.div,{initial:{opacity:0,x:-24},whileInView:{opacity:1,x:0},viewport:{once:!0,amount:.25},transition:{duration:.7},className:"lg:col-span-6 ivory-card rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden",children:[F.jsx("div",{className:"pointer-events-none absolute top-4 left-4 h-7 w-7 border-t border-l border-mauve/55 rounded-tl-xl"}),F.jsx("div",{className:"pointer-events-none absolute bottom-4 right-4 h-7 w-7 border-b border-r border-mauve/55 rounded-br-xl"}),F.jsxs("div",{className:"inline-flex items-center gap-2 rounded-full border border-mauve/40 bg-ivory-blush/80 px-4 py-1 text-xs uppercase tracking-[0.2em] text-mauve-deep",children:[F.jsx(uc,{className:"text-base text-gold-dark"}),F.jsx("span",{children:e.title})]}),F.jsxs("div",{className:"my-6",children:[F.jsx("span",{className:"block font-serif text-7xl sm:text-8xl font-bold leading-none text-antique-gradient",children:e.dayNumber}),F.jsx("span",{className:"mt-2 block font-serif italic text-3xl sm:text-4xl text-mauve-deep",children:e.monthName}),F.jsx("span",{className:"mt-1 block text-xs uppercase tracking-[0.3em] text-ink-muted",children:e.weekday})]}),F.jsxs("div",{className:"space-y-3 border-t border-mauve/25 pt-6 text-sm text-ink-soft",children:[F.jsxs("div",{className:"flex items-center justify-center gap-2.5",children:[F.jsx(lh,{className:"text-mauve-deep shrink-0"}),F.jsx("span",{className:"font-semibold text-ink",children:r.name})]}),F.jsxs("div",{className:"flex items-center justify-center gap-2.5",children:[F.jsx(Py,{className:"text-sage shrink-0"}),F.jsx("span",{children:e.timeDisplay})]}),F.jsx("p",{className:"text-xs italic text-ink-muted",children:e.ceremonyNote})]}),F.jsxs(zt.button,{type:"button",onClick:()=>UL(n),whileHover:{scale:1.03},whileTap:{scale:.97},className:"mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bg-mauve-shimmer px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-ivory-paper shadow-soft transition hover:opacity-95",children:[F.jsx(tR,{className:"text-base"}),F.jsx("span",{children:t.buttonLabel})]})]}),F.jsxs(zt.div,{initial:{opacity:0,x:24},whileInView:{opacity:1,x:0},viewport:{once:!0,amount:.25},transition:{duration:.7,delay:.1},className:"lg:col-span-6 ivory-card rounded-3xl p-6 sm:p-8 text-ink",children:[F.jsxs("div",{className:"flex items-center justify-between border-b border-mauve/25 pb-4 mb-5",children:[F.jsxs("div",{children:[F.jsx("p",{className:"text-[11px] uppercase tracking-[0.22em] text-sage font-semibold",children:t.calendarMarkLabel}),F.jsxs("h3",{className:"font-serif text-2xl sm:text-3xl font-bold text-ink",children:[e.monthName," ",e.year]})]}),F.jsx("div",{className:"flex h-12 w-12 items-center justify-center rounded-2xl border border-mauve/35 bg-ivory-blush text-mauve-deep shadow-sm",children:F.jsx(uc,{className:"text-2xl"})})]}),F.jsx("div",{className:"grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase tracking-wider text-mauve-deep mb-2",children:l.map(u=>F.jsx("div",{className:"py-1",children:u},u))}),F.jsx("div",{className:"grid grid-cols-7 gap-1.5 sm:gap-2 text-center",children:o.map(u=>u.day?F.jsxs("div",{className:`relative flex h-9 sm:h-11 items-center justify-center rounded-full text-sm font-medium transition ${u.isTarget?"bg-mauve-deep text-ivory-paper font-bold shadow-md ring-2 ring-gold-light ring-offset-2 ring-offset-ivory-paper":"text-ink-soft hover:bg-ivory-blush"}`,children:[F.jsx("span",{children:u.day}),u.isTarget&&F.jsx(zt.span,{animate:{scale:[1,1.24,1],opacity:[.85,.2,.85]},transition:{repeat:1/0,duration:2.2},className:"pointer-events-none absolute inset-0 rounded-full border-2 border-mauve"})]},u.key):F.jsx("div",{className:"h-9 sm:h-11"},u.key))}),F.jsxs("div",{className:"mt-6 flex items-center justify-between rounded-2xl border border-mauve/25 bg-ivory-blush/80 px-4 py-3 text-xs sm:text-sm text-ink",children:[F.jsxs("div",{className:"flex items-center gap-2.5",children:[F.jsx("span",{className:"h-3 w-3 rounded-full bg-mauve-deep ring-2 ring-gold-light"}),F.jsxs("span",{className:"font-semibold",children:[e.fullDateDisplay," — ",e.title]})]}),F.jsx("span",{className:"hidden sm:inline font-serif italic text-mauve-deep",children:r.name})]})]})]})]})]})}const OL={sparkles:KA,chat:QA,heart:by,ring:uc};function kL(){const{content:n}=nr(),{story:e}=n;return F.jsxs("section",{id:"story",className:"relative overflow-hidden bg-ivory-canvas/30 py-20 sm:py-28 px-4 sm:px-6",children:[F.jsx("div",{className:"pointer-events-none absolute inset-0 botanical-lattice opacity-45","aria-hidden":"true"}),F.jsxs("div",{className:"relative z-10 mx-auto max-w-5xl",children:[F.jsxs(zt.div,{initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.25},transition:{duration:.7},className:"text-center mb-14 sm:mb-20",children:[F.jsx("p",{className:"font-display text-xs uppercase tracking-[0.3em] text-mauve-deep font-medium",children:e.eyebrow}),F.jsx("h2",{className:"mt-3 font-serif text-3xl sm:text-5xl font-semibold text-ink",children:e.heading}),F.jsx(Io,{className:"mt-3"}),F.jsx("p",{className:"mx-auto mt-4 max-w-xl text-sm sm:text-base text-ink-soft leading-relaxed",children:e.subtitle})]}),F.jsxs("div",{className:"relative",children:[F.jsx("div",{className:"absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-mauve/55 to-transparent","aria-hidden":"true"}),F.jsx("div",{className:"space-y-10 md:space-y-14",children:e.milestones.map((t,r)=>{const o=OL[t.icon]||by,l=r%2===0;return F.jsxs(zt.div,{initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.25},transition:{duration:.65,delay:r*.08},className:"relative flex items-start md:items-center",children:[F.jsx("div",{className:"absolute left-6 md:left-1/2 z-10 -translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-full border-2 border-mauve bg-ivory-paper text-mauve-deep shadow-soft",children:F.jsx(o,{className:"text-lg"})}),F.jsx("div",{className:`w-full pl-16 md:pl-0 md:w-1/2 ${l?"md:pr-12 md:text-right":"md:ml-auto md:pl-12 md:text-left"}`,children:F.jsxs(zt.div,{whileHover:{y:-4},transition:{duration:.25},className:"ivory-card rounded-2xl p-6 sm:p-7 transition-colors hover:border-mauve-deep/55",children:[F.jsx("span",{className:"inline-block rounded-full border border-sage/30 bg-sage-soft/50 px-3 py-0.5 text-[11px] uppercase tracking-[0.18em] text-sage-deep font-medium",children:t.date}),F.jsx("h3",{className:"mt-3 font-serif text-2xl sm:text-3xl font-semibold text-ink",children:t.title}),F.jsx("p",{className:"mt-2.5 text-sm leading-relaxed text-ink-soft",children:t.description})]})})]},t.id)})})]})]})]})}function BL(){const{content:n}=nr(),{venue:e}=n;return F.jsxs("section",{id:"venue",className:"relative overflow-hidden bg-ivory-blush/40 backdrop-blur-[1px] py-20 sm:py-28 px-4 sm:px-6",children:[F.jsx("div",{className:"pointer-events-none absolute inset-0 botanical-lattice opacity-50","aria-hidden":"true"}),F.jsxs("div",{className:"relative z-10 mx-auto max-w-6xl",children:[F.jsxs(zt.div,{initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.25},transition:{duration:.7},className:"text-center mb-12 sm:mb-16",children:[F.jsx("p",{className:"font-display text-xs uppercase tracking-[0.3em] text-mauve-deep font-medium",children:e.eyebrow}),F.jsx("h2",{className:"mt-3 font-serif text-3xl sm:text-5xl font-semibold text-ink",children:e.heading}),F.jsx(Io,{className:"mt-3"})]}),F.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch",children:[F.jsxs(zt.div,{initial:{opacity:0,x:-24},whileInView:{opacity:1,x:0},viewport:{once:!0,amount:.25},transition:{duration:.7},className:"lg:col-span-5 ivory-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between",children:[F.jsxs("div",{children:[F.jsx("div",{className:"inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-mauve/40 bg-ivory-blush text-mauve-deep mb-5",children:F.jsx(lh,{className:"text-xl"})}),F.jsx("h3",{className:"font-serif text-3xl sm:text-4xl font-semibold text-antique-gradient",children:e.name}),F.jsxs("div",{className:"mt-5 space-y-4 text-sm text-ink-soft",children:[F.jsxs("div",{className:"flex items-start gap-3",children:[F.jsx(lh,{className:"mt-1 text-mauve-deep shrink-0"}),F.jsxs("div",{children:[F.jsx("p",{className:"font-semibold text-ink",children:e.addressLine1}),F.jsx("p",{className:"text-ink-muted",children:e.addressLine2})]})]}),F.jsxs("div",{className:"flex items-start gap-3",children:[F.jsx(Py,{className:"mt-1 text-sage shrink-0"}),F.jsx("p",{className:"font-medium text-ink",children:e.timing})]})]})]}),F.jsxs(zt.a,{href:e.directionsUrl,target:"_blank",rel:"noopener noreferrer",whileHover:{scale:1.03},whileTap:{scale:.97},className:"mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-mauve-shimmer px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-ivory-paper shadow-soft transition hover:opacity-95",children:[F.jsx(JA,{className:"text-base"}),F.jsx("span",{children:e.directionsLabel})]})]}),F.jsx(zt.div,{initial:{opacity:0,x:24},whileInView:{opacity:1,x:0},viewport:{once:!0,amount:.25},transition:{duration:.7,delay:.1},className:"lg:col-span-7 ivory-card rounded-3xl p-2.5 sm:p-3 overflow-hidden min-h-[340px] sm:min-h-[420px] flex",children:F.jsx("iframe",{title:e.mapTitle,src:e.mapEmbedUrl,loading:"lazy",referrerPolicy:"no-referrer-when-downgrade",className:"w-full h-full min-h-[320px] rounded-2xl border-0",allowFullScreen:!0})})]})]})]})}function zL(){const{lang:n,content:e}=nr(),{couple:t,event:r,footer:o,venue:l}=e;return F.jsxs("footer",{className:"relative overflow-hidden border-t border-mauve/30 bg-ivory-canvas/55 backdrop-blur-sm pt-16 pb-12 px-4 sm:px-6 text-center",children:[F.jsx("div",{className:"pointer-events-none absolute inset-0 botanical-lattice opacity-40","aria-hidden":"true"}),F.jsxs(zt.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.7},className:"relative z-10 mx-auto max-w-3xl",children:[F.jsx("div",{className:"mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-mauve/45 bg-ivory-blush text-mauve-deep",children:F.jsx(uc,{className:"text-2xl"})}),F.jsxs("h2",{className:`font-serif font-semibold text-3xl sm:text-5xl tracking-wide text-antique-gradient ${n==="hi"?"not-italic":"italic"}`,children:[t.bride," & ",t.groom]}),F.jsx(Io,{className:"mt-3"}),F.jsx("p",{className:"mx-auto mt-4 max-w-xl font-serif text-lg sm:text-2xl italic text-ink-soft",children:o.headline}),F.jsx("div",{className:"mt-6",children:F.jsx("span",{className:"inline-block rounded-full border border-mauve/45 bg-ivory-paper px-6 py-2 text-sm font-medium tracking-[0.16em] text-mauve-deep shadow-sm",children:t.hashtag})}),F.jsxs("div",{className:"mx-auto mt-8 max-w-xl rounded-2xl border border-mauve/30 bg-ivory-paper/90 px-6 py-5 shadow-sm",children:[F.jsx("p",{className:"font-arabic text-xl sm:text-2xl text-mauve-deep",dir:"rtl",lang:"ar",children:o.duaArabic}),F.jsxs("p",{className:"mt-2 text-xs sm:text-sm italic text-ink-soft leading-relaxed",children:["“",o.duaEnglish,"”"]})]}),F.jsxs("div",{className:"mt-10 border-t border-mauve/20 pt-6 text-xs text-ink-muted space-y-1.5",children:[F.jsxs("p",{children:[r.fullDateDisplay," • ",l.name," • ",r.shortLabel]}),F.jsx("p",{className:"text-ink-soft",children:o.credit})]})]})]})}function VL(){const{content:n}=nr();return F.jsxs(zt.div,{initial:{opacity:1},exit:{opacity:0,transition:{duration:.7,ease:"easeInOut"}},className:"fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory-canvas botanical-lattice","aria-label":"Loading engagement invitation",children:[F.jsxs("div",{className:"relative flex items-center justify-center w-32 h-32",children:[F.jsx(zt.div,{animate:{rotate:360},transition:{repeat:1/0,duration:2.6,ease:"linear"},className:"absolute inset-0 rounded-full border-2 border-mauve/25 border-t-mauve-deep border-r-gold"}),F.jsx(zt.div,{animate:{rotate:-360},transition:{repeat:1/0,duration:3.6,ease:"linear"},className:"absolute inset-3 rounded-full border border-sage/25 border-b-sage"}),F.jsx("span",{className:"font-serif text-2xl font-semibold uppercase tracking-[0.14em] text-antique-gradient",children:n.couple.monogram})]}),F.jsx(zt.p,{initial:{opacity:0,y:8},animate:{opacity:1,y:0},transition:{delay:.2},className:"mt-5 font-arabic text-xl text-mauve-deep",dir:"rtl",children:n.bismillah}),F.jsx("p",{className:"mt-1 text-xs uppercase tracking-[0.28em] text-ink-muted",children:n.loaderLabel})]},"loader")}function HL(){const{content:n}=nr(),[e,t]=Te.useState(!1),r=Te.useRef(null),o=Te.useRef(null),l=Te.useRef(null);Te.useEffect(()=>()=>{l.current&&clearInterval(l.current),o.current&&o.current.close().catch(()=>{}),r.current&&r.current.pause()},[]);const u=(m,v,g=0,_=2.6)=>{const E=m.currentTime+g,T=m.createOscillator(),y=m.createGain();T.type="sine",T.frequency.setValueAtTime(v,E),y.gain.setValueAtTime(1e-4,E),y.gain.exponentialRampToValueAtTime(.035,E+.18),y.gain.exponentialRampToValueAtTime(1e-4,E+_),T.connect(y),y.connect(m.destination),T.start(E),T.stop(E+_+.05)},d=()=>{const m=window.AudioContext||window.webkitAudioContext;if(!m)return;o.current||(o.current=new m),o.current.state==="suspended"&&o.current.resume();const v=[[293.66,369.99,440,587.33],[246.94,369.99,440,493.88],[220,329.63,440,554.37],[196,293.66,369.99,493.88]];let g=0;const _=()=>{if(!o.current)return;v[g%v.length].forEach((T,y)=>{u(o.current,T,y*.42,3)}),g+=1};_(),l.current=setInterval(_,3200)},f=()=>{l.current&&(clearInterval(l.current),l.current=null)},h=()=>{const{audioUrl:m}=n.music;if(m){r.current||(r.current=new Audio(m),r.current.loop=!0,r.current.volume=.35),e?(r.current.pause(),t(!1)):(r.current.play().catch(()=>{}),t(!0));return}e?(f(),t(!1)):(d(),t(!0))};return n.music.enabled?F.jsxs(zt.button,{type:"button",onClick:h,initial:{opacity:0,scale:.8},animate:{opacity:1,scale:1},transition:{delay:1.2},whileHover:{scale:1.06},whileTap:{scale:.95},"aria-label":e?n.music.ariaMute:n.music.ariaPlay,title:e?n.music.ariaMute:n.music.ariaPlay,className:"fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full ivory-card px-4 py-2.5 text-xs font-medium text-ink shadow-soft transition hover:border-mauve-deep/60",children:[F.jsx("span",{className:`flex h-7 w-7 items-center justify-center rounded-full ${e?"bg-mauve-deep text-ivory-paper animate-pulse":"bg-mauve/20 text-mauve-deep"}`,children:e?F.jsx(ZA,{className:"text-xs"}):F.jsx($A,{className:"text-xs"})}),F.jsx("span",{className:"hidden sm:inline tracking-wide",children:e?n.music.soundOn:n.music.soundOff})]}):null}function GL(){const[n,e]=Te.useState(!0);return Te.useEffect(()=>{const t=setTimeout(()=>e(!1),1150);return()=>clearTimeout(t)},[]),F.jsx(iR,{children:F.jsxs("div",{className:"relative min-h-screen bg-ivory-canvas text-ink selection:bg-mauve/25 selection:text-ink",children:[F.jsx(Zx,{children:n&&F.jsx(VL,{})}),F.jsx(wL,{}),F.jsx(PL,{}),F.jsxs("main",{className:"relative z-10",children:[F.jsx(IL,{}),F.jsx(FL,{}),F.jsx(kL,{}),F.jsx(BL,{})]}),F.jsx(zL,{}),F.jsx(HL,{})]})})}d1.createRoot(document.getElementById("root")).render(F.jsx(Qr.StrictMode,{children:F.jsx(GL,{})}));
