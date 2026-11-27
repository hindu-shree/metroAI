(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function Px(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var vm={exports:{}},Rl={},ym={exports:{}},We={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fo=Symbol.for("react.element"),Dx=Symbol.for("react.portal"),Lx=Symbol.for("react.fragment"),Fx=Symbol.for("react.strict_mode"),Ix=Symbol.for("react.profiler"),Nx=Symbol.for("react.provider"),Ux=Symbol.for("react.context"),kx=Symbol.for("react.forward_ref"),zx=Symbol.for("react.suspense"),Bx=Symbol.for("react.memo"),Ox=Symbol.for("react.lazy"),ch=Symbol.iterator;function jx(t){return t===null||typeof t!="object"?null:(t=ch&&t[ch]||t["@@iterator"],typeof t=="function"?t:null)}var _m={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Sm=Object.assign,Mm={};function Ps(t,e,n){this.props=t,this.context=e,this.refs=Mm,this.updater=n||_m}Ps.prototype.isReactComponent={};Ps.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ps.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Em(){}Em.prototype=Ps.prototype;function Gd(t,e,n){this.props=t,this.context=e,this.refs=Mm,this.updater=n||_m}var Wd=Gd.prototype=new Em;Wd.constructor=Gd;Sm(Wd,Ps.prototype);Wd.isPureReactComponent=!0;var uh=Array.isArray,wm=Object.prototype.hasOwnProperty,Xd={current:null},Tm={key:!0,ref:!0,__self:!0,__source:!0};function Cm(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)wm.call(e,i)&&!Tm.hasOwnProperty(i)&&(r[i]=e[i]);var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){for(var c=Array(l),u=0;u<l;u++)c[u]=arguments[u+2];r.children=c}if(t&&t.defaultProps)for(i in l=t.defaultProps,l)r[i]===void 0&&(r[i]=l[i]);return{$$typeof:Fo,type:t,key:s,ref:o,props:r,_owner:Xd.current}}function Hx(t,e){return{$$typeof:Fo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function qd(t){return typeof t=="object"&&t!==null&&t.$$typeof===Fo}function Vx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var dh=/\/+/g;function ec(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Vx(""+t.key):e.toString(36)}function La(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Fo:case Dx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+ec(o,0):i,uh(r)?(n="",t!=null&&(n=t.replace(dh,"$&/")+"/"),La(r,e,n,"",function(u){return u})):r!=null&&(qd(r)&&(r=Hx(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(dh,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",uh(t))for(var l=0;l<t.length;l++){s=t[l];var c=i+ec(s,l);o+=La(s,e,n,c,r)}else if(c=jx(t),typeof c=="function")for(t=c.call(t),l=0;!(s=t.next()).done;)s=s.value,c=i+ec(s,l++),o+=La(s,e,n,c,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Yo(t,e,n){if(t==null)return t;var i=[],r=0;return La(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Gx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var $t={current:null},Fa={transition:null},Wx={ReactCurrentDispatcher:$t,ReactCurrentBatchConfig:Fa,ReactCurrentOwner:Xd};function Am(){throw Error("act(...) is not supported in production builds of React.")}We.Children={map:Yo,forEach:function(t,e,n){Yo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Yo(t,function(){e++}),e},toArray:function(t){return Yo(t,function(e){return e})||[]},only:function(t){if(!qd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};We.Component=Ps;We.Fragment=Lx;We.Profiler=Ix;We.PureComponent=Gd;We.StrictMode=Fx;We.Suspense=zx;We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Wx;We.act=Am;We.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Sm({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Xd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(c in e)wm.call(e,c)&&!Tm.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&l!==void 0?l[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){l=Array(c);for(var u=0;u<c;u++)l[u]=arguments[u+2];i.children=l}return{$$typeof:Fo,type:t.type,key:r,ref:s,props:i,_owner:o}};We.createContext=function(t){return t={$$typeof:Ux,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Nx,_context:t},t.Consumer=t};We.createElement=Cm;We.createFactory=function(t){var e=Cm.bind(null,t);return e.type=t,e};We.createRef=function(){return{current:null}};We.forwardRef=function(t){return{$$typeof:kx,render:t}};We.isValidElement=qd;We.lazy=function(t){return{$$typeof:Ox,_payload:{_status:-1,_result:t},_init:Gx}};We.memo=function(t,e){return{$$typeof:Bx,type:t,compare:e===void 0?null:e}};We.startTransition=function(t){var e=Fa.transition;Fa.transition={};try{t()}finally{Fa.transition=e}};We.unstable_act=Am;We.useCallback=function(t,e){return $t.current.useCallback(t,e)};We.useContext=function(t){return $t.current.useContext(t)};We.useDebugValue=function(){};We.useDeferredValue=function(t){return $t.current.useDeferredValue(t)};We.useEffect=function(t,e){return $t.current.useEffect(t,e)};We.useId=function(){return $t.current.useId()};We.useImperativeHandle=function(t,e,n){return $t.current.useImperativeHandle(t,e,n)};We.useInsertionEffect=function(t,e){return $t.current.useInsertionEffect(t,e)};We.useLayoutEffect=function(t,e){return $t.current.useLayoutEffect(t,e)};We.useMemo=function(t,e){return $t.current.useMemo(t,e)};We.useReducer=function(t,e,n){return $t.current.useReducer(t,e,n)};We.useRef=function(t){return $t.current.useRef(t)};We.useState=function(t){return $t.current.useState(t)};We.useSyncExternalStore=function(t,e,n){return $t.current.useSyncExternalStore(t,e,n)};We.useTransition=function(){return $t.current.useTransition()};We.version="18.3.1";ym.exports=We;var q=ym.exports;const Xx=Px(q);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qx=q,Yx=Symbol.for("react.element"),$x=Symbol.for("react.fragment"),Kx=Object.prototype.hasOwnProperty,Zx=qx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Qx={key:!0,ref:!0,__self:!0,__source:!0};function bm(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Kx.call(e,i)&&!Qx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Yx,type:t,key:s,ref:o,props:r,_owner:Zx.current}}Rl.Fragment=$x;Rl.jsx=bm;Rl.jsxs=bm;vm.exports=Rl;var a=vm.exports,lu={},Rm={exports:{}},xn={},Pm={exports:{}},Dm={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(D,Y){var ee=D.length;D.push(Y);e:for(;0<ee;){var oe=ee-1>>>1,Ee=D[oe];if(0<r(Ee,Y))D[oe]=Y,D[ee]=Ee,ee=oe;else break e}}function n(D){return D.length===0?null:D[0]}function i(D){if(D.length===0)return null;var Y=D[0],ee=D.pop();if(ee!==Y){D[0]=ee;e:for(var oe=0,Ee=D.length,Oe=Ee>>>1;oe<Oe;){var $=2*(oe+1)-1,ie=D[$],le=$+1,de=D[le];if(0>r(ie,ee))le<Ee&&0>r(de,ie)?(D[oe]=de,D[le]=ee,oe=le):(D[oe]=ie,D[$]=ee,oe=$);else if(le<Ee&&0>r(de,ee))D[oe]=de,D[le]=ee,oe=le;else break e}}return Y}function r(D,Y){var ee=D.sortIndex-Y.sortIndex;return ee!==0?ee:D.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,l=o.now();t.unstable_now=function(){return o.now()-l}}var c=[],u=[],f=1,p=null,h=3,x=!1,_=!1,M=!1,g=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,y=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(D){for(var Y=n(u);Y!==null;){if(Y.callback===null)i(u);else if(Y.startTime<=D)i(u),Y.sortIndex=Y.expirationTime,e(c,Y);else break;Y=n(u)}}function S(D){if(M=!1,m(D),!_)if(n(c)!==null)_=!0,H(P);else{var Y=n(u);Y!==null&&z(S,Y.startTime-D)}}function P(D,Y){_=!1,M&&(M=!1,d(b),b=-1),x=!0;var ee=h;try{for(m(Y),p=n(c);p!==null&&(!(p.expirationTime>Y)||D&&!E());){var oe=p.callback;if(typeof oe=="function"){p.callback=null,h=p.priorityLevel;var Ee=oe(p.expirationTime<=Y);Y=t.unstable_now(),typeof Ee=="function"?p.callback=Ee:p===n(c)&&i(c),m(Y)}else i(c);p=n(c)}if(p!==null)var Oe=!0;else{var $=n(u);$!==null&&z(S,$.startTime-Y),Oe=!1}return Oe}finally{p=null,h=ee,x=!1}}var A=!1,C=null,b=-1,B=5,v=-1;function E(){return!(t.unstable_now()-v<B)}function k(){if(C!==null){var D=t.unstable_now();v=D;var Y=!0;try{Y=C(!0,D)}finally{Y?F():(A=!1,C=null)}}else A=!1}var F;if(typeof y=="function")F=function(){y(k)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,K=W.port2;W.port1.onmessage=k,F=function(){K.postMessage(null)}}else F=function(){g(k,0)};function H(D){C=D,A||(A=!0,F())}function z(D,Y){b=g(function(){D(t.unstable_now())},Y)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(D){D.callback=null},t.unstable_continueExecution=function(){_||x||(_=!0,H(P))},t.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<D?Math.floor(1e3/D):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(D){switch(h){case 1:case 2:case 3:var Y=3;break;default:Y=h}var ee=h;h=Y;try{return D()}finally{h=ee}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(D,Y){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var ee=h;h=D;try{return Y()}finally{h=ee}},t.unstable_scheduleCallback=function(D,Y,ee){var oe=t.unstable_now();switch(typeof ee=="object"&&ee!==null?(ee=ee.delay,ee=typeof ee=="number"&&0<ee?oe+ee:oe):ee=oe,D){case 1:var Ee=-1;break;case 2:Ee=250;break;case 5:Ee=1073741823;break;case 4:Ee=1e4;break;default:Ee=5e3}return Ee=ee+Ee,D={id:f++,callback:Y,priorityLevel:D,startTime:ee,expirationTime:Ee,sortIndex:-1},ee>oe?(D.sortIndex=ee,e(u,D),n(c)===null&&D===n(u)&&(M?(d(b),b=-1):M=!0,z(S,ee-oe))):(D.sortIndex=Ee,e(c,D),_||x||(_=!0,H(P))),D},t.unstable_shouldYield=E,t.unstable_wrapCallback=function(D){var Y=h;return function(){var ee=h;h=Y;try{return D.apply(this,arguments)}finally{h=ee}}}})(Dm);Pm.exports=Dm;var Jx=Pm.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ev=q,gn=Jx;function re(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Lm=new Set,po={};function Pr(t,e){xs(t,e),xs(t+"Capture",e)}function xs(t,e){for(po[t]=e,t=0;t<e.length;t++)Lm.add(e[t])}var pi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),cu=Object.prototype.hasOwnProperty,tv=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,fh={},hh={};function nv(t){return cu.call(hh,t)?!0:cu.call(fh,t)?!1:tv.test(t)?hh[t]=!0:(fh[t]=!0,!1)}function iv(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function rv(t,e,n,i){if(e===null||typeof e>"u"||iv(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Kt(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var kt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){kt[t]=new Kt(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];kt[e]=new Kt(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){kt[t]=new Kt(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){kt[t]=new Kt(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){kt[t]=new Kt(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){kt[t]=new Kt(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){kt[t]=new Kt(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){kt[t]=new Kt(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){kt[t]=new Kt(t,5,!1,t.toLowerCase(),null,!1,!1)});var Yd=/[\-:]([a-z])/g;function $d(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Yd,$d);kt[e]=new Kt(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Yd,$d);kt[e]=new Kt(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Yd,$d);kt[e]=new Kt(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){kt[t]=new Kt(t,1,!1,t.toLowerCase(),null,!1,!1)});kt.xlinkHref=new Kt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){kt[t]=new Kt(t,1,!1,t.toLowerCase(),null,!0,!0)});function Kd(t,e,n,i){var r=kt.hasOwnProperty(e)?kt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(rv(e,n,r,i)&&(n=null),i||r===null?nv(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var yi=ev.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,$o=Symbol.for("react.element"),Yr=Symbol.for("react.portal"),$r=Symbol.for("react.fragment"),Zd=Symbol.for("react.strict_mode"),uu=Symbol.for("react.profiler"),Fm=Symbol.for("react.provider"),Im=Symbol.for("react.context"),Qd=Symbol.for("react.forward_ref"),du=Symbol.for("react.suspense"),fu=Symbol.for("react.suspense_list"),Jd=Symbol.for("react.memo"),bi=Symbol.for("react.lazy"),Nm=Symbol.for("react.offscreen"),ph=Symbol.iterator;function Us(t){return t===null||typeof t!="object"?null:(t=ph&&t[ph]||t["@@iterator"],typeof t=="function"?t:null)}var xt=Object.assign,tc;function Zs(t){if(tc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);tc=e&&e[1]||""}return`
`+tc+t}var nc=!1;function ic(t,e){if(!t||nc)return"";nc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,l=s.length-1;1<=o&&0<=l&&r[o]!==s[l];)l--;for(;1<=o&&0<=l;o--,l--)if(r[o]!==s[l]){if(o!==1||l!==1)do if(o--,l--,0>l||r[o]!==s[l]){var c=`
`+r[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=l);break}}}finally{nc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Zs(t):""}function sv(t){switch(t.tag){case 5:return Zs(t.type);case 16:return Zs("Lazy");case 13:return Zs("Suspense");case 19:return Zs("SuspenseList");case 0:case 2:case 15:return t=ic(t.type,!1),t;case 11:return t=ic(t.type.render,!1),t;case 1:return t=ic(t.type,!0),t;default:return""}}function hu(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case $r:return"Fragment";case Yr:return"Portal";case uu:return"Profiler";case Zd:return"StrictMode";case du:return"Suspense";case fu:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Im:return(t.displayName||"Context")+".Consumer";case Fm:return(t._context.displayName||"Context")+".Provider";case Qd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Jd:return e=t.displayName||null,e!==null?e:hu(t.type)||"Memo";case bi:e=t._payload,t=t._init;try{return hu(t(e))}catch{}}return null}function ov(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return hu(e);case 8:return e===Zd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Wi(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Um(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function av(t){var e=Um(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ko(t){t._valueTracker||(t._valueTracker=av(t))}function km(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Um(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Qa(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function pu(t,e){var n=e.checked;return xt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function mh(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Wi(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function zm(t,e){e=e.checked,e!=null&&Kd(t,"checked",e,!1)}function mu(t,e){zm(t,e);var n=Wi(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?gu(t,e.type,n):e.hasOwnProperty("defaultValue")&&gu(t,e.type,Wi(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function gh(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function gu(t,e,n){(e!=="number"||Qa(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Qs=Array.isArray;function ls(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Wi(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function xu(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(re(91));return xt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function xh(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(re(92));if(Qs(n)){if(1<n.length)throw Error(re(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Wi(n)}}function Bm(t,e){var n=Wi(e.value),i=Wi(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function vh(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Om(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function vu(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Om(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Zo,jm=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Zo=Zo||document.createElement("div"),Zo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Zo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function mo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var io={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},lv=["Webkit","ms","Moz","O"];Object.keys(io).forEach(function(t){lv.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),io[e]=io[t]})});function Hm(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||io.hasOwnProperty(t)&&io[t]?(""+e).trim():e+"px"}function Vm(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Hm(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var cv=xt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yu(t,e){if(e){if(cv[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(re(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(re(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(re(61))}if(e.style!=null&&typeof e.style!="object")throw Error(re(62))}}function _u(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Su=null;function ef(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Mu=null,cs=null,us=null;function yh(t){if(t=Uo(t)){if(typeof Mu!="function")throw Error(re(280));var e=t.stateNode;e&&(e=Il(e),Mu(t.stateNode,t.type,e))}}function Gm(t){cs?us?us.push(t):us=[t]:cs=t}function Wm(){if(cs){var t=cs,e=us;if(us=cs=null,yh(t),e)for(t=0;t<e.length;t++)yh(e[t])}}function Xm(t,e){return t(e)}function qm(){}var rc=!1;function Ym(t,e,n){if(rc)return t(e,n);rc=!0;try{return Xm(t,e,n)}finally{rc=!1,(cs!==null||us!==null)&&(qm(),Wm())}}function go(t,e){var n=t.stateNode;if(n===null)return null;var i=Il(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(re(231,e,typeof n));return n}var Eu=!1;if(pi)try{var ks={};Object.defineProperty(ks,"passive",{get:function(){Eu=!0}}),window.addEventListener("test",ks,ks),window.removeEventListener("test",ks,ks)}catch{Eu=!1}function uv(t,e,n,i,r,s,o,l,c){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var ro=!1,Ja=null,el=!1,wu=null,dv={onError:function(t){ro=!0,Ja=t}};function fv(t,e,n,i,r,s,o,l,c){ro=!1,Ja=null,uv.apply(dv,arguments)}function hv(t,e,n,i,r,s,o,l,c){if(fv.apply(this,arguments),ro){if(ro){var u=Ja;ro=!1,Ja=null}else throw Error(re(198));el||(el=!0,wu=u)}}function Dr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function $m(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function _h(t){if(Dr(t)!==t)throw Error(re(188))}function pv(t){var e=t.alternate;if(!e){if(e=Dr(t),e===null)throw Error(re(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return _h(r),t;if(s===i)return _h(r),e;s=s.sibling}throw Error(re(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,l=r.child;l;){if(l===n){o=!0,n=r,i=s;break}if(l===i){o=!0,i=r,n=s;break}l=l.sibling}if(!o){for(l=s.child;l;){if(l===n){o=!0,n=s,i=r;break}if(l===i){o=!0,i=s,n=r;break}l=l.sibling}if(!o)throw Error(re(189))}}if(n.alternate!==i)throw Error(re(190))}if(n.tag!==3)throw Error(re(188));return n.stateNode.current===n?t:e}function Km(t){return t=pv(t),t!==null?Zm(t):null}function Zm(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Zm(t);if(e!==null)return e;t=t.sibling}return null}var Qm=gn.unstable_scheduleCallback,Sh=gn.unstable_cancelCallback,mv=gn.unstable_shouldYield,gv=gn.unstable_requestPaint,Mt=gn.unstable_now,xv=gn.unstable_getCurrentPriorityLevel,tf=gn.unstable_ImmediatePriority,Jm=gn.unstable_UserBlockingPriority,tl=gn.unstable_NormalPriority,vv=gn.unstable_LowPriority,eg=gn.unstable_IdlePriority,Pl=null,Yn=null;function yv(t){if(Yn&&typeof Yn.onCommitFiberRoot=="function")try{Yn.onCommitFiberRoot(Pl,t,void 0,(t.current.flags&128)===128)}catch{}}var On=Math.clz32?Math.clz32:Mv,_v=Math.log,Sv=Math.LN2;function Mv(t){return t>>>=0,t===0?32:31-(_v(t)/Sv|0)|0}var Qo=64,Jo=4194304;function Js(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function nl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var l=o&~r;l!==0?i=Js(l):(s&=o,s!==0&&(i=Js(s)))}else o=n&~r,o!==0?i=Js(o):s!==0&&(i=Js(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-On(e),r=1<<n,i|=t[n],e&=~r;return i}function Ev(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wv(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-On(s),l=1<<o,c=r[o];c===-1?(!(l&n)||l&i)&&(r[o]=Ev(l,e)):c<=e&&(t.expiredLanes|=l),s&=~l}}function Tu(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function tg(){var t=Qo;return Qo<<=1,!(Qo&4194240)&&(Qo=64),t}function sc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Io(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-On(e),t[e]=n}function Tv(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-On(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function nf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-On(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var st=0;function ng(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var ig,rf,rg,sg,og,Cu=!1,ea=[],Ni=null,Ui=null,ki=null,xo=new Map,vo=new Map,Pi=[],Cv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Mh(t,e){switch(t){case"focusin":case"focusout":Ni=null;break;case"dragenter":case"dragleave":Ui=null;break;case"mouseover":case"mouseout":ki=null;break;case"pointerover":case"pointerout":xo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":vo.delete(e.pointerId)}}function zs(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Uo(e),e!==null&&rf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Av(t,e,n,i,r){switch(e){case"focusin":return Ni=zs(Ni,t,e,n,i,r),!0;case"dragenter":return Ui=zs(Ui,t,e,n,i,r),!0;case"mouseover":return ki=zs(ki,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return xo.set(s,zs(xo.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,vo.set(s,zs(vo.get(s)||null,t,e,n,i,r)),!0}return!1}function ag(t){var e=pr(t.target);if(e!==null){var n=Dr(e);if(n!==null){if(e=n.tag,e===13){if(e=$m(n),e!==null){t.blockedOn=e,og(t.priority,function(){rg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ia(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Au(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Su=i,n.target.dispatchEvent(i),Su=null}else return e=Uo(n),e!==null&&rf(e),t.blockedOn=n,!1;e.shift()}return!0}function Eh(t,e,n){Ia(t)&&n.delete(e)}function bv(){Cu=!1,Ni!==null&&Ia(Ni)&&(Ni=null),Ui!==null&&Ia(Ui)&&(Ui=null),ki!==null&&Ia(ki)&&(ki=null),xo.forEach(Eh),vo.forEach(Eh)}function Bs(t,e){t.blockedOn===e&&(t.blockedOn=null,Cu||(Cu=!0,gn.unstable_scheduleCallback(gn.unstable_NormalPriority,bv)))}function yo(t){function e(r){return Bs(r,t)}if(0<ea.length){Bs(ea[0],t);for(var n=1;n<ea.length;n++){var i=ea[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ni!==null&&Bs(Ni,t),Ui!==null&&Bs(Ui,t),ki!==null&&Bs(ki,t),xo.forEach(e),vo.forEach(e),n=0;n<Pi.length;n++)i=Pi[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Pi.length&&(n=Pi[0],n.blockedOn===null);)ag(n),n.blockedOn===null&&Pi.shift()}var ds=yi.ReactCurrentBatchConfig,il=!0;function Rv(t,e,n,i){var r=st,s=ds.transition;ds.transition=null;try{st=1,sf(t,e,n,i)}finally{st=r,ds.transition=s}}function Pv(t,e,n,i){var r=st,s=ds.transition;ds.transition=null;try{st=4,sf(t,e,n,i)}finally{st=r,ds.transition=s}}function sf(t,e,n,i){if(il){var r=Au(t,e,n,i);if(r===null)mc(t,e,i,rl,n),Mh(t,i);else if(Av(r,t,e,n,i))i.stopPropagation();else if(Mh(t,i),e&4&&-1<Cv.indexOf(t)){for(;r!==null;){var s=Uo(r);if(s!==null&&ig(s),s=Au(t,e,n,i),s===null&&mc(t,e,i,rl,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else mc(t,e,i,null,n)}}var rl=null;function Au(t,e,n,i){if(rl=null,t=ef(i),t=pr(t),t!==null)if(e=Dr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=$m(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return rl=t,null}function lg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(xv()){case tf:return 1;case Jm:return 4;case tl:case vv:return 16;case eg:return 536870912;default:return 16}default:return 16}}var Fi=null,of=null,Na=null;function cg(){if(Na)return Na;var t,e=of,n=e.length,i,r="value"in Fi?Fi.value:Fi.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Na=r.slice(t,1<i?1-i:void 0)}function Ua(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ta(){return!0}function wh(){return!1}function vn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ta:wh,this.isPropagationStopped=wh,this}return xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ta)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ta)},persist:function(){},isPersistent:ta}),e}var Ds={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},af=vn(Ds),No=xt({},Ds,{view:0,detail:0}),Dv=vn(No),oc,ac,Os,Dl=xt({},No,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Os&&(Os&&t.type==="mousemove"?(oc=t.screenX-Os.screenX,ac=t.screenY-Os.screenY):ac=oc=0,Os=t),oc)},movementY:function(t){return"movementY"in t?t.movementY:ac}}),Th=vn(Dl),Lv=xt({},Dl,{dataTransfer:0}),Fv=vn(Lv),Iv=xt({},No,{relatedTarget:0}),lc=vn(Iv),Nv=xt({},Ds,{animationName:0,elapsedTime:0,pseudoElement:0}),Uv=vn(Nv),kv=xt({},Ds,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),zv=vn(kv),Bv=xt({},Ds,{data:0}),Ch=vn(Bv),Ov={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Hv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Vv(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Hv[t])?!!e[t]:!1}function lf(){return Vv}var Gv=xt({},No,{key:function(t){if(t.key){var e=Ov[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ua(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?jv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lf,charCode:function(t){return t.type==="keypress"?Ua(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ua(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Wv=vn(Gv),Xv=xt({},Dl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ah=vn(Xv),qv=xt({},No,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lf}),Yv=vn(qv),$v=xt({},Ds,{propertyName:0,elapsedTime:0,pseudoElement:0}),Kv=vn($v),Zv=xt({},Dl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Qv=vn(Zv),Jv=[9,13,27,32],cf=pi&&"CompositionEvent"in window,so=null;pi&&"documentMode"in document&&(so=document.documentMode);var ey=pi&&"TextEvent"in window&&!so,ug=pi&&(!cf||so&&8<so&&11>=so),bh=" ",Rh=!1;function dg(t,e){switch(t){case"keyup":return Jv.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Kr=!1;function ty(t,e){switch(t){case"compositionend":return fg(e);case"keypress":return e.which!==32?null:(Rh=!0,bh);case"textInput":return t=e.data,t===bh&&Rh?null:t;default:return null}}function ny(t,e){if(Kr)return t==="compositionend"||!cf&&dg(t,e)?(t=cg(),Na=of=Fi=null,Kr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ug&&e.locale!=="ko"?null:e.data;default:return null}}var iy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ph(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!iy[t.type]:e==="textarea"}function hg(t,e,n,i){Gm(i),e=sl(e,"onChange"),0<e.length&&(n=new af("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var oo=null,_o=null;function ry(t){wg(t,0)}function Ll(t){var e=Jr(t);if(km(e))return t}function sy(t,e){if(t==="change")return e}var pg=!1;if(pi){var cc;if(pi){var uc="oninput"in document;if(!uc){var Dh=document.createElement("div");Dh.setAttribute("oninput","return;"),uc=typeof Dh.oninput=="function"}cc=uc}else cc=!1;pg=cc&&(!document.documentMode||9<document.documentMode)}function Lh(){oo&&(oo.detachEvent("onpropertychange",mg),_o=oo=null)}function mg(t){if(t.propertyName==="value"&&Ll(_o)){var e=[];hg(e,_o,t,ef(t)),Ym(ry,e)}}function oy(t,e,n){t==="focusin"?(Lh(),oo=e,_o=n,oo.attachEvent("onpropertychange",mg)):t==="focusout"&&Lh()}function ay(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ll(_o)}function ly(t,e){if(t==="click")return Ll(e)}function cy(t,e){if(t==="input"||t==="change")return Ll(e)}function uy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Hn=typeof Object.is=="function"?Object.is:uy;function So(t,e){if(Hn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!cu.call(e,r)||!Hn(t[r],e[r]))return!1}return!0}function Fh(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ih(t,e){var n=Fh(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Fh(n)}}function gg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?gg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function xg(){for(var t=window,e=Qa();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Qa(t.document)}return e}function uf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function dy(t){var e=xg(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&gg(n.ownerDocument.documentElement,n)){if(i!==null&&uf(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Ih(n,s);var o=Ih(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var fy=pi&&"documentMode"in document&&11>=document.documentMode,Zr=null,bu=null,ao=null,Ru=!1;function Nh(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ru||Zr==null||Zr!==Qa(i)||(i=Zr,"selectionStart"in i&&uf(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ao&&So(ao,i)||(ao=i,i=sl(bu,"onSelect"),0<i.length&&(e=new af("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Zr)))}function na(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Qr={animationend:na("Animation","AnimationEnd"),animationiteration:na("Animation","AnimationIteration"),animationstart:na("Animation","AnimationStart"),transitionend:na("Transition","TransitionEnd")},dc={},vg={};pi&&(vg=document.createElement("div").style,"AnimationEvent"in window||(delete Qr.animationend.animation,delete Qr.animationiteration.animation,delete Qr.animationstart.animation),"TransitionEvent"in window||delete Qr.transitionend.transition);function Fl(t){if(dc[t])return dc[t];if(!Qr[t])return t;var e=Qr[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in vg)return dc[t]=e[n];return t}var yg=Fl("animationend"),_g=Fl("animationiteration"),Sg=Fl("animationstart"),Mg=Fl("transitionend"),Eg=new Map,Uh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ki(t,e){Eg.set(t,e),Pr(e,[t])}for(var fc=0;fc<Uh.length;fc++){var hc=Uh[fc],hy=hc.toLowerCase(),py=hc[0].toUpperCase()+hc.slice(1);Ki(hy,"on"+py)}Ki(yg,"onAnimationEnd");Ki(_g,"onAnimationIteration");Ki(Sg,"onAnimationStart");Ki("dblclick","onDoubleClick");Ki("focusin","onFocus");Ki("focusout","onBlur");Ki(Mg,"onTransitionEnd");xs("onMouseEnter",["mouseout","mouseover"]);xs("onMouseLeave",["mouseout","mouseover"]);xs("onPointerEnter",["pointerout","pointerover"]);xs("onPointerLeave",["pointerout","pointerover"]);Pr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Pr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Pr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Pr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Pr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Pr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var eo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),my=new Set("cancel close invalid load scroll toggle".split(" ").concat(eo));function kh(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,hv(i,e,void 0,t),t.currentTarget=null}function wg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var l=i[o],c=l.instance,u=l.currentTarget;if(l=l.listener,c!==s&&r.isPropagationStopped())break e;kh(r,l,u),s=c}else for(o=0;o<i.length;o++){if(l=i[o],c=l.instance,u=l.currentTarget,l=l.listener,c!==s&&r.isPropagationStopped())break e;kh(r,l,u),s=c}}}if(el)throw t=wu,el=!1,wu=null,t}function ct(t,e){var n=e[Iu];n===void 0&&(n=e[Iu]=new Set);var i=t+"__bubble";n.has(i)||(Tg(e,t,2,!1),n.add(i))}function pc(t,e,n){var i=0;e&&(i|=4),Tg(n,t,i,e)}var ia="_reactListening"+Math.random().toString(36).slice(2);function Mo(t){if(!t[ia]){t[ia]=!0,Lm.forEach(function(n){n!=="selectionchange"&&(my.has(n)||pc(n,!1,t),pc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ia]||(e[ia]=!0,pc("selectionchange",!1,e))}}function Tg(t,e,n,i){switch(lg(e)){case 1:var r=Rv;break;case 4:r=Pv;break;default:r=sf}n=r.bind(null,e,n,t),r=void 0,!Eu||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function mc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var l=i.stateNode.containerInfo;if(l===r||l.nodeType===8&&l.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;o=o.return}for(;l!==null;){if(o=pr(l),o===null)return;if(c=o.tag,c===5||c===6){i=s=o;continue e}l=l.parentNode}}i=i.return}Ym(function(){var u=s,f=ef(n),p=[];e:{var h=Eg.get(t);if(h!==void 0){var x=af,_=t;switch(t){case"keypress":if(Ua(n)===0)break e;case"keydown":case"keyup":x=Wv;break;case"focusin":_="focus",x=lc;break;case"focusout":_="blur",x=lc;break;case"beforeblur":case"afterblur":x=lc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=Th;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=Fv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=Yv;break;case yg:case _g:case Sg:x=Uv;break;case Mg:x=Kv;break;case"scroll":x=Dv;break;case"wheel":x=Qv;break;case"copy":case"cut":case"paste":x=zv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=Ah}var M=(e&4)!==0,g=!M&&t==="scroll",d=M?h!==null?h+"Capture":null:h;M=[];for(var y=u,m;y!==null;){m=y;var S=m.stateNode;if(m.tag===5&&S!==null&&(m=S,d!==null&&(S=go(y,d),S!=null&&M.push(Eo(y,S,m)))),g)break;y=y.return}0<M.length&&(h=new x(h,_,null,n,f),p.push({event:h,listeners:M}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",x=t==="mouseout"||t==="pointerout",h&&n!==Su&&(_=n.relatedTarget||n.fromElement)&&(pr(_)||_[mi]))break e;if((x||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,x?(_=n.relatedTarget||n.toElement,x=u,_=_?pr(_):null,_!==null&&(g=Dr(_),_!==g||_.tag!==5&&_.tag!==6)&&(_=null)):(x=null,_=u),x!==_)){if(M=Th,S="onMouseLeave",d="onMouseEnter",y="mouse",(t==="pointerout"||t==="pointerover")&&(M=Ah,S="onPointerLeave",d="onPointerEnter",y="pointer"),g=x==null?h:Jr(x),m=_==null?h:Jr(_),h=new M(S,y+"leave",x,n,f),h.target=g,h.relatedTarget=m,S=null,pr(f)===u&&(M=new M(d,y+"enter",_,n,f),M.target=m,M.relatedTarget=g,S=M),g=S,x&&_)t:{for(M=x,d=_,y=0,m=M;m;m=Fr(m))y++;for(m=0,S=d;S;S=Fr(S))m++;for(;0<y-m;)M=Fr(M),y--;for(;0<m-y;)d=Fr(d),m--;for(;y--;){if(M===d||d!==null&&M===d.alternate)break t;M=Fr(M),d=Fr(d)}M=null}else M=null;x!==null&&zh(p,h,x,M,!1),_!==null&&g!==null&&zh(p,g,_,M,!0)}}e:{if(h=u?Jr(u):window,x=h.nodeName&&h.nodeName.toLowerCase(),x==="select"||x==="input"&&h.type==="file")var P=sy;else if(Ph(h))if(pg)P=cy;else{P=ay;var A=oy}else(x=h.nodeName)&&x.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(P=ly);if(P&&(P=P(t,u))){hg(p,P,n,f);break e}A&&A(t,h,u),t==="focusout"&&(A=h._wrapperState)&&A.controlled&&h.type==="number"&&gu(h,"number",h.value)}switch(A=u?Jr(u):window,t){case"focusin":(Ph(A)||A.contentEditable==="true")&&(Zr=A,bu=u,ao=null);break;case"focusout":ao=bu=Zr=null;break;case"mousedown":Ru=!0;break;case"contextmenu":case"mouseup":case"dragend":Ru=!1,Nh(p,n,f);break;case"selectionchange":if(fy)break;case"keydown":case"keyup":Nh(p,n,f)}var C;if(cf)e:{switch(t){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else Kr?dg(t,n)&&(b="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(ug&&n.locale!=="ko"&&(Kr||b!=="onCompositionStart"?b==="onCompositionEnd"&&Kr&&(C=cg()):(Fi=f,of="value"in Fi?Fi.value:Fi.textContent,Kr=!0)),A=sl(u,b),0<A.length&&(b=new Ch(b,t,null,n,f),p.push({event:b,listeners:A}),C?b.data=C:(C=fg(n),C!==null&&(b.data=C)))),(C=ey?ty(t,n):ny(t,n))&&(u=sl(u,"onBeforeInput"),0<u.length&&(f=new Ch("onBeforeInput","beforeinput",null,n,f),p.push({event:f,listeners:u}),f.data=C))}wg(p,e)})}function Eo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function sl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=go(t,n),s!=null&&i.unshift(Eo(t,s,r)),s=go(t,e),s!=null&&i.push(Eo(t,s,r))),t=t.return}return i}function Fr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function zh(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var l=n,c=l.alternate,u=l.stateNode;if(c!==null&&c===i)break;l.tag===5&&u!==null&&(l=u,r?(c=go(n,s),c!=null&&o.unshift(Eo(n,c,l))):r||(c=go(n,s),c!=null&&o.push(Eo(n,c,l)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var gy=/\r\n?/g,xy=/\u0000|\uFFFD/g;function Bh(t){return(typeof t=="string"?t:""+t).replace(gy,`
`).replace(xy,"")}function ra(t,e,n){if(e=Bh(e),Bh(t)!==e&&n)throw Error(re(425))}function ol(){}var Pu=null,Du=null;function Lu(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Fu=typeof setTimeout=="function"?setTimeout:void 0,vy=typeof clearTimeout=="function"?clearTimeout:void 0,Oh=typeof Promise=="function"?Promise:void 0,yy=typeof queueMicrotask=="function"?queueMicrotask:typeof Oh<"u"?function(t){return Oh.resolve(null).then(t).catch(_y)}:Fu;function _y(t){setTimeout(function(){throw t})}function gc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),yo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);yo(e)}function zi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function jh(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ls=Math.random().toString(36).slice(2),qn="__reactFiber$"+Ls,wo="__reactProps$"+Ls,mi="__reactContainer$"+Ls,Iu="__reactEvents$"+Ls,Sy="__reactListeners$"+Ls,My="__reactHandles$"+Ls;function pr(t){var e=t[qn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[mi]||n[qn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=jh(t);t!==null;){if(n=t[qn])return n;t=jh(t)}return e}t=n,n=t.parentNode}return null}function Uo(t){return t=t[qn]||t[mi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Jr(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(re(33))}function Il(t){return t[wo]||null}var Nu=[],es=-1;function Zi(t){return{current:t}}function ft(t){0>es||(t.current=Nu[es],Nu[es]=null,es--)}function at(t,e){es++,Nu[es]=t.current,t.current=e}var Xi={},Gt=Zi(Xi),rn=Zi(!1),Mr=Xi;function vs(t,e){var n=t.type.contextTypes;if(!n)return Xi;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function sn(t){return t=t.childContextTypes,t!=null}function al(){ft(rn),ft(Gt)}function Hh(t,e,n){if(Gt.current!==Xi)throw Error(re(168));at(Gt,e),at(rn,n)}function Cg(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(re(108,ov(t)||"Unknown",r));return xt({},n,i)}function ll(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Xi,Mr=Gt.current,at(Gt,t),at(rn,rn.current),!0}function Vh(t,e,n){var i=t.stateNode;if(!i)throw Error(re(169));n?(t=Cg(t,e,Mr),i.__reactInternalMemoizedMergedChildContext=t,ft(rn),ft(Gt),at(Gt,t)):ft(rn),at(rn,n)}var ai=null,Nl=!1,xc=!1;function Ag(t){ai===null?ai=[t]:ai.push(t)}function Ey(t){Nl=!0,Ag(t)}function Qi(){if(!xc&&ai!==null){xc=!0;var t=0,e=st;try{var n=ai;for(st=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}ai=null,Nl=!1}catch(r){throw ai!==null&&(ai=ai.slice(t+1)),Qm(tf,Qi),r}finally{st=e,xc=!1}}return null}var ts=[],ns=0,cl=null,ul=0,Mn=[],En=0,Er=null,ci=1,ui="";function lr(t,e){ts[ns++]=ul,ts[ns++]=cl,cl=t,ul=e}function bg(t,e,n){Mn[En++]=ci,Mn[En++]=ui,Mn[En++]=Er,Er=t;var i=ci;t=ui;var r=32-On(i)-1;i&=~(1<<r),n+=1;var s=32-On(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,ci=1<<32-On(e)+r|n<<r|i,ui=s+t}else ci=1<<s|n<<r|i,ui=t}function df(t){t.return!==null&&(lr(t,1),bg(t,1,0))}function ff(t){for(;t===cl;)cl=ts[--ns],ts[ns]=null,ul=ts[--ns],ts[ns]=null;for(;t===Er;)Er=Mn[--En],Mn[En]=null,ui=Mn[--En],Mn[En]=null,ci=Mn[--En],Mn[En]=null}var mn=null,pn=null,ht=!1,Un=null;function Rg(t,e){var n=wn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Gh(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,mn=t,pn=zi(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,mn=t,pn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Er!==null?{id:ci,overflow:ui}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=wn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,mn=t,pn=null,!0):!1;default:return!1}}function Uu(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ku(t){if(ht){var e=pn;if(e){var n=e;if(!Gh(t,e)){if(Uu(t))throw Error(re(418));e=zi(n.nextSibling);var i=mn;e&&Gh(t,e)?Rg(i,n):(t.flags=t.flags&-4097|2,ht=!1,mn=t)}}else{if(Uu(t))throw Error(re(418));t.flags=t.flags&-4097|2,ht=!1,mn=t}}}function Wh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;mn=t}function sa(t){if(t!==mn)return!1;if(!ht)return Wh(t),ht=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Lu(t.type,t.memoizedProps)),e&&(e=pn)){if(Uu(t))throw Pg(),Error(re(418));for(;e;)Rg(t,e),e=zi(e.nextSibling)}if(Wh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(re(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){pn=zi(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}pn=null}}else pn=mn?zi(t.stateNode.nextSibling):null;return!0}function Pg(){for(var t=pn;t;)t=zi(t.nextSibling)}function ys(){pn=mn=null,ht=!1}function hf(t){Un===null?Un=[t]:Un.push(t)}var wy=yi.ReactCurrentBatchConfig;function js(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(re(309));var i=n.stateNode}if(!i)throw Error(re(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var l=r.refs;o===null?delete l[s]:l[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(re(284));if(!n._owner)throw Error(re(290,t))}return t}function oa(t,e){throw t=Object.prototype.toString.call(e),Error(re(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Xh(t){var e=t._init;return e(t._payload)}function Dg(t){function e(d,y){if(t){var m=d.deletions;m===null?(d.deletions=[y],d.flags|=16):m.push(y)}}function n(d,y){if(!t)return null;for(;y!==null;)e(d,y),y=y.sibling;return null}function i(d,y){for(d=new Map;y!==null;)y.key!==null?d.set(y.key,y):d.set(y.index,y),y=y.sibling;return d}function r(d,y){return d=Hi(d,y),d.index=0,d.sibling=null,d}function s(d,y,m){return d.index=m,t?(m=d.alternate,m!==null?(m=m.index,m<y?(d.flags|=2,y):m):(d.flags|=2,y)):(d.flags|=1048576,y)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function l(d,y,m,S){return y===null||y.tag!==6?(y=wc(m,d.mode,S),y.return=d,y):(y=r(y,m),y.return=d,y)}function c(d,y,m,S){var P=m.type;return P===$r?f(d,y,m.props.children,S,m.key):y!==null&&(y.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===bi&&Xh(P)===y.type)?(S=r(y,m.props),S.ref=js(d,y,m),S.return=d,S):(S=Va(m.type,m.key,m.props,null,d.mode,S),S.ref=js(d,y,m),S.return=d,S)}function u(d,y,m,S){return y===null||y.tag!==4||y.stateNode.containerInfo!==m.containerInfo||y.stateNode.implementation!==m.implementation?(y=Tc(m,d.mode,S),y.return=d,y):(y=r(y,m.children||[]),y.return=d,y)}function f(d,y,m,S,P){return y===null||y.tag!==7?(y=Sr(m,d.mode,S,P),y.return=d,y):(y=r(y,m),y.return=d,y)}function p(d,y,m){if(typeof y=="string"&&y!==""||typeof y=="number")return y=wc(""+y,d.mode,m),y.return=d,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case $o:return m=Va(y.type,y.key,y.props,null,d.mode,m),m.ref=js(d,null,y),m.return=d,m;case Yr:return y=Tc(y,d.mode,m),y.return=d,y;case bi:var S=y._init;return p(d,S(y._payload),m)}if(Qs(y)||Us(y))return y=Sr(y,d.mode,m,null),y.return=d,y;oa(d,y)}return null}function h(d,y,m,S){var P=y!==null?y.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return P!==null?null:l(d,y,""+m,S);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case $o:return m.key===P?c(d,y,m,S):null;case Yr:return m.key===P?u(d,y,m,S):null;case bi:return P=m._init,h(d,y,P(m._payload),S)}if(Qs(m)||Us(m))return P!==null?null:f(d,y,m,S,null);oa(d,m)}return null}function x(d,y,m,S,P){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(m)||null,l(y,d,""+S,P);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case $o:return d=d.get(S.key===null?m:S.key)||null,c(y,d,S,P);case Yr:return d=d.get(S.key===null?m:S.key)||null,u(y,d,S,P);case bi:var A=S._init;return x(d,y,m,A(S._payload),P)}if(Qs(S)||Us(S))return d=d.get(m)||null,f(y,d,S,P,null);oa(y,S)}return null}function _(d,y,m,S){for(var P=null,A=null,C=y,b=y=0,B=null;C!==null&&b<m.length;b++){C.index>b?(B=C,C=null):B=C.sibling;var v=h(d,C,m[b],S);if(v===null){C===null&&(C=B);break}t&&C&&v.alternate===null&&e(d,C),y=s(v,y,b),A===null?P=v:A.sibling=v,A=v,C=B}if(b===m.length)return n(d,C),ht&&lr(d,b),P;if(C===null){for(;b<m.length;b++)C=p(d,m[b],S),C!==null&&(y=s(C,y,b),A===null?P=C:A.sibling=C,A=C);return ht&&lr(d,b),P}for(C=i(d,C);b<m.length;b++)B=x(C,d,b,m[b],S),B!==null&&(t&&B.alternate!==null&&C.delete(B.key===null?b:B.key),y=s(B,y,b),A===null?P=B:A.sibling=B,A=B);return t&&C.forEach(function(E){return e(d,E)}),ht&&lr(d,b),P}function M(d,y,m,S){var P=Us(m);if(typeof P!="function")throw Error(re(150));if(m=P.call(m),m==null)throw Error(re(151));for(var A=P=null,C=y,b=y=0,B=null,v=m.next();C!==null&&!v.done;b++,v=m.next()){C.index>b?(B=C,C=null):B=C.sibling;var E=h(d,C,v.value,S);if(E===null){C===null&&(C=B);break}t&&C&&E.alternate===null&&e(d,C),y=s(E,y,b),A===null?P=E:A.sibling=E,A=E,C=B}if(v.done)return n(d,C),ht&&lr(d,b),P;if(C===null){for(;!v.done;b++,v=m.next())v=p(d,v.value,S),v!==null&&(y=s(v,y,b),A===null?P=v:A.sibling=v,A=v);return ht&&lr(d,b),P}for(C=i(d,C);!v.done;b++,v=m.next())v=x(C,d,b,v.value,S),v!==null&&(t&&v.alternate!==null&&C.delete(v.key===null?b:v.key),y=s(v,y,b),A===null?P=v:A.sibling=v,A=v);return t&&C.forEach(function(k){return e(d,k)}),ht&&lr(d,b),P}function g(d,y,m,S){if(typeof m=="object"&&m!==null&&m.type===$r&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case $o:e:{for(var P=m.key,A=y;A!==null;){if(A.key===P){if(P=m.type,P===$r){if(A.tag===7){n(d,A.sibling),y=r(A,m.props.children),y.return=d,d=y;break e}}else if(A.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===bi&&Xh(P)===A.type){n(d,A.sibling),y=r(A,m.props),y.ref=js(d,A,m),y.return=d,d=y;break e}n(d,A);break}else e(d,A);A=A.sibling}m.type===$r?(y=Sr(m.props.children,d.mode,S,m.key),y.return=d,d=y):(S=Va(m.type,m.key,m.props,null,d.mode,S),S.ref=js(d,y,m),S.return=d,d=S)}return o(d);case Yr:e:{for(A=m.key;y!==null;){if(y.key===A)if(y.tag===4&&y.stateNode.containerInfo===m.containerInfo&&y.stateNode.implementation===m.implementation){n(d,y.sibling),y=r(y,m.children||[]),y.return=d,d=y;break e}else{n(d,y);break}else e(d,y);y=y.sibling}y=Tc(m,d.mode,S),y.return=d,d=y}return o(d);case bi:return A=m._init,g(d,y,A(m._payload),S)}if(Qs(m))return _(d,y,m,S);if(Us(m))return M(d,y,m,S);oa(d,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,y!==null&&y.tag===6?(n(d,y.sibling),y=r(y,m),y.return=d,d=y):(n(d,y),y=wc(m,d.mode,S),y.return=d,d=y),o(d)):n(d,y)}return g}var _s=Dg(!0),Lg=Dg(!1),dl=Zi(null),fl=null,is=null,pf=null;function mf(){pf=is=fl=null}function gf(t){var e=dl.current;ft(dl),t._currentValue=e}function zu(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function fs(t,e){fl=t,pf=is=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(nn=!0),t.firstContext=null)}function An(t){var e=t._currentValue;if(pf!==t)if(t={context:t,memoizedValue:e,next:null},is===null){if(fl===null)throw Error(re(308));is=t,fl.dependencies={lanes:0,firstContext:t}}else is=is.next=t;return e}var mr=null;function xf(t){mr===null?mr=[t]:mr.push(t)}function Fg(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,xf(e)):(n.next=r.next,r.next=n),e.interleaved=n,gi(t,i)}function gi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ri=!1;function vf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ig(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function hi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Bi(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Ye&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,gi(t,n)}return r=i.interleaved,r===null?(e.next=e,xf(i)):(e.next=r.next,r.next=e),i.interleaved=e,gi(t,n)}function ka(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,nf(t,n)}}function qh(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function hl(t,e,n,i){var r=t.updateQueue;Ri=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var c=l,u=c.next;c.next=null,o===null?s=u:o.next=u,o=c;var f=t.alternate;f!==null&&(f=f.updateQueue,l=f.lastBaseUpdate,l!==o&&(l===null?f.firstBaseUpdate=u:l.next=u,f.lastBaseUpdate=c))}if(s!==null){var p=r.baseState;o=0,f=u=c=null,l=s;do{var h=l.lane,x=l.eventTime;if((i&h)===h){f!==null&&(f=f.next={eventTime:x,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var _=t,M=l;switch(h=e,x=n,M.tag){case 1:if(_=M.payload,typeof _=="function"){p=_.call(x,p,h);break e}p=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,h=typeof _=="function"?_.call(x,p,h):_,h==null)break e;p=xt({},p,h);break e;case 2:Ri=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[l]:h.push(l))}else x={eventTime:x,lane:h,tag:l.tag,payload:l.payload,callback:l.callback,next:null},f===null?(u=f=x,c=p):f=f.next=x,o|=h;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;h=l,l=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(f===null&&(c=p),r.baseState=c,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Tr|=o,t.lanes=o,t.memoizedState=p}}function Yh(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(re(191,r));r.call(i)}}}var ko={},$n=Zi(ko),To=Zi(ko),Co=Zi(ko);function gr(t){if(t===ko)throw Error(re(174));return t}function yf(t,e){switch(at(Co,e),at(To,t),at($n,ko),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:vu(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=vu(e,t)}ft($n),at($n,e)}function Ss(){ft($n),ft(To),ft(Co)}function Ng(t){gr(Co.current);var e=gr($n.current),n=vu(e,t.type);e!==n&&(at(To,t),at($n,n))}function _f(t){To.current===t&&(ft($n),ft(To))}var pt=Zi(0);function pl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var vc=[];function Sf(){for(var t=0;t<vc.length;t++)vc[t]._workInProgressVersionPrimary=null;vc.length=0}var za=yi.ReactCurrentDispatcher,yc=yi.ReactCurrentBatchConfig,wr=0,mt=null,Tt=null,Pt=null,ml=!1,lo=!1,Ao=0,Ty=0;function zt(){throw Error(re(321))}function Mf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Hn(t[n],e[n]))return!1;return!0}function Ef(t,e,n,i,r,s){if(wr=s,mt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,za.current=t===null||t.memoizedState===null?Ry:Py,t=n(i,r),lo){s=0;do{if(lo=!1,Ao=0,25<=s)throw Error(re(301));s+=1,Pt=Tt=null,e.updateQueue=null,za.current=Dy,t=n(i,r)}while(lo)}if(za.current=gl,e=Tt!==null&&Tt.next!==null,wr=0,Pt=Tt=mt=null,ml=!1,e)throw Error(re(300));return t}function wf(){var t=Ao!==0;return Ao=0,t}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Pt===null?mt.memoizedState=Pt=t:Pt=Pt.next=t,Pt}function bn(){if(Tt===null){var t=mt.alternate;t=t!==null?t.memoizedState:null}else t=Tt.next;var e=Pt===null?mt.memoizedState:Pt.next;if(e!==null)Pt=e,Tt=t;else{if(t===null)throw Error(re(310));Tt=t,t={memoizedState:Tt.memoizedState,baseState:Tt.baseState,baseQueue:Tt.baseQueue,queue:Tt.queue,next:null},Pt===null?mt.memoizedState=Pt=t:Pt=Pt.next=t}return Pt}function bo(t,e){return typeof e=="function"?e(t):e}function _c(t){var e=bn(),n=e.queue;if(n===null)throw Error(re(311));n.lastRenderedReducer=t;var i=Tt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var l=o=null,c=null,u=s;do{var f=u.lane;if((wr&f)===f)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var p={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(l=c=p,o=i):c=c.next=p,mt.lanes|=f,Tr|=f}u=u.next}while(u!==null&&u!==s);c===null?o=i:c.next=l,Hn(i,e.memoizedState)||(nn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,mt.lanes|=s,Tr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Sc(t){var e=bn(),n=e.queue;if(n===null)throw Error(re(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Hn(s,e.memoizedState)||(nn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Ug(){}function kg(t,e){var n=mt,i=bn(),r=e(),s=!Hn(i.memoizedState,r);if(s&&(i.memoizedState=r,nn=!0),i=i.queue,Tf(Og.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Pt!==null&&Pt.memoizedState.tag&1){if(n.flags|=2048,Ro(9,Bg.bind(null,n,i,r,e),void 0,null),Dt===null)throw Error(re(349));wr&30||zg(n,e,r)}return r}function zg(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=mt.updateQueue,e===null?(e={lastEffect:null,stores:null},mt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Bg(t,e,n,i){e.value=n,e.getSnapshot=i,jg(e)&&Hg(t)}function Og(t,e,n){return n(function(){jg(e)&&Hg(t)})}function jg(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Hn(t,n)}catch{return!0}}function Hg(t){var e=gi(t,1);e!==null&&jn(e,t,1,-1)}function $h(t){var e=Gn();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:bo,lastRenderedState:t},e.queue=t,t=t.dispatch=by.bind(null,mt,t),[e.memoizedState,t]}function Ro(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=mt.updateQueue,e===null?(e={lastEffect:null,stores:null},mt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Vg(){return bn().memoizedState}function Ba(t,e,n,i){var r=Gn();mt.flags|=t,r.memoizedState=Ro(1|e,n,void 0,i===void 0?null:i)}function Ul(t,e,n,i){var r=bn();i=i===void 0?null:i;var s=void 0;if(Tt!==null){var o=Tt.memoizedState;if(s=o.destroy,i!==null&&Mf(i,o.deps)){r.memoizedState=Ro(e,n,s,i);return}}mt.flags|=t,r.memoizedState=Ro(1|e,n,s,i)}function Kh(t,e){return Ba(8390656,8,t,e)}function Tf(t,e){return Ul(2048,8,t,e)}function Gg(t,e){return Ul(4,2,t,e)}function Wg(t,e){return Ul(4,4,t,e)}function Xg(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function qg(t,e,n){return n=n!=null?n.concat([t]):null,Ul(4,4,Xg.bind(null,e,t),n)}function Cf(){}function Yg(t,e){var n=bn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Mf(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function $g(t,e){var n=bn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Mf(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Kg(t,e,n){return wr&21?(Hn(n,e)||(n=tg(),mt.lanes|=n,Tr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,nn=!0),t.memoizedState=n)}function Cy(t,e){var n=st;st=n!==0&&4>n?n:4,t(!0);var i=yc.transition;yc.transition={};try{t(!1),e()}finally{st=n,yc.transition=i}}function Zg(){return bn().memoizedState}function Ay(t,e,n){var i=ji(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Qg(t))Jg(e,n);else if(n=Fg(t,e,n,i),n!==null){var r=Yt();jn(n,t,i,r),e0(n,e,i)}}function by(t,e,n){var i=ji(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Qg(t))Jg(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,l=s(o,n);if(r.hasEagerState=!0,r.eagerState=l,Hn(l,o)){var c=e.interleaved;c===null?(r.next=r,xf(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}n=Fg(t,e,r,i),n!==null&&(r=Yt(),jn(n,t,i,r),e0(n,e,i))}}function Qg(t){var e=t.alternate;return t===mt||e!==null&&e===mt}function Jg(t,e){lo=ml=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function e0(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,nf(t,n)}}var gl={readContext:An,useCallback:zt,useContext:zt,useEffect:zt,useImperativeHandle:zt,useInsertionEffect:zt,useLayoutEffect:zt,useMemo:zt,useReducer:zt,useRef:zt,useState:zt,useDebugValue:zt,useDeferredValue:zt,useTransition:zt,useMutableSource:zt,useSyncExternalStore:zt,useId:zt,unstable_isNewReconciler:!1},Ry={readContext:An,useCallback:function(t,e){return Gn().memoizedState=[t,e===void 0?null:e],t},useContext:An,useEffect:Kh,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Ba(4194308,4,Xg.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ba(4194308,4,t,e)},useInsertionEffect:function(t,e){return Ba(4,2,t,e)},useMemo:function(t,e){var n=Gn();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Gn();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=Ay.bind(null,mt,t),[i.memoizedState,t]},useRef:function(t){var e=Gn();return t={current:t},e.memoizedState=t},useState:$h,useDebugValue:Cf,useDeferredValue:function(t){return Gn().memoizedState=t},useTransition:function(){var t=$h(!1),e=t[0];return t=Cy.bind(null,t[1]),Gn().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=mt,r=Gn();if(ht){if(n===void 0)throw Error(re(407));n=n()}else{if(n=e(),Dt===null)throw Error(re(349));wr&30||zg(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Kh(Og.bind(null,i,s,t),[t]),i.flags|=2048,Ro(9,Bg.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Gn(),e=Dt.identifierPrefix;if(ht){var n=ui,i=ci;n=(i&~(1<<32-On(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ao++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Ty++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Py={readContext:An,useCallback:Yg,useContext:An,useEffect:Tf,useImperativeHandle:qg,useInsertionEffect:Gg,useLayoutEffect:Wg,useMemo:$g,useReducer:_c,useRef:Vg,useState:function(){return _c(bo)},useDebugValue:Cf,useDeferredValue:function(t){var e=bn();return Kg(e,Tt.memoizedState,t)},useTransition:function(){var t=_c(bo)[0],e=bn().memoizedState;return[t,e]},useMutableSource:Ug,useSyncExternalStore:kg,useId:Zg,unstable_isNewReconciler:!1},Dy={readContext:An,useCallback:Yg,useContext:An,useEffect:Tf,useImperativeHandle:qg,useInsertionEffect:Gg,useLayoutEffect:Wg,useMemo:$g,useReducer:Sc,useRef:Vg,useState:function(){return Sc(bo)},useDebugValue:Cf,useDeferredValue:function(t){var e=bn();return Tt===null?e.memoizedState=t:Kg(e,Tt.memoizedState,t)},useTransition:function(){var t=Sc(bo)[0],e=bn().memoizedState;return[t,e]},useMutableSource:Ug,useSyncExternalStore:kg,useId:Zg,unstable_isNewReconciler:!1};function In(t,e){if(t&&t.defaultProps){e=xt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Bu(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:xt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var kl={isMounted:function(t){return(t=t._reactInternals)?Dr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Yt(),r=ji(t),s=hi(i,r);s.payload=e,n!=null&&(s.callback=n),e=Bi(t,s,r),e!==null&&(jn(e,t,r,i),ka(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Yt(),r=ji(t),s=hi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Bi(t,s,r),e!==null&&(jn(e,t,r,i),ka(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Yt(),i=ji(t),r=hi(n,i);r.tag=2,e!=null&&(r.callback=e),e=Bi(t,r,i),e!==null&&(jn(e,t,i,n),ka(e,t,i))}};function Zh(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!So(n,i)||!So(r,s):!0}function t0(t,e,n){var i=!1,r=Xi,s=e.contextType;return typeof s=="object"&&s!==null?s=An(s):(r=sn(e)?Mr:Gt.current,i=e.contextTypes,s=(i=i!=null)?vs(t,r):Xi),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=kl,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Qh(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&kl.enqueueReplaceState(e,e.state,null)}function Ou(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},vf(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=An(s):(s=sn(e)?Mr:Gt.current,r.context=vs(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Bu(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&kl.enqueueReplaceState(r,r.state,null),hl(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Ms(t,e){try{var n="",i=e;do n+=sv(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Mc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function ju(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Ly=typeof WeakMap=="function"?WeakMap:Map;function n0(t,e,n){n=hi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){vl||(vl=!0,Zu=i),ju(t,e)},n}function i0(t,e,n){n=hi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){ju(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){ju(t,e),typeof i!="function"&&(Oi===null?Oi=new Set([this]):Oi.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Jh(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Ly;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=Xy.bind(null,t,e,n),e.then(t,t))}function ep(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function tp(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=hi(-1,1),e.tag=2,Bi(n,e,1))),n.lanes|=1),t)}var Fy=yi.ReactCurrentOwner,nn=!1;function qt(t,e,n,i){e.child=t===null?Lg(e,null,n,i):_s(e,t.child,n,i)}function np(t,e,n,i,r){n=n.render;var s=e.ref;return fs(e,r),i=Ef(t,e,n,i,s,r),n=wf(),t!==null&&!nn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,xi(t,e,r)):(ht&&n&&df(e),e.flags|=1,qt(t,e,i,r),e.child)}function ip(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!If(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,r0(t,e,s,i,r)):(t=Va(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:So,n(o,i)&&t.ref===e.ref)return xi(t,e,r)}return e.flags|=1,t=Hi(s,i),t.ref=e.ref,t.return=e,e.child=t}function r0(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(So(s,i)&&t.ref===e.ref)if(nn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(nn=!0);else return e.lanes=t.lanes,xi(t,e,r)}return Hu(t,e,n,i,r)}function s0(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},at(ss,hn),hn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,at(ss,hn),hn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,at(ss,hn),hn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,at(ss,hn),hn|=i;return qt(t,e,r,n),e.child}function o0(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Hu(t,e,n,i,r){var s=sn(n)?Mr:Gt.current;return s=vs(e,s),fs(e,r),n=Ef(t,e,n,i,s,r),i=wf(),t!==null&&!nn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,xi(t,e,r)):(ht&&i&&df(e),e.flags|=1,qt(t,e,n,r),e.child)}function rp(t,e,n,i,r){if(sn(n)){var s=!0;ll(e)}else s=!1;if(fs(e,r),e.stateNode===null)Oa(t,e),t0(e,n,i),Ou(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,l=e.memoizedProps;o.props=l;var c=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=An(u):(u=sn(n)?Mr:Gt.current,u=vs(e,u));var f=n.getDerivedStateFromProps,p=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==i||c!==u)&&Qh(e,o,i,u),Ri=!1;var h=e.memoizedState;o.state=h,hl(e,i,o,r),c=e.memoizedState,l!==i||h!==c||rn.current||Ri?(typeof f=="function"&&(Bu(e,n,f,i),c=e.memoizedState),(l=Ri||Zh(e,n,l,i,h,c,u))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),o.props=i,o.state=c,o.context=u,i=l):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Ig(t,e),l=e.memoizedProps,u=e.type===e.elementType?l:In(e.type,l),o.props=u,p=e.pendingProps,h=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=An(c):(c=sn(n)?Mr:Gt.current,c=vs(e,c));var x=n.getDerivedStateFromProps;(f=typeof x=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==p||h!==c)&&Qh(e,o,i,c),Ri=!1,h=e.memoizedState,o.state=h,hl(e,i,o,r);var _=e.memoizedState;l!==p||h!==_||rn.current||Ri?(typeof x=="function"&&(Bu(e,n,x,i),_=e.memoizedState),(u=Ri||Zh(e,n,u,i,h,_,c)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=c,i=u):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return Vu(t,e,n,i,s,r)}function Vu(t,e,n,i,r,s){o0(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Vh(e,n,!1),xi(t,e,s);i=e.stateNode,Fy.current=e;var l=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=_s(e,t.child,null,s),e.child=_s(e,null,l,s)):qt(t,e,l,s),e.memoizedState=i.state,r&&Vh(e,n,!0),e.child}function a0(t){var e=t.stateNode;e.pendingContext?Hh(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Hh(t,e.context,!1),yf(t,e.containerInfo)}function sp(t,e,n,i,r){return ys(),hf(r),e.flags|=256,qt(t,e,n,i),e.child}var Gu={dehydrated:null,treeContext:null,retryLane:0};function Wu(t){return{baseLanes:t,cachePool:null,transitions:null}}function l0(t,e,n){var i=e.pendingProps,r=pt.current,s=!1,o=(e.flags&128)!==0,l;if((l=o)||(l=t!==null&&t.memoizedState===null?!1:(r&2)!==0),l?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),at(pt,r&1),t===null)return ku(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Ol(o,i,0,null),t=Sr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Wu(n),e.memoizedState=Gu,t):Af(e,o));if(r=t.memoizedState,r!==null&&(l=r.dehydrated,l!==null))return Iy(t,e,o,i,l,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,l=r.sibling;var c={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Hi(r,c),i.subtreeFlags=r.subtreeFlags&14680064),l!==null?s=Hi(l,s):(s=Sr(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Wu(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Gu,i}return s=t.child,t=s.sibling,i=Hi(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Af(t,e){return e=Ol({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function aa(t,e,n,i){return i!==null&&hf(i),_s(e,t.child,null,n),t=Af(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Iy(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Mc(Error(re(422))),aa(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Ol({mode:"visible",children:i.children},r,0,null),s=Sr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&_s(e,t.child,null,o),e.child.memoizedState=Wu(o),e.memoizedState=Gu,s);if(!(e.mode&1))return aa(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var l=i.dgst;return i=l,s=Error(re(419)),i=Mc(s,i,void 0),aa(t,e,o,i)}if(l=(o&t.childLanes)!==0,nn||l){if(i=Dt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,gi(t,r),jn(i,t,r,-1))}return Ff(),i=Mc(Error(re(421))),aa(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=qy.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,pn=zi(r.nextSibling),mn=e,ht=!0,Un=null,t!==null&&(Mn[En++]=ci,Mn[En++]=ui,Mn[En++]=Er,ci=t.id,ui=t.overflow,Er=e),e=Af(e,i.children),e.flags|=4096,e)}function op(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),zu(t.return,e,n)}function Ec(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function c0(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(qt(t,e,i.children,n),i=pt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&op(t,n,e);else if(t.tag===19)op(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(at(pt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&pl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Ec(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&pl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Ec(e,!0,n,null,s);break;case"together":Ec(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Oa(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function xi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Tr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(re(153));if(e.child!==null){for(t=e.child,n=Hi(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Hi(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Ny(t,e,n){switch(e.tag){case 3:a0(e),ys();break;case 5:Ng(e);break;case 1:sn(e.type)&&ll(e);break;case 4:yf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;at(dl,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(at(pt,pt.current&1),e.flags|=128,null):n&e.child.childLanes?l0(t,e,n):(at(pt,pt.current&1),t=xi(t,e,n),t!==null?t.sibling:null);at(pt,pt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return c0(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),at(pt,pt.current),i)break;return null;case 22:case 23:return e.lanes=0,s0(t,e,n)}return xi(t,e,n)}var u0,Xu,d0,f0;u0=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Xu=function(){};d0=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,gr($n.current);var s=null;switch(n){case"input":r=pu(t,r),i=pu(t,i),s=[];break;case"select":r=xt({},r,{value:void 0}),i=xt({},i,{value:void 0}),s=[];break;case"textarea":r=xu(t,r),i=xu(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=ol)}yu(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var l=r[u];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(po.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var c=i[u];if(l=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&c!==l&&(c!=null||l!=null))if(u==="style")if(l){for(o in l)!l.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&l[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(s||(s=[]),s.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(s=s||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(po.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&ct("scroll",t),s||l===c||(s=[])):(s=s||[]).push(u,c))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};f0=function(t,e,n,i){n!==i&&(e.flags|=4)};function Hs(t,e){if(!ht)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Bt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Uy(t,e,n){var i=e.pendingProps;switch(ff(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Bt(e),null;case 1:return sn(e.type)&&al(),Bt(e),null;case 3:return i=e.stateNode,Ss(),ft(rn),ft(Gt),Sf(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(sa(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Un!==null&&(ed(Un),Un=null))),Xu(t,e),Bt(e),null;case 5:_f(e);var r=gr(Co.current);if(n=e.type,t!==null&&e.stateNode!=null)d0(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(re(166));return Bt(e),null}if(t=gr($n.current),sa(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[qn]=e,i[wo]=s,t=(e.mode&1)!==0,n){case"dialog":ct("cancel",i),ct("close",i);break;case"iframe":case"object":case"embed":ct("load",i);break;case"video":case"audio":for(r=0;r<eo.length;r++)ct(eo[r],i);break;case"source":ct("error",i);break;case"img":case"image":case"link":ct("error",i),ct("load",i);break;case"details":ct("toggle",i);break;case"input":mh(i,s),ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},ct("invalid",i);break;case"textarea":xh(i,s),ct("invalid",i)}yu(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var l=s[o];o==="children"?typeof l=="string"?i.textContent!==l&&(s.suppressHydrationWarning!==!0&&ra(i.textContent,l,t),r=["children",l]):typeof l=="number"&&i.textContent!==""+l&&(s.suppressHydrationWarning!==!0&&ra(i.textContent,l,t),r=["children",""+l]):po.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&ct("scroll",i)}switch(n){case"input":Ko(i),gh(i,s,!0);break;case"textarea":Ko(i),vh(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=ol)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Om(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[qn]=e,t[wo]=i,u0(t,e,!1,!1),e.stateNode=t;e:{switch(o=_u(n,i),n){case"dialog":ct("cancel",t),ct("close",t),r=i;break;case"iframe":case"object":case"embed":ct("load",t),r=i;break;case"video":case"audio":for(r=0;r<eo.length;r++)ct(eo[r],t);r=i;break;case"source":ct("error",t),r=i;break;case"img":case"image":case"link":ct("error",t),ct("load",t),r=i;break;case"details":ct("toggle",t),r=i;break;case"input":mh(t,i),r=pu(t,i),ct("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=xt({},i,{value:void 0}),ct("invalid",t);break;case"textarea":xh(t,i),r=xu(t,i),ct("invalid",t);break;default:r=i}yu(n,r),l=r;for(s in l)if(l.hasOwnProperty(s)){var c=l[s];s==="style"?Vm(t,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&jm(t,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&mo(t,c):typeof c=="number"&&mo(t,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(po.hasOwnProperty(s)?c!=null&&s==="onScroll"&&ct("scroll",t):c!=null&&Kd(t,s,c,o))}switch(n){case"input":Ko(t),gh(t,i,!1);break;case"textarea":Ko(t),vh(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Wi(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?ls(t,!!i.multiple,s,!1):i.defaultValue!=null&&ls(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=ol)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Bt(e),null;case 6:if(t&&e.stateNode!=null)f0(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(re(166));if(n=gr(Co.current),gr($n.current),sa(e)){if(i=e.stateNode,n=e.memoizedProps,i[qn]=e,(s=i.nodeValue!==n)&&(t=mn,t!==null))switch(t.tag){case 3:ra(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ra(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[qn]=e,e.stateNode=i}return Bt(e),null;case 13:if(ft(pt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ht&&pn!==null&&e.mode&1&&!(e.flags&128))Pg(),ys(),e.flags|=98560,s=!1;else if(s=sa(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(re(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(re(317));s[qn]=e}else ys(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Bt(e),s=!1}else Un!==null&&(ed(Un),Un=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||pt.current&1?Ct===0&&(Ct=3):Ff())),e.updateQueue!==null&&(e.flags|=4),Bt(e),null);case 4:return Ss(),Xu(t,e),t===null&&Mo(e.stateNode.containerInfo),Bt(e),null;case 10:return gf(e.type._context),Bt(e),null;case 17:return sn(e.type)&&al(),Bt(e),null;case 19:if(ft(pt),s=e.memoizedState,s===null)return Bt(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Hs(s,!1);else{if(Ct!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=pl(t),o!==null){for(e.flags|=128,Hs(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return at(pt,pt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Mt()>Es&&(e.flags|=128,i=!0,Hs(s,!1),e.lanes=4194304)}else{if(!i)if(t=pl(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Hs(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!ht)return Bt(e),null}else 2*Mt()-s.renderingStartTime>Es&&n!==1073741824&&(e.flags|=128,i=!0,Hs(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Mt(),e.sibling=null,n=pt.current,at(pt,i?n&1|2:n&1),e):(Bt(e),null);case 22:case 23:return Lf(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?hn&1073741824&&(Bt(e),e.subtreeFlags&6&&(e.flags|=8192)):Bt(e),null;case 24:return null;case 25:return null}throw Error(re(156,e.tag))}function ky(t,e){switch(ff(e),e.tag){case 1:return sn(e.type)&&al(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ss(),ft(rn),ft(Gt),Sf(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return _f(e),null;case 13:if(ft(pt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(re(340));ys()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ft(pt),null;case 4:return Ss(),null;case 10:return gf(e.type._context),null;case 22:case 23:return Lf(),null;case 24:return null;default:return null}}var la=!1,Vt=!1,zy=typeof WeakSet=="function"?WeakSet:Set,ye=null;function rs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){_t(t,e,i)}else n.current=null}function qu(t,e,n){try{n()}catch(i){_t(t,e,i)}}var ap=!1;function By(t,e){if(Pu=il,t=xg(),uf(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,l=-1,c=-1,u=0,f=0,p=t,h=null;t:for(;;){for(var x;p!==n||r!==0&&p.nodeType!==3||(l=o+r),p!==s||i!==0&&p.nodeType!==3||(c=o+i),p.nodeType===3&&(o+=p.nodeValue.length),(x=p.firstChild)!==null;)h=p,p=x;for(;;){if(p===t)break t;if(h===n&&++u===r&&(l=o),h===s&&++f===i&&(c=o),(x=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=x}n=l===-1||c===-1?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Du={focusedElem:t,selectionRange:n},il=!1,ye=e;ye!==null;)if(e=ye,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ye=t;else for(;ye!==null;){e=ye;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var M=_.memoizedProps,g=_.memoizedState,d=e.stateNode,y=d.getSnapshotBeforeUpdate(e.elementType===e.type?M:In(e.type,M),g);d.__reactInternalSnapshotBeforeUpdate=y}break;case 3:var m=e.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(re(163))}}catch(S){_t(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,ye=t;break}ye=e.return}return _=ap,ap=!1,_}function co(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&qu(e,n,s)}r=r.next}while(r!==i)}}function zl(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Yu(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function h0(t){var e=t.alternate;e!==null&&(t.alternate=null,h0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[qn],delete e[wo],delete e[Iu],delete e[Sy],delete e[My])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function p0(t){return t.tag===5||t.tag===3||t.tag===4}function lp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||p0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function $u(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=ol));else if(i!==4&&(t=t.child,t!==null))for($u(t,e,n),t=t.sibling;t!==null;)$u(t,e,n),t=t.sibling}function Ku(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Ku(t,e,n),t=t.sibling;t!==null;)Ku(t,e,n),t=t.sibling}var Nt=null,Nn=!1;function Si(t,e,n){for(n=n.child;n!==null;)m0(t,e,n),n=n.sibling}function m0(t,e,n){if(Yn&&typeof Yn.onCommitFiberUnmount=="function")try{Yn.onCommitFiberUnmount(Pl,n)}catch{}switch(n.tag){case 5:Vt||rs(n,e);case 6:var i=Nt,r=Nn;Nt=null,Si(t,e,n),Nt=i,Nn=r,Nt!==null&&(Nn?(t=Nt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Nt.removeChild(n.stateNode));break;case 18:Nt!==null&&(Nn?(t=Nt,n=n.stateNode,t.nodeType===8?gc(t.parentNode,n):t.nodeType===1&&gc(t,n),yo(t)):gc(Nt,n.stateNode));break;case 4:i=Nt,r=Nn,Nt=n.stateNode.containerInfo,Nn=!0,Si(t,e,n),Nt=i,Nn=r;break;case 0:case 11:case 14:case 15:if(!Vt&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&qu(n,e,o),r=r.next}while(r!==i)}Si(t,e,n);break;case 1:if(!Vt&&(rs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(l){_t(n,e,l)}Si(t,e,n);break;case 21:Si(t,e,n);break;case 22:n.mode&1?(Vt=(i=Vt)||n.memoizedState!==null,Si(t,e,n),Vt=i):Si(t,e,n);break;default:Si(t,e,n)}}function cp(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new zy),e.forEach(function(i){var r=Yy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Pn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 5:Nt=l.stateNode,Nn=!1;break e;case 3:Nt=l.stateNode.containerInfo,Nn=!0;break e;case 4:Nt=l.stateNode.containerInfo,Nn=!0;break e}l=l.return}if(Nt===null)throw Error(re(160));m0(s,o,r),Nt=null,Nn=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(u){_t(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)g0(e,t),e=e.sibling}function g0(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Pn(e,t),Vn(t),i&4){try{co(3,t,t.return),zl(3,t)}catch(M){_t(t,t.return,M)}try{co(5,t,t.return)}catch(M){_t(t,t.return,M)}}break;case 1:Pn(e,t),Vn(t),i&512&&n!==null&&rs(n,n.return);break;case 5:if(Pn(e,t),Vn(t),i&512&&n!==null&&rs(n,n.return),t.flags&32){var r=t.stateNode;try{mo(r,"")}catch(M){_t(t,t.return,M)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,l=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{l==="input"&&s.type==="radio"&&s.name!=null&&zm(r,s),_u(l,o);var u=_u(l,s);for(o=0;o<c.length;o+=2){var f=c[o],p=c[o+1];f==="style"?Vm(r,p):f==="dangerouslySetInnerHTML"?jm(r,p):f==="children"?mo(r,p):Kd(r,f,p,u)}switch(l){case"input":mu(r,s);break;case"textarea":Bm(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var x=s.value;x!=null?ls(r,!!s.multiple,x,!1):h!==!!s.multiple&&(s.defaultValue!=null?ls(r,!!s.multiple,s.defaultValue,!0):ls(r,!!s.multiple,s.multiple?[]:"",!1))}r[wo]=s}catch(M){_t(t,t.return,M)}}break;case 6:if(Pn(e,t),Vn(t),i&4){if(t.stateNode===null)throw Error(re(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(M){_t(t,t.return,M)}}break;case 3:if(Pn(e,t),Vn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{yo(e.containerInfo)}catch(M){_t(t,t.return,M)}break;case 4:Pn(e,t),Vn(t);break;case 13:Pn(e,t),Vn(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Pf=Mt())),i&4&&cp(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(Vt=(u=Vt)||f,Pn(e,t),Vt=u):Pn(e,t),Vn(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(ye=t,f=t.child;f!==null;){for(p=ye=f;ye!==null;){switch(h=ye,x=h.child,h.tag){case 0:case 11:case 14:case 15:co(4,h,h.return);break;case 1:rs(h,h.return);var _=h.stateNode;if(typeof _.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(M){_t(i,n,M)}}break;case 5:rs(h,h.return);break;case 22:if(h.memoizedState!==null){dp(p);continue}}x!==null?(x.return=h,ye=x):dp(p)}f=f.sibling}e:for(f=null,p=t;;){if(p.tag===5){if(f===null){f=p;try{r=p.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(l=p.stateNode,c=p.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=Hm("display",o))}catch(M){_t(t,t.return,M)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=u?"":p.memoizedProps}catch(M){_t(t,t.return,M)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Pn(e,t),Vn(t),i&4&&cp(t);break;case 21:break;default:Pn(e,t),Vn(t)}}function Vn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(p0(n)){var i=n;break e}n=n.return}throw Error(re(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(mo(r,""),i.flags&=-33);var s=lp(t);Ku(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,l=lp(t);$u(t,l,o);break;default:throw Error(re(161))}}catch(c){_t(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Oy(t,e,n){ye=t,x0(t)}function x0(t,e,n){for(var i=(t.mode&1)!==0;ye!==null;){var r=ye,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||la;if(!o){var l=r.alternate,c=l!==null&&l.memoizedState!==null||Vt;l=la;var u=Vt;if(la=o,(Vt=c)&&!u)for(ye=r;ye!==null;)o=ye,c=o.child,o.tag===22&&o.memoizedState!==null?fp(r):c!==null?(c.return=o,ye=c):fp(r);for(;s!==null;)ye=s,x0(s),s=s.sibling;ye=r,la=l,Vt=u}up(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ye=s):up(t)}}function up(t){for(;ye!==null;){var e=ye;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Vt||zl(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Vt)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:In(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Yh(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Yh(e,o,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&yo(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(re(163))}Vt||e.flags&512&&Yu(e)}catch(h){_t(e,e.return,h)}}if(e===t){ye=null;break}if(n=e.sibling,n!==null){n.return=e.return,ye=n;break}ye=e.return}}function dp(t){for(;ye!==null;){var e=ye;if(e===t){ye=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ye=n;break}ye=e.return}}function fp(t){for(;ye!==null;){var e=ye;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{zl(4,e)}catch(c){_t(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){_t(e,r,c)}}var s=e.return;try{Yu(e)}catch(c){_t(e,s,c)}break;case 5:var o=e.return;try{Yu(e)}catch(c){_t(e,o,c)}}}catch(c){_t(e,e.return,c)}if(e===t){ye=null;break}var l=e.sibling;if(l!==null){l.return=e.return,ye=l;break}ye=e.return}}var jy=Math.ceil,xl=yi.ReactCurrentDispatcher,bf=yi.ReactCurrentOwner,Cn=yi.ReactCurrentBatchConfig,Ye=0,Dt=null,wt=null,Ut=0,hn=0,ss=Zi(0),Ct=0,Po=null,Tr=0,Bl=0,Rf=0,uo=null,Jt=null,Pf=0,Es=1/0,oi=null,vl=!1,Zu=null,Oi=null,ca=!1,Ii=null,yl=0,fo=0,Qu=null,ja=-1,Ha=0;function Yt(){return Ye&6?Mt():ja!==-1?ja:ja=Mt()}function ji(t){return t.mode&1?Ye&2&&Ut!==0?Ut&-Ut:wy.transition!==null?(Ha===0&&(Ha=tg()),Ha):(t=st,t!==0||(t=window.event,t=t===void 0?16:lg(t.type)),t):1}function jn(t,e,n,i){if(50<fo)throw fo=0,Qu=null,Error(re(185));Io(t,n,i),(!(Ye&2)||t!==Dt)&&(t===Dt&&(!(Ye&2)&&(Bl|=n),Ct===4&&Di(t,Ut)),on(t,i),n===1&&Ye===0&&!(e.mode&1)&&(Es=Mt()+500,Nl&&Qi()))}function on(t,e){var n=t.callbackNode;wv(t,e);var i=nl(t,t===Dt?Ut:0);if(i===0)n!==null&&Sh(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Sh(n),e===1)t.tag===0?Ey(hp.bind(null,t)):Ag(hp.bind(null,t)),yy(function(){!(Ye&6)&&Qi()}),n=null;else{switch(ng(i)){case 1:n=tf;break;case 4:n=Jm;break;case 16:n=tl;break;case 536870912:n=eg;break;default:n=tl}n=T0(n,v0.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function v0(t,e){if(ja=-1,Ha=0,Ye&6)throw Error(re(327));var n=t.callbackNode;if(hs()&&t.callbackNode!==n)return null;var i=nl(t,t===Dt?Ut:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=_l(t,i);else{e=i;var r=Ye;Ye|=2;var s=_0();(Dt!==t||Ut!==e)&&(oi=null,Es=Mt()+500,_r(t,e));do try{Gy();break}catch(l){y0(t,l)}while(!0);mf(),xl.current=s,Ye=r,wt!==null?e=0:(Dt=null,Ut=0,e=Ct)}if(e!==0){if(e===2&&(r=Tu(t),r!==0&&(i=r,e=Ju(t,r))),e===1)throw n=Po,_r(t,0),Di(t,i),on(t,Mt()),n;if(e===6)Di(t,i);else{if(r=t.current.alternate,!(i&30)&&!Hy(r)&&(e=_l(t,i),e===2&&(s=Tu(t),s!==0&&(i=s,e=Ju(t,s))),e===1))throw n=Po,_r(t,0),Di(t,i),on(t,Mt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(re(345));case 2:cr(t,Jt,oi);break;case 3:if(Di(t,i),(i&130023424)===i&&(e=Pf+500-Mt(),10<e)){if(nl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Yt(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Fu(cr.bind(null,t,Jt,oi),e);break}cr(t,Jt,oi);break;case 4:if(Di(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-On(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Mt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*jy(i/1960))-i,10<i){t.timeoutHandle=Fu(cr.bind(null,t,Jt,oi),i);break}cr(t,Jt,oi);break;case 5:cr(t,Jt,oi);break;default:throw Error(re(329))}}}return on(t,Mt()),t.callbackNode===n?v0.bind(null,t):null}function Ju(t,e){var n=uo;return t.current.memoizedState.isDehydrated&&(_r(t,e).flags|=256),t=_l(t,e),t!==2&&(e=Jt,Jt=n,e!==null&&ed(e)),t}function ed(t){Jt===null?Jt=t:Jt.push.apply(Jt,t)}function Hy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Hn(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Di(t,e){for(e&=~Rf,e&=~Bl,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-On(e),i=1<<n;t[n]=-1,e&=~i}}function hp(t){if(Ye&6)throw Error(re(327));hs();var e=nl(t,0);if(!(e&1))return on(t,Mt()),null;var n=_l(t,e);if(t.tag!==0&&n===2){var i=Tu(t);i!==0&&(e=i,n=Ju(t,i))}if(n===1)throw n=Po,_r(t,0),Di(t,e),on(t,Mt()),n;if(n===6)throw Error(re(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,cr(t,Jt,oi),on(t,Mt()),null}function Df(t,e){var n=Ye;Ye|=1;try{return t(e)}finally{Ye=n,Ye===0&&(Es=Mt()+500,Nl&&Qi())}}function Cr(t){Ii!==null&&Ii.tag===0&&!(Ye&6)&&hs();var e=Ye;Ye|=1;var n=Cn.transition,i=st;try{if(Cn.transition=null,st=1,t)return t()}finally{st=i,Cn.transition=n,Ye=e,!(Ye&6)&&Qi()}}function Lf(){hn=ss.current,ft(ss)}function _r(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,vy(n)),wt!==null)for(n=wt.return;n!==null;){var i=n;switch(ff(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&al();break;case 3:Ss(),ft(rn),ft(Gt),Sf();break;case 5:_f(i);break;case 4:Ss();break;case 13:ft(pt);break;case 19:ft(pt);break;case 10:gf(i.type._context);break;case 22:case 23:Lf()}n=n.return}if(Dt=t,wt=t=Hi(t.current,null),Ut=hn=e,Ct=0,Po=null,Rf=Bl=Tr=0,Jt=uo=null,mr!==null){for(e=0;e<mr.length;e++)if(n=mr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}mr=null}return t}function y0(t,e){do{var n=wt;try{if(mf(),za.current=gl,ml){for(var i=mt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}ml=!1}if(wr=0,Pt=Tt=mt=null,lo=!1,Ao=0,bf.current=null,n===null||n.return===null){Ct=1,Po=e,wt=null;break}e:{var s=t,o=n.return,l=n,c=e;if(e=Ut,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,f=l,p=f.tag;if(!(f.mode&1)&&(p===0||p===11||p===15)){var h=f.alternate;h?(f.updateQueue=h.updateQueue,f.memoizedState=h.memoizedState,f.lanes=h.lanes):(f.updateQueue=null,f.memoizedState=null)}var x=ep(o);if(x!==null){x.flags&=-257,tp(x,o,l,s,e),x.mode&1&&Jh(s,u,e),e=x,c=u;var _=e.updateQueue;if(_===null){var M=new Set;M.add(c),e.updateQueue=M}else _.add(c);break e}else{if(!(e&1)){Jh(s,u,e),Ff();break e}c=Error(re(426))}}else if(ht&&l.mode&1){var g=ep(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),tp(g,o,l,s,e),hf(Ms(c,l));break e}}s=c=Ms(c,l),Ct!==4&&(Ct=2),uo===null?uo=[s]:uo.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=n0(s,c,e);qh(s,d);break e;case 1:l=c;var y=s.type,m=s.stateNode;if(!(s.flags&128)&&(typeof y.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Oi===null||!Oi.has(m)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=i0(s,l,e);qh(s,S);break e}}s=s.return}while(s!==null)}M0(n)}catch(P){e=P,wt===n&&n!==null&&(wt=n=n.return);continue}break}while(!0)}function _0(){var t=xl.current;return xl.current=gl,t===null?gl:t}function Ff(){(Ct===0||Ct===3||Ct===2)&&(Ct=4),Dt===null||!(Tr&268435455)&&!(Bl&268435455)||Di(Dt,Ut)}function _l(t,e){var n=Ye;Ye|=2;var i=_0();(Dt!==t||Ut!==e)&&(oi=null,_r(t,e));do try{Vy();break}catch(r){y0(t,r)}while(!0);if(mf(),Ye=n,xl.current=i,wt!==null)throw Error(re(261));return Dt=null,Ut=0,Ct}function Vy(){for(;wt!==null;)S0(wt)}function Gy(){for(;wt!==null&&!mv();)S0(wt)}function S0(t){var e=w0(t.alternate,t,hn);t.memoizedProps=t.pendingProps,e===null?M0(t):wt=e,bf.current=null}function M0(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=ky(n,e),n!==null){n.flags&=32767,wt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ct=6,wt=null;return}}else if(n=Uy(n,e,hn),n!==null){wt=n;return}if(e=e.sibling,e!==null){wt=e;return}wt=e=t}while(e!==null);Ct===0&&(Ct=5)}function cr(t,e,n){var i=st,r=Cn.transition;try{Cn.transition=null,st=1,Wy(t,e,n,i)}finally{Cn.transition=r,st=i}return null}function Wy(t,e,n,i){do hs();while(Ii!==null);if(Ye&6)throw Error(re(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(re(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Tv(t,s),t===Dt&&(wt=Dt=null,Ut=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ca||(ca=!0,T0(tl,function(){return hs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Cn.transition,Cn.transition=null;var o=st;st=1;var l=Ye;Ye|=4,bf.current=null,By(t,n),g0(n,t),dy(Du),il=!!Pu,Du=Pu=null,t.current=n,Oy(n),gv(),Ye=l,st=o,Cn.transition=s}else t.current=n;if(ca&&(ca=!1,Ii=t,yl=r),s=t.pendingLanes,s===0&&(Oi=null),yv(n.stateNode),on(t,Mt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(vl)throw vl=!1,t=Zu,Zu=null,t;return yl&1&&t.tag!==0&&hs(),s=t.pendingLanes,s&1?t===Qu?fo++:(fo=0,Qu=t):fo=0,Qi(),null}function hs(){if(Ii!==null){var t=ng(yl),e=Cn.transition,n=st;try{if(Cn.transition=null,st=16>t?16:t,Ii===null)var i=!1;else{if(t=Ii,Ii=null,yl=0,Ye&6)throw Error(re(331));var r=Ye;for(Ye|=4,ye=t.current;ye!==null;){var s=ye,o=s.child;if(ye.flags&16){var l=s.deletions;if(l!==null){for(var c=0;c<l.length;c++){var u=l[c];for(ye=u;ye!==null;){var f=ye;switch(f.tag){case 0:case 11:case 15:co(8,f,s)}var p=f.child;if(p!==null)p.return=f,ye=p;else for(;ye!==null;){f=ye;var h=f.sibling,x=f.return;if(h0(f),f===u){ye=null;break}if(h!==null){h.return=x,ye=h;break}ye=x}}}var _=s.alternate;if(_!==null){var M=_.child;if(M!==null){_.child=null;do{var g=M.sibling;M.sibling=null,M=g}while(M!==null)}}ye=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ye=o;else e:for(;ye!==null;){if(s=ye,s.flags&2048)switch(s.tag){case 0:case 11:case 15:co(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,ye=d;break e}ye=s.return}}var y=t.current;for(ye=y;ye!==null;){o=ye;var m=o.child;if(o.subtreeFlags&2064&&m!==null)m.return=o,ye=m;else e:for(o=y;ye!==null;){if(l=ye,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:zl(9,l)}}catch(P){_t(l,l.return,P)}if(l===o){ye=null;break e}var S=l.sibling;if(S!==null){S.return=l.return,ye=S;break e}ye=l.return}}if(Ye=r,Qi(),Yn&&typeof Yn.onPostCommitFiberRoot=="function")try{Yn.onPostCommitFiberRoot(Pl,t)}catch{}i=!0}return i}finally{st=n,Cn.transition=e}}return!1}function pp(t,e,n){e=Ms(n,e),e=n0(t,e,1),t=Bi(t,e,1),e=Yt(),t!==null&&(Io(t,1,e),on(t,e))}function _t(t,e,n){if(t.tag===3)pp(t,t,n);else for(;e!==null;){if(e.tag===3){pp(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Oi===null||!Oi.has(i))){t=Ms(n,t),t=i0(e,t,1),e=Bi(e,t,1),t=Yt(),e!==null&&(Io(e,1,t),on(e,t));break}}e=e.return}}function Xy(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Yt(),t.pingedLanes|=t.suspendedLanes&n,Dt===t&&(Ut&n)===n&&(Ct===4||Ct===3&&(Ut&130023424)===Ut&&500>Mt()-Pf?_r(t,0):Rf|=n),on(t,e)}function E0(t,e){e===0&&(t.mode&1?(e=Jo,Jo<<=1,!(Jo&130023424)&&(Jo=4194304)):e=1);var n=Yt();t=gi(t,e),t!==null&&(Io(t,e,n),on(t,n))}function qy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),E0(t,n)}function Yy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(re(314))}i!==null&&i.delete(e),E0(t,n)}var w0;w0=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||rn.current)nn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return nn=!1,Ny(t,e,n);nn=!!(t.flags&131072)}else nn=!1,ht&&e.flags&1048576&&bg(e,ul,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Oa(t,e),t=e.pendingProps;var r=vs(e,Gt.current);fs(e,n),r=Ef(null,e,i,t,r,n);var s=wf();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,sn(i)?(s=!0,ll(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,vf(e),r.updater=kl,e.stateNode=r,r._reactInternals=e,Ou(e,i,t,n),e=Vu(null,e,i,!0,s,n)):(e.tag=0,ht&&s&&df(e),qt(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Oa(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Ky(i),t=In(i,t),r){case 0:e=Hu(null,e,i,t,n);break e;case 1:e=rp(null,e,i,t,n);break e;case 11:e=np(null,e,i,t,n);break e;case 14:e=ip(null,e,i,In(i.type,t),n);break e}throw Error(re(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:In(i,r),Hu(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:In(i,r),rp(t,e,i,r,n);case 3:e:{if(a0(e),t===null)throw Error(re(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Ig(t,e),hl(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ms(Error(re(423)),e),e=sp(t,e,i,n,r);break e}else if(i!==r){r=Ms(Error(re(424)),e),e=sp(t,e,i,n,r);break e}else for(pn=zi(e.stateNode.containerInfo.firstChild),mn=e,ht=!0,Un=null,n=Lg(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ys(),i===r){e=xi(t,e,n);break e}qt(t,e,i,n)}e=e.child}return e;case 5:return Ng(e),t===null&&ku(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Lu(i,r)?o=null:s!==null&&Lu(i,s)&&(e.flags|=32),o0(t,e),qt(t,e,o,n),e.child;case 6:return t===null&&ku(e),null;case 13:return l0(t,e,n);case 4:return yf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=_s(e,null,i,n):qt(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:In(i,r),np(t,e,i,r,n);case 7:return qt(t,e,e.pendingProps,n),e.child;case 8:return qt(t,e,e.pendingProps.children,n),e.child;case 12:return qt(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,at(dl,i._currentValue),i._currentValue=o,s!==null)if(Hn(s.value,o)){if(s.children===r.children&&!rn.current){e=xi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var l=s.dependencies;if(l!==null){o=s.child;for(var c=l.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=hi(-1,n&-n),c.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?c.next=c:(c.next=f.next,f.next=c),u.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),zu(s.return,n,e),l.lanes|=n;break}c=c.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(re(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),zu(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}qt(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,fs(e,n),r=An(r),i=i(r),e.flags|=1,qt(t,e,i,n),e.child;case 14:return i=e.type,r=In(i,e.pendingProps),r=In(i.type,r),ip(t,e,i,r,n);case 15:return r0(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:In(i,r),Oa(t,e),e.tag=1,sn(i)?(t=!0,ll(e)):t=!1,fs(e,n),t0(e,i,r),Ou(e,i,r,n),Vu(null,e,i,!0,t,n);case 19:return c0(t,e,n);case 22:return s0(t,e,n)}throw Error(re(156,e.tag))};function T0(t,e){return Qm(t,e)}function $y(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wn(t,e,n,i){return new $y(t,e,n,i)}function If(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ky(t){if(typeof t=="function")return If(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Qd)return 11;if(t===Jd)return 14}return 2}function Hi(t,e){var n=t.alternate;return n===null?(n=wn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Va(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")If(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case $r:return Sr(n.children,r,s,e);case Zd:o=8,r|=8;break;case uu:return t=wn(12,n,e,r|2),t.elementType=uu,t.lanes=s,t;case du:return t=wn(13,n,e,r),t.elementType=du,t.lanes=s,t;case fu:return t=wn(19,n,e,r),t.elementType=fu,t.lanes=s,t;case Nm:return Ol(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Fm:o=10;break e;case Im:o=9;break e;case Qd:o=11;break e;case Jd:o=14;break e;case bi:o=16,i=null;break e}throw Error(re(130,t==null?t:typeof t,""))}return e=wn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Sr(t,e,n,i){return t=wn(7,t,i,e),t.lanes=n,t}function Ol(t,e,n,i){return t=wn(22,t,i,e),t.elementType=Nm,t.lanes=n,t.stateNode={isHidden:!1},t}function wc(t,e,n){return t=wn(6,t,null,e),t.lanes=n,t}function Tc(t,e,n){return e=wn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Zy(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=sc(0),this.expirationTimes=sc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=sc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Nf(t,e,n,i,r,s,o,l,c){return t=new Zy(t,e,n,l,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=wn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},vf(s),t}function Qy(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Yr,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function C0(t){if(!t)return Xi;t=t._reactInternals;e:{if(Dr(t)!==t||t.tag!==1)throw Error(re(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(sn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(re(171))}if(t.tag===1){var n=t.type;if(sn(n))return Cg(t,n,e)}return e}function A0(t,e,n,i,r,s,o,l,c){return t=Nf(n,i,!0,t,r,s,o,l,c),t.context=C0(null),n=t.current,i=Yt(),r=ji(n),s=hi(i,r),s.callback=e??null,Bi(n,s,r),t.current.lanes=r,Io(t,r,i),on(t,i),t}function jl(t,e,n,i){var r=e.current,s=Yt(),o=ji(r);return n=C0(n),e.context===null?e.context=n:e.pendingContext=n,e=hi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Bi(r,e,o),t!==null&&(jn(t,r,o,s),ka(t,r,o)),o}function Sl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function mp(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Uf(t,e){mp(t,e),(t=t.alternate)&&mp(t,e)}function Jy(){return null}var b0=typeof reportError=="function"?reportError:function(t){console.error(t)};function kf(t){this._internalRoot=t}Hl.prototype.render=kf.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(re(409));jl(t,e,null,null)};Hl.prototype.unmount=kf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Cr(function(){jl(null,t,null,null)}),e[mi]=null}};function Hl(t){this._internalRoot=t}Hl.prototype.unstable_scheduleHydration=function(t){if(t){var e=sg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Pi.length&&e!==0&&e<Pi[n].priority;n++);Pi.splice(n,0,t),n===0&&ag(t)}};function zf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Vl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function gp(){}function e_(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Sl(o);s.call(u)}}var o=A0(e,i,t,0,null,!1,!1,"",gp);return t._reactRootContainer=o,t[mi]=o.current,Mo(t.nodeType===8?t.parentNode:t),Cr(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var l=i;i=function(){var u=Sl(c);l.call(u)}}var c=Nf(t,0,!1,null,null,!1,!1,"",gp);return t._reactRootContainer=c,t[mi]=c.current,Mo(t.nodeType===8?t.parentNode:t),Cr(function(){jl(e,c,n,i)}),c}function Gl(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var l=r;r=function(){var c=Sl(o);l.call(c)}}jl(e,o,t,r)}else o=e_(n,e,t,r,i);return Sl(o)}ig=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Js(e.pendingLanes);n!==0&&(nf(e,n|1),on(e,Mt()),!(Ye&6)&&(Es=Mt()+500,Qi()))}break;case 13:Cr(function(){var i=gi(t,1);if(i!==null){var r=Yt();jn(i,t,1,r)}}),Uf(t,1)}};rf=function(t){if(t.tag===13){var e=gi(t,134217728);if(e!==null){var n=Yt();jn(e,t,134217728,n)}Uf(t,134217728)}};rg=function(t){if(t.tag===13){var e=ji(t),n=gi(t,e);if(n!==null){var i=Yt();jn(n,t,e,i)}Uf(t,e)}};sg=function(){return st};og=function(t,e){var n=st;try{return st=t,e()}finally{st=n}};Mu=function(t,e,n){switch(e){case"input":if(mu(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Il(i);if(!r)throw Error(re(90));km(i),mu(i,r)}}}break;case"textarea":Bm(t,n);break;case"select":e=n.value,e!=null&&ls(t,!!n.multiple,e,!1)}};Xm=Df;qm=Cr;var t_={usingClientEntryPoint:!1,Events:[Uo,Jr,Il,Gm,Wm,Df]},Vs={findFiberByHostInstance:pr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},n_={bundleType:Vs.bundleType,version:Vs.version,rendererPackageName:Vs.rendererPackageName,rendererConfig:Vs.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:yi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Km(t),t===null?null:t.stateNode},findFiberByHostInstance:Vs.findFiberByHostInstance||Jy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ua=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ua.isDisabled&&ua.supportsFiber)try{Pl=ua.inject(n_),Yn=ua}catch{}}xn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=t_;xn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!zf(e))throw Error(re(200));return Qy(t,e,null,n)};xn.createRoot=function(t,e){if(!zf(t))throw Error(re(299));var n=!1,i="",r=b0;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Nf(t,1,!1,null,null,n,!1,i,r),t[mi]=e.current,Mo(t.nodeType===8?t.parentNode:t),new kf(e)};xn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(re(188)):(t=Object.keys(t).join(","),Error(re(268,t)));return t=Km(e),t=t===null?null:t.stateNode,t};xn.flushSync=function(t){return Cr(t)};xn.hydrate=function(t,e,n){if(!Vl(e))throw Error(re(200));return Gl(null,t,e,!0,n)};xn.hydrateRoot=function(t,e,n){if(!zf(t))throw Error(re(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=b0;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=A0(e,null,t,1,n??null,r,!1,s,o),t[mi]=e.current,Mo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Hl(e)};xn.render=function(t,e,n){if(!Vl(e))throw Error(re(200));return Gl(null,t,e,!1,n)};xn.unmountComponentAtNode=function(t){if(!Vl(t))throw Error(re(40));return t._reactRootContainer?(Cr(function(){Gl(null,null,t,!1,function(){t._reactRootContainer=null,t[mi]=null})}),!0):!1};xn.unstable_batchedUpdates=Df;xn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Vl(n))throw Error(re(200));if(t==null||t._reactInternals===void 0)throw Error(re(38));return Gl(t,e,n,!1,i)};xn.version="18.3.1-next-f1338f8080-20240426";function R0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(R0)}catch(t){console.error(t)}}R0(),Rm.exports=xn;var i_=Rm.exports,xp=i_;lu.createRoot=xp.createRoot,lu.hydrateRoot=xp.hydrateRoot;const P0="/api";function r_(){return localStorage.getItem("metro_token")}function Cc(t){t?localStorage.setItem("metro_token",t):localStorage.removeItem("metro_token")}function s_(){try{const t=localStorage.getItem("metro_user");return t?JSON.parse(t):null}catch{return null}}function Ac(t){t?localStorage.setItem("metro_user",JSON.stringify(t)):localStorage.removeItem("metro_user")}async function it(t,e={}){const n={...e.headers||{}},i=r_();i&&(n.Authorization=`Bearer ${i}`),!(e.body instanceof FormData)&&!n["Content-Type"]&&(n["Content-Type"]="application/json");const r=await fetch(`${P0}${t}`,{...e,headers:n});if(!r.ok){let s="Request failed";try{const o=await r.json();s=o.detail||o.message||s}catch{s=r.statusText}throw new Error(s)}return r.json()}const rt={login:async(t,e)=>{const n=await it("/auth/login",{method:"POST",body:JSON.stringify({email:t,password:e})});return Cc(n.access_token),Ac(n.user),n},register:async({full_name:t,email:e,password:n,confirm_password:i,department:r})=>{const s=await it("/auth/register",{method:"POST",body:JSON.stringify({full_name:t,email:e,password:n,confirm_password:i,department:r})});return Cc(s.access_token),Ac(s.user),s},forgotPassword:t=>it("/auth/forgot-password",{method:"POST",body:JSON.stringify({email:t})}),getMe:()=>it("/auth/me"),updateProfile:t=>it("/auth/profile",{method:"PUT",body:JSON.stringify(t)}),changePassword:(t,e)=>it("/auth/password",{method:"PUT",body:JSON.stringify({current_password:t,new_password:e})}),logout:()=>{Cc(null),Ac(null)},getDashboardStats:()=>it("/dashboard/stats"),getDocuments:(t={})=>{const e=new URLSearchParams;t.department&&e.append("department",t.department),t.category&&e.append("category",t.category),t.file_type&&e.append("file_type",t.file_type),t.language&&e.append("language",t.language),t.status&&e.append("status",t.status),t.search&&e.append("search",t.search);const n=e.toString()?`?${e.toString()}`:"";return it(`/documents${n}`)},getDocument:t=>it(`/documents/${t}`),uploadDocument:t=>it("/documents/upload",{method:"POST",body:t}),uploadDocumentsBatch:t=>it("/documents/upload-batch",{method:"POST",body:t}),getOCRStatus:()=>it("/system/ocr-status"),deleteDocument:t=>it(`/documents/${t}`,{method:"DELETE"}),downloadDocumentUrl:t=>`${P0}/documents/${t}/download`,getSummary:t=>it(`/summaries/${t}`),askAI:(t,e="en",n=null)=>it("/ask-ai",{method:"POST",body:JSON.stringify({question:t,language:e,document_id:n})}),getChatHistory:()=>it("/ask-ai/history"),clearChatHistory:()=>it("/ask-ai/history",{method:"DELETE"}),search:(t,e=null)=>{const n=new URLSearchParams({q:t});return e&&n.append("department",e),it(`/search?${n.toString()}`)},getDocumentMemory:(t="")=>{const e=t?`?q=${encodeURIComponent(t)}`:"";return it(`/document-memory${e}`)},getConflicts:()=>it("/conflicts"),verifyConflict:(t,e,n="")=>it(`/conflicts/${t}/verify`,{method:"POST",body:JSON.stringify({status:e,notes:n})}),getHiddenKnowledge:()=>it("/hidden-knowledge"),getKnowledgeGraph:()=>it("/knowledge-graph"),getAlerts:(t=null,e=null)=>{const n=new URLSearchParams;t&&n.append("department",t),e&&n.append("severity",e);const i=n.toString()?`?${n.toString()}`:"";return it(`/alerts${i}`)},acknowledgeAlert:t=>it(`/alerts/${t}/acknowledge`,{method:"POST"}),getDepartmentWorkspace:t=>it(`/departments/${encodeURIComponent(t)}`),generateShiftHandover:t=>it("/shift-handover/generate",{method:"POST",body:JSON.stringify(t||{})}),getLatestShiftHandover:()=>it("/shift-handover/latest"),getShiftHandoverHistory:()=>it("/shift-handover/history")};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bf="169",o_=0,vp=1,a_=2,D0=1,L0=2,si=3,qi=0,an=1,li=2,Vi=0,ps=1,yp=2,_p=3,Sp=4,l_=5,fr=100,c_=101,u_=102,d_=103,f_=104,h_=200,p_=201,m_=202,g_=203,td=204,nd=205,x_=206,v_=207,y_=208,__=209,S_=210,M_=211,E_=212,w_=213,T_=214,id=0,rd=1,sd=2,ws=3,od=4,ad=5,ld=6,cd=7,F0=0,C_=1,A_=2,Gi=0,b_=1,R_=2,P_=3,D_=4,L_=5,F_=6,I_=7,I0=300,Ts=301,Cs=302,ud=303,dd=304,Wl=306,fd=1e3,xr=1001,hd=1002,Tn=1003,N_=1004,da=1005,kn=1006,bc=1007,vr=1008,vi=1009,N0=1010,U0=1011,Do=1012,Of=1013,Ar=1014,di=1015,zo=1016,jf=1017,Hf=1018,As=1020,k0=35902,z0=1021,B0=1022,Bn=1023,O0=1024,j0=1025,ms=1026,bs=1027,H0=1028,Vf=1029,V0=1030,Gf=1031,Wf=1033,Ga=33776,Wa=33777,Xa=33778,qa=33779,pd=35840,md=35841,gd=35842,xd=35843,vd=36196,yd=37492,_d=37496,Sd=37808,Md=37809,Ed=37810,wd=37811,Td=37812,Cd=37813,Ad=37814,bd=37815,Rd=37816,Pd=37817,Dd=37818,Ld=37819,Fd=37820,Id=37821,Ya=36492,Nd=36494,Ud=36495,G0=36283,kd=36284,zd=36285,Bd=36286,U_=3200,k_=3201,W0=0,z_=1,Li="",Wn="srgb",Ji="srgb-linear",Xf="display-p3",Xl="display-p3-linear",Ml="linear",ut="srgb",El="rec709",wl="p3",Ir=7680,Mp=519,B_=512,O_=513,j_=514,X0=515,H_=516,V_=517,G_=518,W_=519,Ep=35044,wp="300 es",fi=2e3,Tl=2001;class Fs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rc=Math.PI/180,Cl=180/Math.PI;function Bo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[t&255]+Ot[t>>8&255]+Ot[t>>16&255]+Ot[t>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[n&63|128]+Ot[n>>8&255]+"-"+Ot[n>>16&255]+Ot[n>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function en(t,e,n){return Math.max(e,Math.min(n,t))}function X_(t,e){return(t%e+e)%e}function Pc(t,e,n){return(1-n)*t+n*e}function Gs(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Qt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}class $e{constructor(e=0,n=0){$e.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Be{constructor(e,n,i,r,s,o,l,c,u){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,l,c,u)}set(e,n,i,r,s,o,l,c,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=l,f[3]=n,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],l=i[3],c=i[6],u=i[1],f=i[4],p=i[7],h=i[2],x=i[5],_=i[8],M=r[0],g=r[3],d=r[6],y=r[1],m=r[4],S=r[7],P=r[2],A=r[5],C=r[8];return s[0]=o*M+l*y+c*P,s[3]=o*g+l*m+c*A,s[6]=o*d+l*S+c*C,s[1]=u*M+f*y+p*P,s[4]=u*g+f*m+p*A,s[7]=u*d+f*S+p*C,s[2]=h*M+x*y+_*P,s[5]=h*g+x*m+_*A,s[8]=h*d+x*S+_*C,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],f=e[8];return n*o*f-n*l*u-i*s*f+i*l*c+r*s*u-r*o*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],f=e[8],p=f*o-l*u,h=l*c-f*s,x=u*s-o*c,_=n*p+i*h+r*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=p*M,e[1]=(r*u-f*i)*M,e[2]=(l*i-r*o)*M,e[3]=h*M,e[4]=(f*n-r*c)*M,e[5]=(r*s-l*n)*M,e[6]=x*M,e[7]=(i*c-u*n)*M,e[8]=(o*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,l){const c=Math.cos(s),u=Math.sin(s);return this.set(i*c,i*u,-i*(c*o+u*l)+o+e,-r*u,r*c,-r*(-u*o+c*l)+l+n,0,0,1),this}scale(e,n){return this.premultiply(Dc.makeScale(e,n)),this}rotate(e){return this.premultiply(Dc.makeRotation(-e)),this}translate(e,n){return this.premultiply(Dc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Dc=new Be;function q0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Al(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function q_(){const t=Al("canvas");return t.style.display="block",t}const Tp={};function $a(t){t in Tp||(Tp[t]=!0,console.warn(t))}function Y_(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function $_(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function K_(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Cp=new Be().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ap=new Be().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ws={[Ji]:{transfer:Ml,primaries:El,luminanceCoefficients:[.2126,.7152,.0722],toReference:t=>t,fromReference:t=>t},[Wn]:{transfer:ut,primaries:El,luminanceCoefficients:[.2126,.7152,.0722],toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[Xl]:{transfer:Ml,primaries:wl,luminanceCoefficients:[.2289,.6917,.0793],toReference:t=>t.applyMatrix3(Ap),fromReference:t=>t.applyMatrix3(Cp)},[Xf]:{transfer:ut,primaries:wl,luminanceCoefficients:[.2289,.6917,.0793],toReference:t=>t.convertSRGBToLinear().applyMatrix3(Ap),fromReference:t=>t.applyMatrix3(Cp).convertLinearToSRGB()}},Z_=new Set([Ji,Xl]),et={enabled:!0,_workingColorSpace:Ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!Z_.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=Ws[e].toReference,r=Ws[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return Ws[t].primaries},getTransfer:function(t){return t===Li?Ml:Ws[t].transfer},getLuminanceCoefficients:function(t,e=this._workingColorSpace){return t.fromArray(Ws[e].luminanceCoefficients)}};function gs(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Lc(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Nr;class Q_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=Al("canvas")),Nr.width=e.width,Nr.height=e.height;const i=Nr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Nr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Al("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gs(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(gs(n[i]/255)*255):n[i]=gs(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let J_=0;class Y0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=Bo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Fc(r[o].image)):s.push(Fc(r[o]))}else s=Fc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Fc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Q_.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let e1=0;class ln extends Fs{constructor(e=ln.DEFAULT_IMAGE,n=ln.DEFAULT_MAPPING,i=xr,r=xr,s=kn,o=vr,l=Bn,c=vi,u=ln.DEFAULT_ANISOTROPY,f=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=Bo(),this.name="",this.source=new Y0(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==I0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fd:e.x=e.x-Math.floor(e.x);break;case xr:e.x=e.x<0?0:1;break;case hd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fd:e.y=e.y-Math.floor(e.y);break;case xr:e.y=e.y<0?0:1;break;case hd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=I0;ln.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,n=0,i=0,r=1){ot.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,u=c[0],f=c[4],p=c[8],h=c[1],x=c[5],_=c[9],M=c[2],g=c[6],d=c[10];if(Math.abs(f-h)<.01&&Math.abs(p-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(p+M)<.1&&Math.abs(_+g)<.1&&Math.abs(u+x+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const m=(u+1)/2,S=(x+1)/2,P=(d+1)/2,A=(f+h)/4,C=(p+M)/4,b=(_+g)/4;return m>S&&m>P?m<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(m),r=A/i,s=C/i):S>P?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=A/r,s=b/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=C/s,r=b/s),this.set(i,r,s,n),this}let y=Math.sqrt((g-_)*(g-_)+(p-M)*(p-M)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(p-M)/y,this.z=(h-f)/y,this.w=Math.acos((u+x+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class t1 extends Fs{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new ot(0,0,e,n),this.scissorTest=!1,this.viewport=new ot(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new ln(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let l=0;l<o;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Y0(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class br extends t1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class $0 extends ln{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class n1 extends ln{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,l){let c=i[r+0],u=i[r+1],f=i[r+2],p=i[r+3];const h=s[o+0],x=s[o+1],_=s[o+2],M=s[o+3];if(l===0){e[n+0]=c,e[n+1]=u,e[n+2]=f,e[n+3]=p;return}if(l===1){e[n+0]=h,e[n+1]=x,e[n+2]=_,e[n+3]=M;return}if(p!==M||c!==h||u!==x||f!==_){let g=1-l;const d=c*h+u*x+f*_+p*M,y=d>=0?1:-1,m=1-d*d;if(m>Number.EPSILON){const P=Math.sqrt(m),A=Math.atan2(P,d*y);g=Math.sin(g*A)/P,l=Math.sin(l*A)/P}const S=l*y;if(c=c*g+h*S,u=u*g+x*S,f=f*g+_*S,p=p*g+M*S,g===1-l){const P=1/Math.sqrt(c*c+u*u+f*f+p*p);c*=P,u*=P,f*=P,p*=P}}e[n]=c,e[n+1]=u,e[n+2]=f,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,o){const l=i[r],c=i[r+1],u=i[r+2],f=i[r+3],p=s[o],h=s[o+1],x=s[o+2],_=s[o+3];return e[n]=l*_+f*p+c*x-u*h,e[n+1]=c*_+f*h+u*p-l*x,e[n+2]=u*_+f*x+l*h-c*p,e[n+3]=f*_-l*p-c*h-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,c=Math.sin,u=l(i/2),f=l(r/2),p=l(s/2),h=c(i/2),x=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=h*f*p+u*x*_,this._y=u*x*p-h*f*_,this._z=u*f*_+h*x*p,this._w=u*f*p-h*x*_;break;case"YXZ":this._x=h*f*p+u*x*_,this._y=u*x*p-h*f*_,this._z=u*f*_-h*x*p,this._w=u*f*p+h*x*_;break;case"ZXY":this._x=h*f*p-u*x*_,this._y=u*x*p+h*f*_,this._z=u*f*_+h*x*p,this._w=u*f*p-h*x*_;break;case"ZYX":this._x=h*f*p-u*x*_,this._y=u*x*p+h*f*_,this._z=u*f*_-h*x*p,this._w=u*f*p+h*x*_;break;case"YZX":this._x=h*f*p+u*x*_,this._y=u*x*p+h*f*_,this._z=u*f*_-h*x*p,this._w=u*f*p-h*x*_;break;case"XZY":this._x=h*f*p-u*x*_,this._y=u*x*p-h*f*_,this._z=u*f*_+h*x*p,this._w=u*f*p+h*x*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],l=n[5],c=n[9],u=n[2],f=n[6],p=n[10],h=i+l+p;if(h>0){const x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(f-c)*x,this._y=(s-u)*x,this._z=(o-r)*x}else if(i>l&&i>p){const x=2*Math.sqrt(1+i-l-p);this._w=(f-c)/x,this._x=.25*x,this._y=(r+o)/x,this._z=(s+u)/x}else if(l>p){const x=2*Math.sqrt(1+l-i-p);this._w=(s-u)/x,this._x=(r+o)/x,this._y=.25*x,this._z=(c+f)/x}else{const x=2*Math.sqrt(1+p-i-l);this._w=(o-r)/x,this._x=(s+u)/x,this._y=(c+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,l=n._x,c=n._y,u=n._z,f=n._w;return this._x=i*f+o*l+r*u-s*c,this._y=r*f+o*c+s*l-i*u,this._z=s*f+o*u+i*c-r*l,this._w=o*f-i*l-r*c-s*u,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let l=o*e._w+i*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-l*l;if(c<=Number.EPSILON){const x=1-n;return this._w=x*o+n*this._w,this._x=x*i+n*this._x,this._y=x*r+n*this._y,this._z=x*s+n*this._z,this.normalize(),this}const u=Math.sqrt(c),f=Math.atan2(u,l),p=Math.sin((1-n)*f)/u,h=Math.sin(n*f)/u;return this._w=o*p+this._w*h,this._x=i*p+this._x*h,this._y=r*p+this._y*h,this._z=s*p+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,n=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(bp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(bp.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,l=e.z,c=e.w,u=2*(o*r-l*i),f=2*(l*n-s*r),p=2*(s*i-o*n);return this.x=n+c*u+o*p-l*f,this.y=i+c*f+l*u-s*p,this.z=r+c*p+s*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,l=n.y,c=n.z;return this.x=r*c-s*l,this.y=s*o-i*c,this.z=i*l-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ic=new O,bp=new Oo;class jo{constructor(e=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Dn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Dn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Dn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(s,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),ha.subVectors(this.max,Xs),Ur.subVectors(e.a,Xs),kr.subVectors(e.b,Xs),zr.subVectors(e.c,Xs),Mi.subVectors(kr,Ur),Ei.subVectors(zr,kr),nr.subVectors(Ur,zr);let n=[0,-Mi.z,Mi.y,0,-Ei.z,Ei.y,0,-nr.z,nr.y,Mi.z,0,-Mi.x,Ei.z,0,-Ei.x,nr.z,0,-nr.x,-Mi.y,Mi.x,0,-Ei.y,Ei.x,0,-nr.y,nr.x,0];return!Nc(n,Ur,kr,zr,ha)||(n=[1,0,0,0,1,0,0,0,1],!Nc(n,Ur,kr,zr,ha))?!1:(pa.crossVectors(Mi,Ei),n=[pa.x,pa.y,pa.z],Nc(n,Ur,kr,zr,ha))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ei=[new O,new O,new O,new O,new O,new O,new O,new O],Dn=new O,fa=new jo,Ur=new O,kr=new O,zr=new O,Mi=new O,Ei=new O,nr=new O,Xs=new O,ha=new O,pa=new O,ir=new O;function Nc(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){ir.fromArray(t,s);const l=r.x*Math.abs(ir.x)+r.y*Math.abs(ir.y)+r.z*Math.abs(ir.z),c=e.dot(ir),u=n.dot(ir),f=i.dot(ir);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>l)return!1}return!0}const i1=new jo,qs=new O,Uc=new O;class qf{constructor(e=new O,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):i1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);const n=qs.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(qs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(Uc)),this.expandByPoint(qs.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ti=new O,kc=new O,ma=new O,wi=new O,zc=new O,ga=new O,Bc=new O;class r1{constructor(e=new O,n=new O(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ti.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,n),ti.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){kc.copy(e).add(n).multiplyScalar(.5),ma.copy(n).sub(e).normalize(),wi.copy(this.origin).sub(kc);const s=e.distanceTo(n)*.5,o=-this.direction.dot(ma),l=wi.dot(this.direction),c=-wi.dot(ma),u=wi.lengthSq(),f=Math.abs(1-o*o);let p,h,x,_;if(f>0)if(p=o*c-l,h=o*l-c,_=s*f,p>=0)if(h>=-_)if(h<=_){const M=1/f;p*=M,h*=M,x=p*(p+o*h+2*l)+h*(o*p+h+2*c)+u}else h=s,p=Math.max(0,-(o*h+l)),x=-p*p+h*(h+2*c)+u;else h=-s,p=Math.max(0,-(o*h+l)),x=-p*p+h*(h+2*c)+u;else h<=-_?(p=Math.max(0,-(-o*s+l)),h=p>0?-s:Math.min(Math.max(-s,-c),s),x=-p*p+h*(h+2*c)+u):h<=_?(p=0,h=Math.min(Math.max(-s,-c),s),x=h*(h+2*c)+u):(p=Math.max(0,-(o*s+l)),h=p>0?s:Math.min(Math.max(-s,-c),s),x=-p*p+h*(h+2*c)+u);else h=o>0?-s:s,p=Math.max(0,-(o*h+l)),x=-p*p+h*(h+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(kc).addScaledVector(ma,h),x}intersectSphere(e,n){ti.subVectors(e.center,this.origin);const i=ti.dot(this.direction),r=ti.dot(ti)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,l,c;const u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),f>=0?(s=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(l=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(l=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,n,i,r,s){zc.subVectors(n,e),ga.subVectors(i,e),Bc.crossVectors(zc,ga);let o=this.direction.dot(Bc),l;if(o>0){if(r)return null;l=1}else if(o<0)l=-1,o=-o;else return null;wi.subVectors(this.origin,e);const c=l*this.direction.dot(ga.crossVectors(wi,ga));if(c<0)return null;const u=l*this.direction.dot(zc.cross(wi));if(u<0||c+u>o)return null;const f=-l*wi.dot(Bc);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,n,i,r,s,o,l,c,u,f,p,h,x,_,M,g){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,l,c,u,f,p,h,x,_,M,g)}set(e,n,i,r,s,o,l,c,u,f,p,h,x,_,M,g){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=l,d[13]=c,d[2]=u,d[6]=f,d[10]=p,d[14]=h,d[3]=x,d[7]=_,d[11]=M,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/Br.setFromMatrixColumn(e,0).length(),s=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),u=Math.sin(r),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const h=o*f,x=o*p,_=l*f,M=l*p;n[0]=c*f,n[4]=-c*p,n[8]=u,n[1]=x+_*u,n[5]=h-M*u,n[9]=-l*c,n[2]=M-h*u,n[6]=_+x*u,n[10]=o*c}else if(e.order==="YXZ"){const h=c*f,x=c*p,_=u*f,M=u*p;n[0]=h+M*l,n[4]=_*l-x,n[8]=o*u,n[1]=o*p,n[5]=o*f,n[9]=-l,n[2]=x*l-_,n[6]=M+h*l,n[10]=o*c}else if(e.order==="ZXY"){const h=c*f,x=c*p,_=u*f,M=u*p;n[0]=h-M*l,n[4]=-o*p,n[8]=_+x*l,n[1]=x+_*l,n[5]=o*f,n[9]=M-h*l,n[2]=-o*u,n[6]=l,n[10]=o*c}else if(e.order==="ZYX"){const h=o*f,x=o*p,_=l*f,M=l*p;n[0]=c*f,n[4]=_*u-x,n[8]=h*u+M,n[1]=c*p,n[5]=M*u+h,n[9]=x*u-_,n[2]=-u,n[6]=l*c,n[10]=o*c}else if(e.order==="YZX"){const h=o*c,x=o*u,_=l*c,M=l*u;n[0]=c*f,n[4]=M-h*p,n[8]=_*p+x,n[1]=p,n[5]=o*f,n[9]=-l*f,n[2]=-u*f,n[6]=x*p+_,n[10]=h-M*p}else if(e.order==="XZY"){const h=o*c,x=o*u,_=l*c,M=l*u;n[0]=c*f,n[4]=-p,n[8]=u*f,n[1]=h*p+M,n[5]=o*f,n[9]=x*p-_,n[2]=_*p-x,n[6]=l*f,n[10]=M*p+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s1,e,o1)}lookAt(e,n,i){const r=this.elements;return dn.subVectors(e,n),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ti.crossVectors(i,dn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ti.crossVectors(i,dn)),Ti.normalize(),xa.crossVectors(dn,Ti),r[0]=Ti.x,r[4]=xa.x,r[8]=dn.x,r[1]=Ti.y,r[5]=xa.y,r[9]=dn.y,r[2]=Ti.z,r[6]=xa.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],l=i[4],c=i[8],u=i[12],f=i[1],p=i[5],h=i[9],x=i[13],_=i[2],M=i[6],g=i[10],d=i[14],y=i[3],m=i[7],S=i[11],P=i[15],A=r[0],C=r[4],b=r[8],B=r[12],v=r[1],E=r[5],k=r[9],F=r[13],W=r[2],K=r[6],H=r[10],z=r[14],D=r[3],Y=r[7],ee=r[11],oe=r[15];return s[0]=o*A+l*v+c*W+u*D,s[4]=o*C+l*E+c*K+u*Y,s[8]=o*b+l*k+c*H+u*ee,s[12]=o*B+l*F+c*z+u*oe,s[1]=f*A+p*v+h*W+x*D,s[5]=f*C+p*E+h*K+x*Y,s[9]=f*b+p*k+h*H+x*ee,s[13]=f*B+p*F+h*z+x*oe,s[2]=_*A+M*v+g*W+d*D,s[6]=_*C+M*E+g*K+d*Y,s[10]=_*b+M*k+g*H+d*ee,s[14]=_*B+M*F+g*z+d*oe,s[3]=y*A+m*v+S*W+P*D,s[7]=y*C+m*E+S*K+P*Y,s[11]=y*b+m*k+S*H+P*ee,s[15]=y*B+m*F+S*z+P*oe,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],l=e[5],c=e[9],u=e[13],f=e[2],p=e[6],h=e[10],x=e[14],_=e[3],M=e[7],g=e[11],d=e[15];return _*(+s*c*p-r*u*p-s*l*h+i*u*h+r*l*x-i*c*x)+M*(+n*c*x-n*u*h+s*o*h-r*o*x+r*u*f-s*c*f)+g*(+n*u*p-n*l*x-s*o*p+i*o*x+s*l*f-i*u*f)+d*(-r*l*f-n*c*p+n*l*h+r*o*p-i*o*h+i*c*f)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],f=e[8],p=e[9],h=e[10],x=e[11],_=e[12],M=e[13],g=e[14],d=e[15],y=p*g*u-M*h*u+M*c*x-l*g*x-p*c*d+l*h*d,m=_*h*u-f*g*u-_*c*x+o*g*x+f*c*d-o*h*d,S=f*M*u-_*p*u+_*l*x-o*M*x-f*l*d+o*p*d,P=_*p*c-f*M*c-_*l*h+o*M*h+f*l*g-o*p*g,A=n*y+i*m+r*S+s*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=y*C,e[1]=(M*h*s-p*g*s-M*r*x+i*g*x+p*r*d-i*h*d)*C,e[2]=(l*g*s-M*c*s+M*r*u-i*g*u-l*r*d+i*c*d)*C,e[3]=(p*c*s-l*h*s-p*r*u+i*h*u+l*r*x-i*c*x)*C,e[4]=m*C,e[5]=(f*g*s-_*h*s+_*r*x-n*g*x-f*r*d+n*h*d)*C,e[6]=(_*c*s-o*g*s-_*r*u+n*g*u+o*r*d-n*c*d)*C,e[7]=(o*h*s-f*c*s+f*r*u-n*h*u-o*r*x+n*c*x)*C,e[8]=S*C,e[9]=(_*p*s-f*M*s-_*i*x+n*M*x+f*i*d-n*p*d)*C,e[10]=(o*M*s-_*l*s+_*i*u-n*M*u-o*i*d+n*l*d)*C,e[11]=(f*l*s-o*p*s-f*i*u+n*p*u+o*i*x-n*l*x)*C,e[12]=P*C,e[13]=(f*M*r-_*p*r+_*i*h-n*M*h-f*i*g+n*p*g)*C,e[14]=(_*l*r-o*M*r-_*i*c+n*M*c+o*i*g-n*l*g)*C,e[15]=(o*p*r-f*l*r+f*i*c-n*p*c-o*i*h+n*l*h)*C,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,l=e.y,c=e.z,u=s*o,f=s*l;return this.set(u*o+i,u*l-r*c,u*c+r*l,0,u*l+r*c,f*l+i,f*c-r*o,0,u*c-r*l,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,l=n._z,c=n._w,u=s+s,f=o+o,p=l+l,h=s*u,x=s*f,_=s*p,M=o*f,g=o*p,d=l*p,y=c*u,m=c*f,S=c*p,P=i.x,A=i.y,C=i.z;return r[0]=(1-(M+d))*P,r[1]=(x+S)*P,r[2]=(_-m)*P,r[3]=0,r[4]=(x-S)*A,r[5]=(1-(h+d))*A,r[6]=(g+y)*A,r[7]=0,r[8]=(_+m)*C,r[9]=(g-y)*C,r[10]=(1-(h+M))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=Br.set(r[0],r[1],r[2]).length();const o=Br.set(r[4],r[5],r[6]).length(),l=Br.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ln.copy(this);const u=1/s,f=1/o,p=1/l;return Ln.elements[0]*=u,Ln.elements[1]*=u,Ln.elements[2]*=u,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=p,Ln.elements[9]*=p,Ln.elements[10]*=p,n.setFromRotationMatrix(Ln),i.x=s,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,o,l=fi){const c=this.elements,u=2*s/(n-e),f=2*s/(i-r),p=(n+e)/(n-e),h=(i+r)/(i-r);let x,_;if(l===fi)x=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(l===Tl)x=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,l=fi){const c=this.elements,u=1/(n-e),f=1/(i-r),p=1/(o-s),h=(n+e)*u,x=(i+r)*f;let _,M;if(l===fi)_=(o+s)*p,M=-2*p;else if(l===Tl)_=s*p,M=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-x,c[2]=0,c[6]=0,c[10]=M,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Br=new O,Ln=new gt,s1=new O(0,0,0),o1=new O(1,1,1),Ti=new O,xa=new O,dn=new O,Rp=new gt,Pp=new Oo;class Qn{constructor(e=0,n=0,i=0,r=Qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],l=r[8],c=r[1],u=r[5],f=r[9],p=r[2],h=r[6],x=r[10];switch(n){case"XYZ":this._y=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-en(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Rp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rp,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Pp.setFromEuler(this),this.setFromQuaternion(Pp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qn.DEFAULT_ORDER="XYZ";let K0=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a1=0;const Dp=new O,Or=new Oo,ni=new gt,va=new O,Ys=new O,l1=new O,c1=new Oo,Lp=new O(1,0,0),Fp=new O(0,1,0),Ip=new O(0,0,1),Np={type:"added"},u1={type:"removed"},jr={type:"childadded",child:null},Oc={type:"childremoved",child:null};class Lt extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new O,n=new Qn,i=new Oo,r=new O(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new Be}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new K0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Or.setFromAxisAngle(e,n),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,n){return Or.setFromAxisAngle(e,n),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Lp,e)}rotateY(e){return this.rotateOnAxis(Fp,e)}rotateZ(e){return this.rotateOnAxis(Ip,e)}translateOnAxis(e,n){return Dp.copy(e).applyQuaternion(this.quaternion),this.position.add(Dp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Lp,e)}translateY(e){return this.translateOnAxis(Fp,e)}translateZ(e){return this.translateOnAxis(Ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?va.copy(e):va.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Ys,va,this.up):ni.lookAt(va,Ys,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),Or.setFromRotationMatrix(ni),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Np),jr.child=e,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(u1),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Np),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,l1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,c1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){const p=c[u];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(n){const l=o(e.geometries),c=o(e.materials),u=o(e.textures),f=o(e.images),p=o(e.shapes),h=o(e.skeletons),x=o(e.animations),_=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),x.length>0&&(i.animations=x),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(l){const c=[];for(const u in l){const f=l[u];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Lt.DEFAULT_UP=new O(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new O,ii=new O,jc=new O,ri=new O,Hr=new O,Vr=new O,Up=new O,Hc=new O,Vc=new O,Gc=new O,Wc=new ot,Xc=new ot,qc=new ot;class zn{constructor(e=new O,n=new O,i=new O){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Fn.subVectors(e,n),r.cross(Fn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Fn.subVectors(r,n),ii.subVectors(i,n),jc.subVectors(e,n);const o=Fn.dot(Fn),l=Fn.dot(ii),c=Fn.dot(jc),u=ii.dot(ii),f=ii.dot(jc),p=o*u-l*l;if(p===0)return s.set(0,0,0),null;const h=1/p,x=(u*c-l*f)*h,_=(o*f-l*c)*h;return s.set(1-x-_,_,x)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,n,i,r,s,o,l,c){return this.getBarycoord(e,n,i,r,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ri.x),c.addScaledVector(o,ri.y),c.addScaledVector(l,ri.z),c)}static getInterpolatedAttribute(e,n,i,r,s,o){return Wc.setScalar(0),Xc.setScalar(0),qc.setScalar(0),Wc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,i),qc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Wc,s.x),o.addScaledVector(Xc,s.y),o.addScaledVector(qc,s.z),o}static isFrontFacing(e,n,i,r){return Fn.subVectors(i,n),ii.subVectors(e,n),Fn.cross(ii).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Fn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return zn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return zn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,l;Hr.subVectors(r,i),Vr.subVectors(s,i),Hc.subVectors(e,i);const c=Hr.dot(Hc),u=Vr.dot(Hc);if(c<=0&&u<=0)return n.copy(i);Vc.subVectors(e,r);const f=Hr.dot(Vc),p=Vr.dot(Vc);if(f>=0&&p<=f)return n.copy(r);const h=c*p-f*u;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),n.copy(i).addScaledVector(Hr,o);Gc.subVectors(e,s);const x=Hr.dot(Gc),_=Vr.dot(Gc);if(_>=0&&x<=_)return n.copy(s);const M=x*u-c*_;if(M<=0&&u>=0&&_<=0)return l=u/(u-_),n.copy(i).addScaledVector(Vr,l);const g=f*_-x*p;if(g<=0&&p-f>=0&&x-_>=0)return Up.subVectors(s,r),l=(p-f)/(p-f+(x-_)),n.copy(r).addScaledVector(Up,l);const d=1/(g+M+h);return o=M*d,l=h*d,n.copy(i).addScaledVector(Hr,o).addScaledVector(Vr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Yc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=et.workingColorSpace){return this.r=e,this.g=n,this.b=i,et.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=et.workingColorSpace){if(e=X_(e,1),n=en(n,0,1),i=en(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Yc(o,s,e+1/3),this.g=Yc(o,s,e),this.b=Yc(o,s,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,n=Wn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Wn){const i=Z0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=Lc(e.r),this.g=Lc(e.g),this.b=Lc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wn){return et.fromWorkingColorSpace(jt.copy(this),e),Math.round(en(jt.r*255,0,255))*65536+Math.round(en(jt.g*255,0,255))*256+Math.round(en(jt.b*255,0,255))}getHexString(e=Wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=et.workingColorSpace){et.fromWorkingColorSpace(jt.copy(this),n);const i=jt.r,r=jt.g,s=jt.b,o=Math.max(i,r,s),l=Math.min(i,r,s);let c,u;const f=(l+o)/2;if(l===o)c=0,u=0;else{const p=o-l;switch(u=f<=.5?p/(o+l):p/(2-o-l),o){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=u,e.l=f,e}getRGB(e,n=et.workingColorSpace){return et.fromWorkingColorSpace(jt.copy(this),n),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Wn){et.fromWorkingColorSpace(jt.copy(this),e);const n=jt.r,i=jt.g,r=jt.b;return e!==Wn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+n,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ci),e.getHSL(ya);const i=Pc(Ci.h,ya.h,n),r=Pc(Ci.s,ya.s,n),s=Pc(Ci.l,ya.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new qe;qe.NAMES=Z0;let d1=0;class Ho extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Bo(),this.name="",this.type="Material",this.blending=ps,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=td,this.blendDst=nd,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==td&&(i.blendSrc=this.blendSrc),this.blendDst!==nd&&(i.blendDst=this.blendDst),this.blendEquation!==fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const l in s){const c=s[l];delete c.metadata,o.push(c)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ho extends Ho{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=F0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new O,_a=new $e;class Kn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Ep,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)_a.fromBufferAttribute(this,n),_a.applyMatrix3(e),this.setXY(n,_a.x,_a.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Et.fromBufferAttribute(this,n),Et.applyMatrix3(e),this.setXYZ(n,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Et.fromBufferAttribute(this,n),Et.applyMatrix4(e),this.setXYZ(n,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Et.fromBufferAttribute(this,n),Et.applyNormalMatrix(e),this.setXYZ(n,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Et.fromBufferAttribute(this,n),Et.transformDirection(e),this.setXYZ(n,Et.x,Et.y,Et.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Gs(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Gs(n,this.array)),n}setX(e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Gs(n,this.array)),n}setY(e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Gs(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Gs(n,this.array)),n}setW(e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Qt(n,this.array),i=Qt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ep&&(e.usage=this.usage),e}}class Q0 extends Kn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class J0 extends Kn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Zn extends Kn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let f1=0;const _n=new gt,$c=new Lt,Gr=new O,fn=new jo,$s=new jo,Rt=new O;class er extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=Bo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(q0(e)?J0:Q0)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,n,i){return _n.makeTranslation(e,n,i),this.applyMatrix4(_n),this}scale(e,n,i){return _n.makeScale(e,n,i),this.applyMatrix4(_n),this}lookAt(e){return $c.lookAt(e),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Zn(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qf);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const l=n[s];$s.setFromBufferAttribute(l),this.morphTargetsRelative?(Rt.addVectors(fn.min,$s.min),fn.expandByPoint(Rt),Rt.addVectors(fn.max,$s.max),fn.expandByPoint(Rt)):(fn.expandByPoint($s.min),fn.expandByPoint($s.max))}fn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Rt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Rt));if(n)for(let s=0,o=n.length;s<o;s++){const l=n[s],c=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)Rt.fromBufferAttribute(l,u),c&&(Gr.fromBufferAttribute(e,u),Rt.add(Gr)),r=Math.max(r,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),l=[],c=[];for(let b=0;b<i.count;b++)l[b]=new O,c[b]=new O;const u=new O,f=new O,p=new O,h=new $e,x=new $e,_=new $e,M=new O,g=new O;function d(b,B,v){u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,B),p.fromBufferAttribute(i,v),h.fromBufferAttribute(s,b),x.fromBufferAttribute(s,B),_.fromBufferAttribute(s,v),f.sub(u),p.sub(u),x.sub(h),_.sub(h);const E=1/(x.x*_.y-_.x*x.y);isFinite(E)&&(M.copy(f).multiplyScalar(_.y).addScaledVector(p,-x.y).multiplyScalar(E),g.copy(p).multiplyScalar(x.x).addScaledVector(f,-_.x).multiplyScalar(E),l[b].add(M),l[B].add(M),l[v].add(M),c[b].add(g),c[B].add(g),c[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,B=y.length;b<B;++b){const v=y[b],E=v.start,k=v.count;for(let F=E,W=E+k;F<W;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const m=new O,S=new O,P=new O,A=new O;function C(b){P.fromBufferAttribute(r,b),A.copy(P);const B=l[b];m.copy(B),m.sub(P.multiplyScalar(P.dot(B))).normalize(),S.crossVectors(A,B);const E=S.dot(c[b])<0?-1:1;o.setXYZW(b,m.x,m.y,m.z,E)}for(let b=0,B=y.length;b<B;++b){const v=y[b],E=v.start,k=v.count;for(let F=E,W=E+k;F<W;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,x=i.count;h<x;h++)i.setXYZ(h,0,0,0);const r=new O,s=new O,o=new O,l=new O,c=new O,u=new O,f=new O,p=new O;if(e)for(let h=0,x=e.count;h<x;h+=3){const _=e.getX(h+0),M=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,M),o.fromBufferAttribute(n,g),f.subVectors(o,s),p.subVectors(r,s),f.cross(p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,g),l.add(f),c.add(f),u.add(f),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let h=0,x=n.count;h<x;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),o.fromBufferAttribute(n,h+2),f.subVectors(o,s),p.subVectors(r,s),f.cross(p),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Rt.fromBufferAttribute(e,n),Rt.normalize(),e.setXYZ(n,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(l,c){const u=l.array,f=l.itemSize,p=l.normalized,h=new u.constructor(c.length*f);let x=0,_=0;for(let M=0,g=c.length;M<g;M++){l.isInterleavedBufferAttribute?x=c[M]*l.data.stride+l.offset:x=c[M]*f;for(let d=0;d<f;d++)h[_++]=u[x++]}return new Kn(h,f,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new er,i=this.index.array,r=this.attributes;for(const l in r){const c=r[l],u=e(c,i);n.setAttribute(l,u)}const s=this.morphAttributes;for(const l in s){const c=[],u=s[l];for(let f=0,p=u.length;f<p;f++){const h=u[f],x=e(h,i);c.push(x)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const u=o[l];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],f=[];for(let p=0,h=u.length;p<h;p++){const x=u[p];f.push(x.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const s=e.morphAttributes;for(const u in s){const f=[],p=s[u];for(let h=0,x=p.length;h<x;h++)f.push(p[h].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const p=o[u];this.addGroup(p.start,p.count,p.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kp=new gt,rr=new r1,Sa=new qf,zp=new O,Ma=new O,Ea=new O,wa=new O,Kc=new O,Ta=new O,Bp=new O,Ca=new O;class dt extends Lt{constructor(e=new er,n=new ho){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){Ta.set(0,0,0);for(let c=0,u=s.length;c<u;c++){const f=l[c],p=s[c];f!==0&&(Kc.fromBufferAttribute(p,e),o?Ta.addScaledVector(Kc,f):Ta.addScaledVector(Kc.sub(n),f))}n.add(Ta)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(s),rr.copy(e.ray).recast(e.near),!(Sa.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Sa,zp)===null||rr.origin.distanceToSquared(zp)>(e.far-e.near)**2))&&(kp.copy(s).invert(),rr.copy(e.ray).applyMatrix4(kp),!(i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,rr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,h=s.groups,x=s.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,M=h.length;_<M;_++){const g=h[_],d=o[g.materialIndex],y=Math.max(g.start,x.start),m=Math.min(l.count,Math.min(g.start+g.count,x.start+x.count));for(let S=y,P=m;S<P;S+=3){const A=l.getX(S),C=l.getX(S+1),b=l.getX(S+2);r=Aa(this,d,e,i,u,f,p,A,C,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const _=Math.max(0,x.start),M=Math.min(l.count,x.start+x.count);for(let g=_,d=M;g<d;g+=3){const y=l.getX(g),m=l.getX(g+1),S=l.getX(g+2);r=Aa(this,o,e,i,u,f,p,y,m,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,M=h.length;_<M;_++){const g=h[_],d=o[g.materialIndex],y=Math.max(g.start,x.start),m=Math.min(c.count,Math.min(g.start+g.count,x.start+x.count));for(let S=y,P=m;S<P;S+=3){const A=S,C=S+1,b=S+2;r=Aa(this,d,e,i,u,f,p,A,C,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const _=Math.max(0,x.start),M=Math.min(c.count,x.start+x.count);for(let g=_,d=M;g<d;g+=3){const y=g,m=g+1,S=g+2;r=Aa(this,o,e,i,u,f,p,y,m,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function h1(t,e,n,i,r,s,o,l){let c;if(e.side===an?c=i.intersectTriangle(o,s,r,!0,l):c=i.intersectTriangle(r,s,o,e.side===qi,l),c===null)return null;Ca.copy(l),Ca.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Ca);return u<n.near||u>n.far?null:{distance:u,point:Ca.clone(),object:t}}function Aa(t,e,n,i,r,s,o,l,c,u){t.getVertexPosition(l,Ma),t.getVertexPosition(c,Ea),t.getVertexPosition(u,wa);const f=h1(t,e,n,i,Ma,Ea,wa,Bp);if(f){const p=new O;zn.getBarycoord(Bp,Ma,Ea,wa,p),r&&(f.uv=zn.getInterpolatedAttribute(r,l,c,u,p,new $e)),s&&(f.uv1=zn.getInterpolatedAttribute(s,l,c,u,p,new $e)),o&&(f.normal=zn.getInterpolatedAttribute(o,l,c,u,p,new O),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a:l,b:c,c:u,normal:new O,materialIndex:0};zn.getNormal(Ma,Ea,wa,h.normal),f.face=h,f.barycoord=p}return f}class Ht extends er{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],u=[],f=[],p=[];let h=0,x=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Zn(u,3)),this.setAttribute("normal",new Zn(f,3)),this.setAttribute("uv",new Zn(p,2));function _(M,g,d,y,m,S,P,A,C,b,B){const v=S/C,E=P/b,k=S/2,F=P/2,W=A/2,K=C+1,H=b+1;let z=0,D=0;const Y=new O;for(let ee=0;ee<H;ee++){const oe=ee*E-F;for(let Ee=0;Ee<K;Ee++){const Oe=Ee*v-k;Y[M]=Oe*y,Y[g]=oe*m,Y[d]=W,u.push(Y.x,Y.y,Y.z),Y[M]=0,Y[g]=0,Y[d]=A>0?1:-1,f.push(Y.x,Y.y,Y.z),p.push(Ee/C),p.push(1-ee/b),z+=1}}for(let ee=0;ee<b;ee++)for(let oe=0;oe<C;oe++){const Ee=h+oe+K*ee,Oe=h+oe+K*(ee+1),$=h+(oe+1)+K*(ee+1),ie=h+(oe+1)+K*ee;c.push(Ee,Oe,ie),c.push(Oe,$,ie),D+=6}l.addGroup(x,D,B),x+=D,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Rs(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Xt(t){const e={};for(let n=0;n<t.length;n++){const i=Rs(t[n]);for(const r in i)e[r]=i[r]}return e}function p1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function ex(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const m1={clone:Rs,merge:Xt};var g1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends Ho{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g1,this.fragmentShader=x1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=p1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class tx extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=fi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new O,Op=new $e,jp=new $e;class tn extends tx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Cl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(Rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,n){return this.getViewBounds(e,Op,jp),n.subVectors(jp,Op)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Rc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,n-=o.offsetY*i/u,r*=o.width/c,i*=o.height/u}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Wr=-90,Xr=1;class v1 extends Lt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new tn(Wr,Xr,e,n);r.layers=this.layers,this.add(r);const s=new tn(Wr,Xr,e,n);s.layers=this.layers,this.add(s);const o=new tn(Wr,Xr,e,n);o.layers=this.layers,this.add(o);const l=new tn(Wr,Xr,e,n);l.layers=this.layers,this.add(l);const c=new tn(Wr,Xr,e,n);c.layers=this.layers,this.add(c);const u=new tn(Wr,Xr,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,l,c]=n;for(const u of n)this.remove(u);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Tl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,l,c,u,f]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,l),e.setRenderTarget(i,3,r),e.render(n,c),e.setRenderTarget(i,4,r),e.render(n,u),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,r),e.render(n,f),e.setRenderTarget(p,h,x),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class nx extends ln{constructor(e,n,i,r,s,o,l,c,u,f){e=e!==void 0?e:[],n=n!==void 0?n:Ts,super(e,n,i,r,s,o,l,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class y1 extends br{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new nx(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:kn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ht(5,5,5),s=new Yi({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Vi});s.uniforms.tEquirect.value=n;const o=new dt(r,s),l=n.minFilter;return n.minFilter===vr&&(n.minFilter=kn),new v1(1,10,this).update(e,o),n.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Zc=new O,_1=new O,S1=new Be;class ur{constructor(e=new O(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Zc.subVectors(i,n).cross(_1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Zc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||S1.getNormalMatrix(e),r=this.coplanarPoint(Zc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const sr=new qf,ba=new O;class Yf{constructor(e=new ur,n=new ur,i=new ur,r=new ur,s=new ur,o=new ur){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=fi){const i=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],p=r[6],h=r[7],x=r[8],_=r[9],M=r[10],g=r[11],d=r[12],y=r[13],m=r[14],S=r[15];if(i[0].setComponents(c-s,h-u,g-x,S-d).normalize(),i[1].setComponents(c+s,h+u,g+x,S+d).normalize(),i[2].setComponents(c+o,h+f,g+_,S+y).normalize(),i[3].setComponents(c-o,h-f,g-_,S-y).normalize(),i[4].setComponents(c-l,h-p,g-M,S-m).normalize(),n===fi)i[5].setComponents(c+l,h+p,g+M,S+m).normalize();else if(n===Tl)i[5].setComponents(l,p,M,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(ba.x=r.normal.x>0?e.max.x:e.min.x,ba.y=r.normal.y>0?e.max.y:e.min.y,ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ix(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function M1(t){const e=new WeakMap;function n(l,c){const u=l.array,f=l.usage,p=u.byteLength,h=t.createBuffer();t.bindBuffer(c,h),t.bufferData(c,u,f),l.onUploadCallback();let x;if(u instanceof Float32Array)x=t.FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?x=t.HALF_FLOAT:x=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=t.SHORT;else if(u instanceof Uint32Array)x=t.UNSIGNED_INT;else if(u instanceof Int32Array)x=t.INT;else if(u instanceof Int8Array)x=t.BYTE;else if(u instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,u){const f=c.array,p=c.updateRanges;if(t.bindBuffer(u,l),p.length===0)t.bufferSubData(u,0,f);else{p.sort((x,_)=>x.start-_.start);let h=0;for(let x=1;x<p.length;x++){const _=p[h],M=p[x];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++h,p[h]=M)}p.length=h+1;for(let x=0,_=p.length;x<_;x++){const M=p[x];t.bufferSubData(u,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:s,update:o}}class Vo extends er{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,l=Math.floor(i),c=Math.floor(r),u=l+1,f=c+1,p=e/l,h=n/c,x=[],_=[],M=[],g=[];for(let d=0;d<f;d++){const y=d*h-o;for(let m=0;m<u;m++){const S=m*p-s;_.push(S,-y,0),M.push(0,0,1),g.push(m/l),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<l;y++){const m=y+u*d,S=y+u*(d+1),P=y+1+u*(d+1),A=y+1+u*d;x.push(m,S,A),x.push(S,P,A)}this.setIndex(x),this.setAttribute("position",new Zn(_,3)),this.setAttribute("normal",new Zn(M,3)),this.setAttribute("uv",new Zn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.width,e.height,e.widthSegments,e.heightSegments)}}var E1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w1=`#ifdef USE_ALPHAHASH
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
#endif`,T1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R1=`#ifdef USE_AOMAP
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
#endif`,P1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,L1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U1=`#ifdef USE_IRIDESCENCE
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
#endif`,k1=`#ifdef USE_BUMPMAP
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
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,X1=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,q1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Y1=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J1="gl_FragColor = linearToOutputTexel( gl_FragColor );",eS=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,nS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iS=`#ifdef USE_ENVMAP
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
#endif`,rS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,oS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,aS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uS=`#ifdef USE_GRADIENTMAP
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
}`,dS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pS=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,mS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_S=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,SS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,MS=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ES=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,TS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,CS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,PS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,DS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LS=`#if defined( USE_POINTS_UV )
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
#endif`,FS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,NS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,US=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zS=`#ifdef USE_MORPHTARGETS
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
#endif`,BS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,HS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,WS=`#ifdef USE_NORMALMAP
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
#endif`,XS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$S=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,QS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,JS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,oM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,aM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,lM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cM=`#ifdef USE_SKINNING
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
#endif`,uM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dM=`#ifdef USE_SKINNING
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
#endif`,fM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gM=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xM=`#ifdef USE_TRANSMISSION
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const MM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,EM=`uniform sampler2D t2D;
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`#include <common>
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
}`,RM=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,PM=`#define DISTANCE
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
}`,DM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`uniform float scale;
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
}`,NM=`uniform vec3 diffuse;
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
}`,UM=`#include <common>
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
}`,kM=`uniform vec3 diffuse;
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
}`,zM=`#define LAMBERT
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
}`,BM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,OM=`#define MATCAP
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
}`,jM=`#define MATCAP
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
}`,HM=`#define NORMAL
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
}`,VM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,GM=`#define PHONG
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
}`,WM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,XM=`#define STANDARD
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
}`,qM=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,YM=`#define TOON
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
}`,$M=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,KM=`uniform float size;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,QM=`#include <common>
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
}`,JM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,eE=`uniform float rotation;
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
}`,tE=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:E1,alphahash_pars_fragment:w1,alphamap_fragment:T1,alphamap_pars_fragment:C1,alphatest_fragment:A1,alphatest_pars_fragment:b1,aomap_fragment:R1,aomap_pars_fragment:P1,batching_pars_vertex:D1,batching_vertex:L1,begin_vertex:F1,beginnormal_vertex:I1,bsdfs:N1,iridescence_fragment:U1,bumpmap_pars_fragment:k1,clipping_planes_fragment:z1,clipping_planes_pars_fragment:B1,clipping_planes_pars_vertex:O1,clipping_planes_vertex:j1,color_fragment:H1,color_pars_fragment:V1,color_pars_vertex:G1,color_vertex:W1,common:X1,cube_uv_reflection_fragment:q1,defaultnormal_vertex:Y1,displacementmap_pars_vertex:$1,displacementmap_vertex:K1,emissivemap_fragment:Z1,emissivemap_pars_fragment:Q1,colorspace_fragment:J1,colorspace_pars_fragment:eS,envmap_fragment:tS,envmap_common_pars_fragment:nS,envmap_pars_fragment:iS,envmap_pars_vertex:rS,envmap_physical_pars_fragment:mS,envmap_vertex:sS,fog_vertex:oS,fog_pars_vertex:aS,fog_fragment:lS,fog_pars_fragment:cS,gradientmap_pars_fragment:uS,lightmap_pars_fragment:dS,lights_lambert_fragment:fS,lights_lambert_pars_fragment:hS,lights_pars_begin:pS,lights_toon_fragment:gS,lights_toon_pars_fragment:xS,lights_phong_fragment:vS,lights_phong_pars_fragment:yS,lights_physical_fragment:_S,lights_physical_pars_fragment:SS,lights_fragment_begin:MS,lights_fragment_maps:ES,lights_fragment_end:wS,logdepthbuf_fragment:TS,logdepthbuf_pars_fragment:CS,logdepthbuf_pars_vertex:AS,logdepthbuf_vertex:bS,map_fragment:RS,map_pars_fragment:PS,map_particle_fragment:DS,map_particle_pars_fragment:LS,metalnessmap_fragment:FS,metalnessmap_pars_fragment:IS,morphinstance_vertex:NS,morphcolor_vertex:US,morphnormal_vertex:kS,morphtarget_pars_vertex:zS,morphtarget_vertex:BS,normal_fragment_begin:OS,normal_fragment_maps:jS,normal_pars_fragment:HS,normal_pars_vertex:VS,normal_vertex:GS,normalmap_pars_fragment:WS,clearcoat_normal_fragment_begin:XS,clearcoat_normal_fragment_maps:qS,clearcoat_pars_fragment:YS,iridescence_pars_fragment:$S,opaque_fragment:KS,packing:ZS,premultiplied_alpha_fragment:QS,project_vertex:JS,dithering_fragment:eM,dithering_pars_fragment:tM,roughnessmap_fragment:nM,roughnessmap_pars_fragment:iM,shadowmap_pars_fragment:rM,shadowmap_pars_vertex:sM,shadowmap_vertex:oM,shadowmask_pars_fragment:aM,skinbase_vertex:lM,skinning_pars_vertex:cM,skinning_vertex:uM,skinnormal_vertex:dM,specularmap_fragment:fM,specularmap_pars_fragment:hM,tonemapping_fragment:pM,tonemapping_pars_fragment:mM,transmission_fragment:gM,transmission_pars_fragment:xM,uv_pars_fragment:vM,uv_pars_vertex:yM,uv_vertex:_M,worldpos_vertex:SM,background_vert:MM,background_frag:EM,backgroundCube_vert:wM,backgroundCube_frag:TM,cube_vert:CM,cube_frag:AM,depth_vert:bM,depth_frag:RM,distanceRGBA_vert:PM,distanceRGBA_frag:DM,equirect_vert:LM,equirect_frag:FM,linedashed_vert:IM,linedashed_frag:NM,meshbasic_vert:UM,meshbasic_frag:kM,meshlambert_vert:zM,meshlambert_frag:BM,meshmatcap_vert:OM,meshmatcap_frag:jM,meshnormal_vert:HM,meshnormal_frag:VM,meshphong_vert:GM,meshphong_frag:WM,meshphysical_vert:XM,meshphysical_frag:qM,meshtoon_vert:YM,meshtoon_frag:$M,points_vert:KM,points_frag:ZM,shadow_vert:QM,shadow_frag:JM,sprite_vert:eE,sprite_frag:tE},ce={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Xn={basic:{uniforms:Xt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Xt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new qe(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Xt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Xt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Xt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new qe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Xt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Xt([ce.points,ce.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Xt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Xt([ce.common,ce.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Xt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Xt([ce.sprite,ce.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Xt([ce.common,ce.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Xt([ce.lights,ce.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Xn.physical={uniforms:Xt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const Ra={r:0,b:0,g:0},or=new Qn,nE=new gt;function iE(t,e,n,i,r,s,o){const l=new qe(0);let c=s===!0?0:1,u,f,p=null,h=0,x=null;function _(y){let m=y.isScene===!0?y.background:null;return m&&m.isTexture&&(m=(y.backgroundBlurriness>0?n:e).get(m)),m}function M(y){let m=!1;const S=_(y);S===null?d(l,c):S&&S.isColor&&(d(S,1),m=!0);const P=t.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(y,m){const S=_(m);S&&(S.isCubeTexture||S.mapping===Wl)?(f===void 0&&(f=new dt(new Ht(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Rs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),or.copy(m.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(nE.makeRotationFromEuler(or)),f.material.toneMapped=et.getTransfer(S.colorSpace)!==ut,(p!==S||h!==S.version||x!==t.toneMapping)&&(f.material.needsUpdate=!0,p=S,h=S.version,x=t.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new dt(new Vo(2,2),new Yi({name:"BackgroundMaterial",uniforms:Rs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=et.getTransfer(S.colorSpace)!==ut,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||h!==S.version||x!==t.toneMapping)&&(u.material.needsUpdate=!0,p=S,h=S.version,x=t.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function d(y,m){y.getRGB(Ra,ex(t)),i.buffers.color.setClear(Ra.r,Ra.g,Ra.b,m,o)}return{getClearColor:function(){return l},setClearColor:function(y,m=1){l.set(y),c=m,d(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(l,c)},render:M,addToRenderList:g}}function rE(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function l(v,E,k,F,W){let K=!1;const H=p(F,k,E);s!==H&&(s=H,u(s.object)),K=x(v,F,k,W),K&&_(v,F,k,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,S(v,E,k,F),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return t.createVertexArray()}function u(v){return t.bindVertexArray(v)}function f(v){return t.deleteVertexArray(v)}function p(v,E,k){const F=k.wireframe===!0;let W=i[v.id];W===void 0&&(W={},i[v.id]=W);let K=W[E.id];K===void 0&&(K={},W[E.id]=K);let H=K[F];return H===void 0&&(H=h(c()),K[F]=H),H}function h(v){const E=[],k=[],F=[];for(let W=0;W<n;W++)E[W]=0,k[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:k,attributeDivisors:F,object:v,attributes:{},index:null}}function x(v,E,k,F){const W=s.attributes,K=E.attributes;let H=0;const z=k.getAttributes();for(const D in z)if(z[D].location>=0){const ee=W[D];let oe=K[D];if(oe===void 0&&(D==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),D==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor)),ee===void 0||ee.attribute!==oe||oe&&ee.data!==oe.data)return!0;H++}return s.attributesNum!==H||s.index!==F}function _(v,E,k,F){const W={},K=E.attributes;let H=0;const z=k.getAttributes();for(const D in z)if(z[D].location>=0){let ee=K[D];ee===void 0&&(D==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),D==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor));const oe={};oe.attribute=ee,ee&&ee.data&&(oe.data=ee.data),W[D]=oe,H++}s.attributes=W,s.attributesNum=H,s.index=F}function M(){const v=s.newAttributes;for(let E=0,k=v.length;E<k;E++)v[E]=0}function g(v){d(v,0)}function d(v,E){const k=s.newAttributes,F=s.enabledAttributes,W=s.attributeDivisors;k[v]=1,F[v]===0&&(t.enableVertexAttribArray(v),F[v]=1),W[v]!==E&&(t.vertexAttribDivisor(v,E),W[v]=E)}function y(){const v=s.newAttributes,E=s.enabledAttributes;for(let k=0,F=E.length;k<F;k++)E[k]!==v[k]&&(t.disableVertexAttribArray(k),E[k]=0)}function m(v,E,k,F,W,K,H){H===!0?t.vertexAttribIPointer(v,E,k,W,K):t.vertexAttribPointer(v,E,k,F,W,K)}function S(v,E,k,F){M();const W=F.attributes,K=k.getAttributes(),H=E.defaultAttributeValues;for(const z in K){const D=K[z];if(D.location>=0){let Y=W[z];if(Y===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),Y!==void 0){const ee=Y.normalized,oe=Y.itemSize,Ee=e.get(Y);if(Ee===void 0)continue;const Oe=Ee.buffer,$=Ee.type,ie=Ee.bytesPerElement,le=$===t.INT||$===t.UNSIGNED_INT||Y.gpuType===Of;if(Y.isInterleavedBufferAttribute){const de=Y.data,Ie=de.stride,Re=Y.offset;if(de.isInstancedInterleavedBuffer){for(let Q=0;Q<D.locationSize;Q++)d(D.location+Q,de.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Q=0;Q<D.locationSize;Q++)g(D.location+Q);t.bindBuffer(t.ARRAY_BUFFER,Oe);for(let Q=0;Q<D.locationSize;Q++)m(D.location+Q,oe/D.locationSize,$,ee,Ie*ie,(Re+oe/D.locationSize*Q)*ie,le)}else{if(Y.isInstancedBufferAttribute){for(let de=0;de<D.locationSize;de++)d(D.location+de,Y.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let de=0;de<D.locationSize;de++)g(D.location+de);t.bindBuffer(t.ARRAY_BUFFER,Oe);for(let de=0;de<D.locationSize;de++)m(D.location+de,oe/D.locationSize,$,ee,oe*ie,oe/D.locationSize*de*ie,le)}}else if(H!==void 0){const ee=H[z];if(ee!==void 0)switch(ee.length){case 2:t.vertexAttrib2fv(D.location,ee);break;case 3:t.vertexAttrib3fv(D.location,ee);break;case 4:t.vertexAttrib4fv(D.location,ee);break;default:t.vertexAttrib1fv(D.location,ee)}}}}y()}function P(){b();for(const v in i){const E=i[v];for(const k in E){const F=E[k];for(const W in F)f(F[W].object),delete F[W];delete E[k]}delete i[v]}}function A(v){if(i[v.id]===void 0)return;const E=i[v.id];for(const k in E){const F=E[k];for(const W in F)f(F[W].object),delete F[W];delete E[k]}delete i[v.id]}function C(v){for(const E in i){const k=i[E];if(k[v.id]===void 0)continue;const F=k[v.id];for(const W in F)f(F[W].object),delete F[W];delete k[v.id]}}function b(){B(),o=!0,s!==r&&(s=r,u(s.object))}function B(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:b,resetDefaultState:B,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function sE(t,e,n){let i;function r(u){i=u}function s(u,f){t.drawArrays(i,u,f),n.update(f,i,1)}function o(u,f,p){p!==0&&(t.drawArraysInstanced(i,u,f,p),n.update(f,i,p))}function l(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,p);let x=0;for(let _=0;_<p;_++)x+=f[_];n.update(x,i,1)}function c(u,f,p,h){if(p===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let _=0;_<u.length;_++)o(u[_],f[_],h[_]);else{x.multiDrawArraysInstancedWEBGL(i,u,0,f,0,h,0,p);let _=0;for(let M=0;M<p;M++)_+=f[M];for(let M=0;M<h.length;M++)n.update(_,i,h[M])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function oE(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Bn&&i.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(C){const b=C===zo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==vi&&i.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==di&&!b)}function c(C){if(C==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=c(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const p=n.logarithmicDepthBuffer===!0,h=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(h===!0){const C=e.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}const x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),m=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,A=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:p,reverseDepthBuffer:h,maxTextures:x,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:y,maxVaryings:m,maxFragmentUniforms:S,vertexTextures:P,maxSamples:A}}function aE(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new ur,l=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const x=p.length!==0||h||i!==0||r;return r=h,i=p.length,x},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){n=f(p,h,0)},this.setState=function(p,h,x){const _=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,d=t.get(p);if(!r||_===null||_.length===0||s&&!g)s?f(null):u();else{const y=s?0:i,m=y*4;let S=d.clippingState||null;c.value=S,S=f(_,h,m,x);for(let P=0;P!==m;++P)S[P]=n[P];d.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function u(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,h,x,_){const M=p!==null?p.length:0;let g=null;if(M!==0){if(g=c.value,_!==!0||g===null){const d=x+M*4,y=h.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<d)&&(g=new Float32Array(d));for(let m=0,S=x;m!==M;++m,S+=4)o.copy(p[m]).applyMatrix4(y,l),o.normal.toArray(g,S),g[S+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function lE(t){let e=new WeakMap;function n(o,l){return l===ud?o.mapping=Ts:l===dd&&(o.mapping=Cs),o}function i(o){if(o&&o.isTexture){const l=o.mapping;if(l===ud||l===dd)if(e.has(o)){const c=e.get(o).texture;return n(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const u=new y1(c.height);return u.fromEquirectangularTexture(t,o),e.set(o,u),o.addEventListener("dispose",r),n(u.texture,o.mapping)}else return null}}return o}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class rx extends tx{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,l=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const os=4,Hp=[.125,.215,.35,.446,.526,.582],hr=20,Qc=new rx,Vp=new qe;let Jc=null,eu=0,tu=0,nu=!1;const dr=(1+Math.sqrt(5))/2,qr=1/dr,Gp=[new O(-dr,qr,0),new O(dr,qr,0),new O(-qr,0,dr),new O(qr,0,dr),new O(0,dr,-qr),new O(0,dr,qr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class Wp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Jc=this._renderer.getRenderTarget(),eu=this._renderer.getActiveCubeFace(),tu=this._renderer.getActiveMipmapLevel(),nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jc,eu,tu),this._renderer.xr.enabled=nu,e.scissorTest=!1,Pa(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ts||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jc=this._renderer.getRenderTarget(),eu=this._renderer.getActiveCubeFace(),tu=this._renderer.getActiveMipmapLevel(),nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:zo,format:Bn,colorSpace:Ji,depthBuffer:!1},r=Xp(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xp(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cE(s)),this._blurMaterial=uE(s,e,n)}return r}_compileMaterial(e){const n=new dt(this._lodPlanes[0],e);this._renderer.compile(n,Qc)}_sceneToCubeUV(e,n,i,r){const l=new tn(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,h=f.toneMapping;f.getClearColor(Vp),f.toneMapping=Gi,f.autoClear=!1;const x=new ho({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),_=new dt(new Ht,x);let M=!1;const g=e.background;g?g.isColor&&(x.color.copy(g),e.background=null,M=!0):(x.color.copy(Vp),M=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(l.up.set(0,c[d],0),l.lookAt(u[d],0,0)):y===1?(l.up.set(0,0,c[d]),l.lookAt(0,u[d],0)):(l.up.set(0,c[d],0),l.lookAt(0,0,u[d]));const m=this._cubeSize;Pa(r,y*m,d>2?m:0,m,m),f.setRenderTarget(r),M&&f.render(_,l),f.render(e,l)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=h,f.autoClear=p,e.background=g}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Ts||e.mapping===Cs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qp());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new dt(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;const c=this._cubeSize;Pa(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,Qc)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=Gp[(r-s-1)%Gp.length];this._blur(e,s-1,s,o,l)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,l){const c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,p=new dt(this._lodPlanes[r],u),h=u.uniforms,x=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*x):2*Math.PI/(2*hr-1),M=s/_,g=isFinite(s)?1+Math.floor(f*M):hr;g>hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hr}`);const d=[];let y=0;for(let C=0;C<hr;++C){const b=C/M,B=Math.exp(-b*b/2);d.push(B),C===0?y+=B:C<g&&(y+=2*B)}for(let C=0;C<d.length;C++)d[C]=d[C]/y;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=d,h.latitudinal.value=o==="latitudinal",l&&(h.poleAxis.value=l);const{_lodMax:m}=this;h.dTheta.value=_,h.mipInt.value=m-i;const S=this._sizeLods[r],P=3*S*(r>m-os?r-m+os:0),A=4*(this._cubeSize-S);Pa(n,P,A,3*S,2*S),c.setRenderTarget(n),c.render(p,Qc)}}function cE(t){const e=[],n=[],i=[];let r=t;const s=t-os+1+Hp.length;for(let o=0;o<s;o++){const l=Math.pow(2,r);n.push(l);let c=1/l;o>t-os?c=Hp[o-t+os-1]:o===0&&(c=0),i.push(c);const u=1/(l-2),f=-u,p=1+u,h=[f,f,p,f,p,p,f,f,p,p,f,p],x=6,_=6,M=3,g=2,d=1,y=new Float32Array(M*_*x),m=new Float32Array(g*_*x),S=new Float32Array(d*_*x);for(let A=0;A<x;A++){const C=A%3*2/3-1,b=A>2?0:-1,B=[C,b,0,C+2/3,b,0,C+2/3,b+1,0,C,b,0,C+2/3,b+1,0,C,b+1,0];y.set(B,M*_*A),m.set(h,g*_*A);const v=[A,A,A,A,A,A];S.set(v,d*_*A)}const P=new er;P.setAttribute("position",new Kn(y,M)),P.setAttribute("uv",new Kn(m,g)),P.setAttribute("faceIndex",new Kn(S,d)),e.push(P),r>os&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Xp(t,e,n){const i=new br(t,e,n);return i.texture.mapping=Wl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pa(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function uE(t,e,n){const i=new Float32Array(hr),r=new O(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:$f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function qp(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Yp(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function $f(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dE(t){let e=new WeakMap,n=null;function i(l){if(l&&l.isTexture){const c=l.mapping,u=c===ud||c===dd,f=c===Ts||c===Cs;if(u||f){let p=e.get(l);const h=p!==void 0?p.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==h)return n===null&&(n=new Wp(t)),p=u?n.fromEquirectangular(l,p):n.fromCubemap(l,p),p.texture.pmremVersion=l.pmremVersion,e.set(l,p),p.texture;if(p!==void 0)return p.texture;{const x=l.image;return u&&x&&x.height>0||f&&x&&r(x)?(n===null&&(n=new Wp(t)),p=u?n.fromEquirectangular(l):n.fromCubemap(l),p.texture.pmremVersion=l.pmremVersion,e.set(l,p),l.addEventListener("dispose",s),p.texture):null}}}return l}function r(l){let c=0;const u=6;for(let f=0;f<u;f++)l[f]!==void 0&&c++;return c===u}function s(l){const c=l.target;c.removeEventListener("dispose",s);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function fE(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&$a("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function hE(t,e,n,i){const r={},s=new WeakMap;function o(p){const h=p.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);for(const _ in h.morphAttributes){const M=h.morphAttributes[_];for(let g=0,d=M.length;g<d;g++)e.remove(M[g])}h.removeEventListener("dispose",o),delete r[h.id];const x=s.get(h);x&&(e.remove(x),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function l(p,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,n.memory.geometries++),h}function c(p){const h=p.attributes;for(const _ in h)e.update(h[_],t.ARRAY_BUFFER);const x=p.morphAttributes;for(const _ in x){const M=x[_];for(let g=0,d=M.length;g<d;g++)e.update(M[g],t.ARRAY_BUFFER)}}function u(p){const h=[],x=p.index,_=p.attributes.position;let M=0;if(x!==null){const y=x.array;M=x.version;for(let m=0,S=y.length;m<S;m+=3){const P=y[m+0],A=y[m+1],C=y[m+2];h.push(P,A,A,C,C,P)}}else if(_!==void 0){const y=_.array;M=_.version;for(let m=0,S=y.length/3-1;m<S;m+=3){const P=m+0,A=m+1,C=m+2;h.push(P,A,A,C,C,P)}}else return;const g=new(q0(h)?J0:Q0)(h,1);g.version=M;const d=s.get(p);d&&e.remove(d),s.set(p,g)}function f(p){const h=s.get(p);if(h){const x=p.index;x!==null&&h.version<x.version&&u(p)}else u(p);return s.get(p)}return{get:l,update:c,getWireframeAttribute:f}}function pE(t,e,n){let i;function r(h){i=h}let s,o;function l(h){s=h.type,o=h.bytesPerElement}function c(h,x){t.drawElements(i,x,s,h*o),n.update(x,i,1)}function u(h,x,_){_!==0&&(t.drawElementsInstanced(i,x,s,h*o,_),n.update(x,i,_))}function f(h,x,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,s,h,0,_);let g=0;for(let d=0;d<_;d++)g+=x[d];n.update(g,i,1)}function p(h,x,_,M){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<h.length;d++)u(h[d]/o,x[d],M[d]);else{g.multiDrawElementsInstancedWEBGL(i,x,0,s,h,0,M,0,_);let d=0;for(let y=0;y<_;y++)d+=x[y];for(let y=0;y<M.length;y++)n.update(d,i,M[y])}}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function mE(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=l*(s/3);break;case t.LINES:n.lines+=l*(s/2);break;case t.LINE_STRIP:n.lines+=l*(s-1);break;case t.LINE_LOOP:n.lines+=l*s;break;case t.POINTS:n.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function gE(t,e,n){const i=new WeakMap,r=new ot;function s(o,l,c){const u=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=f!==void 0?f.length:0;let h=i.get(l);if(h===void 0||h.count!==p){let v=function(){b.dispose(),i.delete(l),l.removeEventListener("dispose",v)};var x=v;h!==void 0&&h.texture.dispose();const _=l.morphAttributes.position!==void 0,M=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],m=l.morphAttributes.color||[];let S=0;_===!0&&(S=1),M===!0&&(S=2),g===!0&&(S=3);let P=l.attributes.position.count*S,A=1;P>e.maxTextureSize&&(A=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const C=new Float32Array(P*A*4*p),b=new $0(C,P,A,p);b.type=di,b.needsUpdate=!0;const B=S*4;for(let E=0;E<p;E++){const k=d[E],F=y[E],W=m[E],K=P*A*4*E;for(let H=0;H<k.count;H++){const z=H*B;_===!0&&(r.fromBufferAttribute(k,H),C[K+z+0]=r.x,C[K+z+1]=r.y,C[K+z+2]=r.z,C[K+z+3]=0),M===!0&&(r.fromBufferAttribute(F,H),C[K+z+4]=r.x,C[K+z+5]=r.y,C[K+z+6]=r.z,C[K+z+7]=0),g===!0&&(r.fromBufferAttribute(W,H),C[K+z+8]=r.x,C[K+z+9]=r.y,C[K+z+10]=r.z,C[K+z+11]=W.itemSize===4?r.w:1)}}h={count:p,texture:b,size:new $e(P,A)},i.set(l,h),l.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let _=0;for(let g=0;g<u.length;g++)_+=u[g];const M=l.morphTargetsRelative?1:1-_;c.getUniforms().setValue(t,"morphTargetBaseInfluence",M),c.getUniforms().setValue(t,"morphTargetInfluences",u)}c.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function xE(t,e,n,i){let r=new WeakMap;function s(c){const u=i.render.frame,f=c.geometry,p=e.get(c,f);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return p}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:s,dispose:o}}class sx extends ln{constructor(e,n,i,r,s,o,l,c,u,f=ms){if(f!==ms&&f!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===ms&&(i=Ar),i===void 0&&f===bs&&(i=As),super(null,r,s,o,l,c,f,i,u),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=l!==void 0?l:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const ox=new ln,$p=new sx(1,1),ax=new $0,lx=new n1,cx=new nx,Kp=[],Zp=[],Qp=new Float32Array(16),Jp=new Float32Array(9),em=new Float32Array(4);function Is(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Kp[r];if(s===void 0&&(s=new Float32Array(r),Kp[r]=s),e!==0){i.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=n,t[o].toArray(s,l)}return s}function At(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function bt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ql(t,e){let n=Zp[e];n===void 0&&(n=new Int32Array(e),Zp[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function vE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function yE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(At(n,e))return;t.uniform2fv(this.addr,e),bt(n,e)}}function _E(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(At(n,e))return;t.uniform3fv(this.addr,e),bt(n,e)}}function SE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(At(n,e))return;t.uniform4fv(this.addr,e),bt(n,e)}}function ME(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(At(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),bt(n,e)}else{if(At(n,i))return;em.set(i),t.uniformMatrix2fv(this.addr,!1,em),bt(n,i)}}function EE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(At(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),bt(n,e)}else{if(At(n,i))return;Jp.set(i),t.uniformMatrix3fv(this.addr,!1,Jp),bt(n,i)}}function wE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(At(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),bt(n,e)}else{if(At(n,i))return;Qp.set(i),t.uniformMatrix4fv(this.addr,!1,Qp),bt(n,i)}}function TE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function CE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(At(n,e))return;t.uniform2iv(this.addr,e),bt(n,e)}}function AE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(At(n,e))return;t.uniform3iv(this.addr,e),bt(n,e)}}function bE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(At(n,e))return;t.uniform4iv(this.addr,e),bt(n,e)}}function RE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function PE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(At(n,e))return;t.uniform2uiv(this.addr,e),bt(n,e)}}function DE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(At(n,e))return;t.uniform3uiv(this.addr,e),bt(n,e)}}function LE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(At(n,e))return;t.uniform4uiv(this.addr,e),bt(n,e)}}function FE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?($p.compareFunction=X0,s=$p):s=ox,n.setTexture2D(e||s,r)}function IE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||lx,r)}function NE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||cx,r)}function UE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ax,r)}function kE(t){switch(t){case 5126:return vE;case 35664:return yE;case 35665:return _E;case 35666:return SE;case 35674:return ME;case 35675:return EE;case 35676:return wE;case 5124:case 35670:return TE;case 35667:case 35671:return CE;case 35668:case 35672:return AE;case 35669:case 35673:return bE;case 5125:return RE;case 36294:return PE;case 36295:return DE;case 36296:return LE;case 35678:case 36198:case 36298:case 36306:case 35682:return FE;case 35679:case 36299:case 36307:return IE;case 35680:case 36300:case 36308:case 36293:return NE;case 36289:case 36303:case 36311:case 36292:return UE}}function zE(t,e){t.uniform1fv(this.addr,e)}function BE(t,e){const n=Is(e,this.size,2);t.uniform2fv(this.addr,n)}function OE(t,e){const n=Is(e,this.size,3);t.uniform3fv(this.addr,n)}function jE(t,e){const n=Is(e,this.size,4);t.uniform4fv(this.addr,n)}function HE(t,e){const n=Is(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function VE(t,e){const n=Is(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function GE(t,e){const n=Is(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function WE(t,e){t.uniform1iv(this.addr,e)}function XE(t,e){t.uniform2iv(this.addr,e)}function qE(t,e){t.uniform3iv(this.addr,e)}function YE(t,e){t.uniform4iv(this.addr,e)}function $E(t,e){t.uniform1uiv(this.addr,e)}function KE(t,e){t.uniform2uiv(this.addr,e)}function ZE(t,e){t.uniform3uiv(this.addr,e)}function QE(t,e){t.uniform4uiv(this.addr,e)}function JE(t,e,n){const i=this.cache,r=e.length,s=ql(n,r);At(i,s)||(t.uniform1iv(this.addr,s),bt(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||ox,s[o])}function e2(t,e,n){const i=this.cache,r=e.length,s=ql(n,r);At(i,s)||(t.uniform1iv(this.addr,s),bt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||lx,s[o])}function t2(t,e,n){const i=this.cache,r=e.length,s=ql(n,r);At(i,s)||(t.uniform1iv(this.addr,s),bt(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||cx,s[o])}function n2(t,e,n){const i=this.cache,r=e.length,s=ql(n,r);At(i,s)||(t.uniform1iv(this.addr,s),bt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||ax,s[o])}function i2(t){switch(t){case 5126:return zE;case 35664:return BE;case 35665:return OE;case 35666:return jE;case 35674:return HE;case 35675:return VE;case 35676:return GE;case 5124:case 35670:return WE;case 35667:case 35671:return XE;case 35668:case 35672:return qE;case 35669:case 35673:return YE;case 5125:return $E;case 36294:return KE;case 36295:return ZE;case 36296:return QE;case 35678:case 36198:case 36298:case 36306:case 35682:return JE;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}class r2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=kE(n.type)}}class s2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=i2(n.type)}}class o2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const l=r[s];l.setValue(e,n[l.id],i)}}}const iu=/(\w+)(\])?(\[|\.)?/g;function tm(t,e){t.seq.push(e),t.map[e.id]=e}function a2(t,e,n){const i=t.name,r=i.length;for(iu.lastIndex=0;;){const s=iu.exec(i),o=iu.lastIndex;let l=s[1];const c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===r){tm(n,u===void 0?new r2(l,t,e):new s2(l,t,e));break}else{let p=n.map[l];p===void 0&&(p=new o2(l),tm(n,p)),n=p}}}class Ka{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);a2(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const l=n[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function nm(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const l2=37297;let c2=0;function u2(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${n[o]}`)}return i.join(`
`)}function d2(t){const e=et.getPrimaries(et.workingColorSpace),n=et.getPrimaries(t);let i;switch(e===n?i="":e===wl&&n===El?i="LinearDisplayP3ToLinearSRGB":e===El&&n===wl&&(i="LinearSRGBToLinearDisplayP3"),t){case Ji:case Xl:return[i,"LinearTransferOETF"];case Wn:case Xf:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function im(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+u2(t.getShaderSource(e),o)}else return r}function f2(t,e){const n=d2(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function h2(t,e){let n;switch(e){case b_:n="Linear";break;case R_:n="Reinhard";break;case P_:n="Cineon";break;case D_:n="ACESFilmic";break;case F_:n="AgX";break;case I_:n="Neutral";break;case L_:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Da=new O;function p2(){et.getLuminanceCoefficients(Da);const t=Da.x.toFixed(4),e=Da.y.toFixed(4),n=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function g2(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function x2(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let l=1;s.type===t.FLOAT_MAT2&&(l=2),s.type===t.FLOAT_MAT3&&(l=3),s.type===t.FLOAT_MAT4&&(l=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:l}}return n}function to(t){return t!==""}function rm(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const v2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Od(t){return t.replace(v2,_2)}const y2=new Map;function _2(t,e){let n=ze[e];if(n===void 0){const i=y2.get(e);if(i!==void 0)n=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Od(n)}const S2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function om(t){return t.replace(S2,M2)}function M2(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function am(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function E2(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===D0?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===L0?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function w2(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ts:case Cs:e="ENVMAP_TYPE_CUBE";break;case Wl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T2(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Cs:e="ENVMAP_MODE_REFRACTION";break}return e}function C2(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case F0:e="ENVMAP_BLENDING_MULTIPLY";break;case C_:e="ENVMAP_BLENDING_MIX";break;case A_:e="ENVMAP_BLENDING_ADD";break}return e}function A2(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function b2(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,l=n.fragmentShader;const c=E2(n),u=w2(n),f=T2(n),p=C2(n),h=A2(n),x=m2(n),_=g2(s),M=r.createProgram();let g,d,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(to).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(to).join(`
`),d.length>0&&(d+=`
`)):(g=[am(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),d=[am(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Gi?"#define TONE_MAPPING":"",n.toneMapping!==Gi?ze.tonemapping_pars_fragment:"",n.toneMapping!==Gi?h2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,f2("linearToOutputTexel",n.outputColorSpace),p2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(to).join(`
`)),o=Od(o),o=rm(o,n),o=sm(o,n),l=Od(l),l=rm(l,n),l=sm(l,n),o=om(o),l=om(l),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",n.glslVersion===wp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===wp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const m=y+g+o,S=y+d+l,P=nm(r,r.VERTEX_SHADER,m),A=nm(r,r.FRAGMENT_SHADER,S);r.attachShader(M,P),r.attachShader(M,A),n.index0AttributeName!==void 0?r.bindAttribLocation(M,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function C(E){if(t.debug.checkShaderErrors){const k=r.getProgramInfoLog(M).trim(),F=r.getShaderInfoLog(P).trim(),W=r.getShaderInfoLog(A).trim();let K=!0,H=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(K=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,M,P,A);else{const z=im(r,P,"vertex"),D=im(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+z+`
`+D)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||W==="")&&(H=!1);H&&(E.diagnostics={runnable:K,programLog:k,vertexShader:{log:F,prefix:g},fragmentShader:{log:W,prefix:d}})}r.deleteShader(P),r.deleteShader(A),b=new Ka(r,M),B=x2(r,M)}let b;this.getUniforms=function(){return b===void 0&&C(this),b};let B;this.getAttributes=function(){return B===void 0&&C(this),B};let v=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(M,l2)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=c2++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=P,this.fragmentShader=A,this}let R2=0;class P2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new D2(e),n.set(e,i)),i}}class D2{constructor(e){this.id=R2++,this.code=e,this.usedTimes=0}}function L2(t,e,n,i,r,s,o){const l=new K0,c=new P2,u=new Set,f=[],p=r.logarithmicDepthBuffer,h=r.reverseDepthBuffer,x=r.vertexTextures;let _=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return u.add(v),v===0?"uv":`uv${v}`}function d(v,E,k,F,W){const K=F.fog,H=W.geometry,z=v.isMeshStandardMaterial?F.environment:null,D=(v.isMeshStandardMaterial?n:e).get(v.envMap||z),Y=D&&D.mapping===Wl?D.image.height:null,ee=M[v.type];v.precision!==null&&(_=r.getMaxPrecision(v.precision),_!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",_,"instead."));const oe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ee=oe!==void 0?oe.length:0;let Oe=0;H.morphAttributes.position!==void 0&&(Oe=1),H.morphAttributes.normal!==void 0&&(Oe=2),H.morphAttributes.color!==void 0&&(Oe=3);let $,ie,le,de;if(ee){const Zt=Xn[ee];$=Zt.vertexShader,ie=Zt.fragmentShader}else $=v.vertexShader,ie=v.fragmentShader,c.update(v),le=c.getVertexShaderID(v),de=c.getFragmentShaderID(v);const Ie=t.getRenderTarget(),Re=W.isInstancedMesh===!0,Q=W.isBatchedMesh===!0,Se=!!v.map,_e=!!v.matcap,L=!!D,Wt=!!v.aoMap,je=!!v.lightMap,Xe=!!v.bumpMap,Le=!!v.normalMap,Ke=!!v.displacementMap,Ne=!!v.emissiveMap,R=!!v.metalnessMap,w=!!v.roughnessMap,V=v.anisotropy>0,te=v.clearcoat>0,ne=v.dispersion>0,J=v.iridescence>0,Te=v.sheen>0,ue=v.transmission>0,xe=V&&!!v.anisotropyMap,Ve=te&&!!v.clearcoatMap,se=te&&!!v.clearcoatNormalMap,ge=te&&!!v.clearcoatRoughnessMap,Pe=J&&!!v.iridescenceMap,De=J&&!!v.iridescenceThicknessMap,ve=Te&&!!v.sheenColorMap,Ge=Te&&!!v.sheenRoughnessMap,ke=!!v.specularMap,tt=!!v.specularColorMap,I=!!v.specularIntensityMap,pe=ue&&!!v.transmissionMap,j=ue&&!!v.thicknessMap,Z=!!v.gradientMap,fe=!!v.alphaMap,he=v.alphaTest>0,He=!!v.alphaHash,vt=!!v.extensions;let Ft=Gi;v.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Ft=t.toneMapping);const Ze={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:$,fragmentShader:ie,defines:v.defines,customVertexShaderID:le,customFragmentShaderID:de,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:_,batching:Q,batchingColor:Q&&W._colorsTexture!==null,instancing:Re,instancingColor:Re&&W.instanceColor!==null,instancingMorph:Re&&W.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:Ie===null?t.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Ji,alphaToCoverage:!!v.alphaToCoverage,map:Se,matcap:_e,envMap:L,envMapMode:L&&D.mapping,envMapCubeUVHeight:Y,aoMap:Wt,lightMap:je,bumpMap:Xe,normalMap:Le,displacementMap:x&&Ke,emissiveMap:Ne,normalMapObjectSpace:Le&&v.normalMapType===z_,normalMapTangentSpace:Le&&v.normalMapType===W0,metalnessMap:R,roughnessMap:w,anisotropy:V,anisotropyMap:xe,clearcoat:te,clearcoatMap:Ve,clearcoatNormalMap:se,clearcoatRoughnessMap:ge,dispersion:ne,iridescence:J,iridescenceMap:Pe,iridescenceThicknessMap:De,sheen:Te,sheenColorMap:ve,sheenRoughnessMap:Ge,specularMap:ke,specularColorMap:tt,specularIntensityMap:I,transmission:ue,transmissionMap:pe,thicknessMap:j,gradientMap:Z,opaque:v.transparent===!1&&v.blending===ps&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:he,alphaHash:He,combine:v.combine,mapUv:Se&&g(v.map.channel),aoMapUv:Wt&&g(v.aoMap.channel),lightMapUv:je&&g(v.lightMap.channel),bumpMapUv:Xe&&g(v.bumpMap.channel),normalMapUv:Le&&g(v.normalMap.channel),displacementMapUv:Ke&&g(v.displacementMap.channel),emissiveMapUv:Ne&&g(v.emissiveMap.channel),metalnessMapUv:R&&g(v.metalnessMap.channel),roughnessMapUv:w&&g(v.roughnessMap.channel),anisotropyMapUv:xe&&g(v.anisotropyMap.channel),clearcoatMapUv:Ve&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:se&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:De&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&g(v.sheenRoughnessMap.channel),specularMapUv:ke&&g(v.specularMap.channel),specularColorMapUv:tt&&g(v.specularColorMap.channel),specularIntensityMapUv:I&&g(v.specularIntensityMap.channel),transmissionMapUv:pe&&g(v.transmissionMap.channel),thicknessMapUv:j&&g(v.thicknessMap.channel),alphaMapUv:fe&&g(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Le||V),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!H.attributes.uv&&(Se||fe),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:h,skinning:W.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Oe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&k.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Se&&v.map.isVideoTexture===!0&&et.getTransfer(v.map.colorSpace)===ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===li,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:vt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&v.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ze.vertexUv1s=u.has(1),Ze.vertexUv2s=u.has(2),Ze.vertexUv3s=u.has(3),u.clear(),Ze}function y(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const k in v.defines)E.push(k),E.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(m(E,v),S(E,v),E.push(t.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function S(v,E){l.disableAll(),E.supportsVertexTextures&&l.enable(0),E.instancing&&l.enable(1),E.instancingColor&&l.enable(2),E.instancingMorph&&l.enable(3),E.matcap&&l.enable(4),E.envMap&&l.enable(5),E.normalMapObjectSpace&&l.enable(6),E.normalMapTangentSpace&&l.enable(7),E.clearcoat&&l.enable(8),E.iridescence&&l.enable(9),E.alphaTest&&l.enable(10),E.vertexColors&&l.enable(11),E.vertexAlphas&&l.enable(12),E.vertexUv1s&&l.enable(13),E.vertexUv2s&&l.enable(14),E.vertexUv3s&&l.enable(15),E.vertexTangents&&l.enable(16),E.anisotropy&&l.enable(17),E.alphaHash&&l.enable(18),E.batching&&l.enable(19),E.dispersion&&l.enable(20),E.batchingColor&&l.enable(21),v.push(l.mask),l.disableAll(),E.fog&&l.enable(0),E.useFog&&l.enable(1),E.flatShading&&l.enable(2),E.logarithmicDepthBuffer&&l.enable(3),E.reverseDepthBuffer&&l.enable(4),E.skinning&&l.enable(5),E.morphTargets&&l.enable(6),E.morphNormals&&l.enable(7),E.morphColors&&l.enable(8),E.premultipliedAlpha&&l.enable(9),E.shadowMapEnabled&&l.enable(10),E.doubleSided&&l.enable(11),E.flipSided&&l.enable(12),E.useDepthPacking&&l.enable(13),E.dithering&&l.enable(14),E.transmission&&l.enable(15),E.sheen&&l.enable(16),E.opaque&&l.enable(17),E.pointsUvs&&l.enable(18),E.decodeVideoTexture&&l.enable(19),E.alphaToCoverage&&l.enable(20),v.push(l.mask)}function P(v){const E=M[v.type];let k;if(E){const F=Xn[E];k=m1.clone(F.uniforms)}else k=v.uniforms;return k}function A(v,E){let k;for(let F=0,W=f.length;F<W;F++){const K=f[F];if(K.cacheKey===E){k=K,++k.usedTimes;break}}return k===void 0&&(k=new b2(t,E,v,s),f.push(k)),k}function C(v){if(--v.usedTimes===0){const E=f.indexOf(v);f[E]=f[f.length-1],f.pop(),v.destroy()}}function b(v){c.remove(v)}function B(){c.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:P,acquireProgram:A,releaseProgram:C,releaseShaderCache:b,programs:f,dispose:B}}function F2(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let l=t.get(o);return l===void 0&&(l={},t.set(o,l)),l}function i(o){t.delete(o)}function r(o,l,c){t.get(o)[l]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function I2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function lm(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function cm(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(p,h,x,_,M,g){let d=t[e];return d===void 0?(d={id:p.id,object:p,geometry:h,material:x,groupOrder:_,renderOrder:p.renderOrder,z:M,group:g},t[e]=d):(d.id=p.id,d.object=p,d.geometry=h,d.material=x,d.groupOrder=_,d.renderOrder=p.renderOrder,d.z=M,d.group=g),e++,d}function l(p,h,x,_,M,g){const d=o(p,h,x,_,M,g);x.transmission>0?i.push(d):x.transparent===!0?r.push(d):n.push(d)}function c(p,h,x,_,M,g){const d=o(p,h,x,_,M,g);x.transmission>0?i.unshift(d):x.transparent===!0?r.unshift(d):n.unshift(d)}function u(p,h){n.length>1&&n.sort(p||I2),i.length>1&&i.sort(h||lm),r.length>1&&r.sort(h||lm)}function f(){for(let p=e,h=t.length;p<h;p++){const x=t[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function N2(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new cm,t.set(i,[o])):r>=s.length?(o=new cm,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function U2(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new O,color:new qe};break;case"SpotLight":n={position:new O,direction:new O,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function k2(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let z2=0;function B2(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function O2(t){const e=new U2,n=k2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new O);const r=new O,s=new gt,o=new gt;function l(u){let f=0,p=0,h=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let x=0,_=0,M=0,g=0,d=0,y=0,m=0,S=0,P=0,A=0,C=0;u.sort(B2);for(let B=0,v=u.length;B<v;B++){const E=u[B],k=E.color,F=E.intensity,W=E.distance,K=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=k.r*F,p+=k.g*F,h+=k.b*F;else if(E.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(E.sh.coefficients[H],F);C++}else if(E.isDirectionalLight){const H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const z=E.shadow,D=n.get(E);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,i.directionalShadow[x]=D,i.directionalShadowMap[x]=K,i.directionalShadowMatrix[x]=E.shadow.matrix,y++}i.directional[x]=H,x++}else if(E.isSpotLight){const H=e.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(k).multiplyScalar(F),H.distance=W,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,i.spot[M]=H;const z=E.shadow;if(E.map&&(i.spotLightMap[P]=E.map,P++,z.updateMatrices(E),E.castShadow&&A++),i.spotLightMatrix[M]=z.matrix,E.castShadow){const D=n.get(E);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,i.spotShadow[M]=D,i.spotShadowMap[M]=K,S++}M++}else if(E.isRectAreaLight){const H=e.get(E);H.color.copy(k).multiplyScalar(F),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=H,g++}else if(E.isPointLight){const H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){const z=E.shadow,D=n.get(E);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,D.shadowCameraNear=z.camera.near,D.shadowCameraFar=z.camera.far,i.pointShadow[_]=D,i.pointShadowMap[_]=K,i.pointShadowMatrix[_]=E.shadow.matrix,m++}i.point[_]=H,_++}else if(E.isHemisphereLight){const H=e.get(E);H.skyColor.copy(E.color).multiplyScalar(F),H.groundColor.copy(E.groundColor).multiplyScalar(F),i.hemi[d]=H,d++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=h;const b=i.hash;(b.directionalLength!==x||b.pointLength!==_||b.spotLength!==M||b.rectAreaLength!==g||b.hemiLength!==d||b.numDirectionalShadows!==y||b.numPointShadows!==m||b.numSpotShadows!==S||b.numSpotMaps!==P||b.numLightProbes!==C)&&(i.directional.length=x,i.spot.length=M,i.rectArea.length=g,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=S+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,b.directionalLength=x,b.pointLength=_,b.spotLength=M,b.rectAreaLength=g,b.hemiLength=d,b.numDirectionalShadows=y,b.numPointShadows=m,b.numSpotShadows=S,b.numSpotMaps=P,b.numLightProbes=C,i.version=z2++)}function c(u,f){let p=0,h=0,x=0,_=0,M=0;const g=f.matrixWorldInverse;for(let d=0,y=u.length;d<y;d++){const m=u[d];if(m.isDirectionalLight){const S=i.directional[p];S.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),p++}else if(m.isSpotLight){const S=i.spot[x];S.position.setFromMatrixPosition(m.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),x++}else if(m.isRectAreaLight){const S=i.rectArea[_];S.position.setFromMatrixPosition(m.matrixWorld),S.position.applyMatrix4(g),o.identity(),s.copy(m.matrixWorld),s.premultiply(g),o.extractRotation(s),S.halfWidth.set(m.width*.5,0,0),S.halfHeight.set(0,m.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(m.isPointLight){const S=i.point[h];S.position.setFromMatrixPosition(m.matrixWorld),S.position.applyMatrix4(g),h++}else if(m.isHemisphereLight){const S=i.hemi[M];S.direction.setFromMatrixPosition(m.matrixWorld),S.direction.transformDirection(g),M++}}}return{setup:l,setupView:c,state:i}}function um(t){const e=new O2(t),n=[],i=[];function r(f){u.camera=f,n.length=0,i.length=0}function s(f){n.push(f)}function o(f){i.push(f)}function l(){e.setup(n)}function c(f){e.setupView(n,f)}const u={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function j2(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let l;return o===void 0?(l=new um(t),e.set(r,[l])):s>=o.length?(l=new um(t),o.push(l)):l=o[s],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class H2 extends Ho{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class V2 extends Ho{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const G2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function X2(t,e,n){let i=new Yf;const r=new $e,s=new $e,o=new ot,l=new H2({depthPacking:k_}),c=new V2,u={},f=n.maxTextureSize,p={[qi]:an,[an]:qi,[li]:li},h=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:G2,fragmentShader:W2}),x=h.clone();x.defines.HORIZONTAL_PASS=1;const _=new er;_.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new dt(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=D0;let d=this.type;this.render=function(A,C,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const B=t.getRenderTarget(),v=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),k=t.state;k.setBlending(Vi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const F=d!==si&&this.type===si,W=d===si&&this.type!==si;for(let K=0,H=A.length;K<H;K++){const z=A[K],D=z.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const Y=D.getFrameExtents();if(r.multiply(Y),s.copy(D.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Y.x),r.x=s.x*Y.x,D.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Y.y),r.y=s.y*Y.y,D.mapSize.y=s.y)),D.map===null||F===!0||W===!0){const oe=this.type!==si?{minFilter:Tn,magFilter:Tn}:{};D.map!==null&&D.map.dispose(),D.map=new br(r.x,r.y,oe),D.map.texture.name=z.name+".shadowMap",D.camera.updateProjectionMatrix()}t.setRenderTarget(D.map),t.clear();const ee=D.getViewportCount();for(let oe=0;oe<ee;oe++){const Ee=D.getViewport(oe);o.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),k.viewport(o),D.updateMatrices(z,oe),i=D.getFrustum(),S(C,b,D.camera,z,this.type)}D.isPointLightShadow!==!0&&this.type===si&&y(D,b),D.needsUpdate=!1}d=this.type,g.needsUpdate=!1,t.setRenderTarget(B,v,E)};function y(A,C){const b=e.update(M);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,x.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new br(r.x,r.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(C,null,b,h,M,null),x.uniforms.shadow_pass.value=A.mapPass.texture,x.uniforms.resolution.value=A.mapSize,x.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(C,null,b,x,M,null)}function m(A,C,b,B){let v=null;const E=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)v=E;else if(v=b.isPointLight===!0?c:l,t.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const k=v.uuid,F=C.uuid;let W=u[k];W===void 0&&(W={},u[k]=W);let K=W[F];K===void 0&&(K=v.clone(),W[F]=K,C.addEventListener("dispose",P)),v=K}if(v.visible=C.visible,v.wireframe=C.wireframe,B===si?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:p[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,b.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const k=t.properties.get(v);k.light=b}return v}function S(A,C,b,B,v){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===si)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const F=e.update(A),W=A.material;if(Array.isArray(W)){const K=F.groups;for(let H=0,z=K.length;H<z;H++){const D=K[H],Y=W[D.materialIndex];if(Y&&Y.visible){const ee=m(A,Y,B,v);A.onBeforeShadow(t,A,C,b,F,ee,D),t.renderBufferDirect(b,null,F,ee,A,D),A.onAfterShadow(t,A,C,b,F,ee,D)}}}else if(W.visible){const K=m(A,W,B,v);A.onBeforeShadow(t,A,C,b,F,K,null),t.renderBufferDirect(b,null,F,K,A,null),A.onAfterShadow(t,A,C,b,F,K,null)}}const k=A.children;for(let F=0,W=k.length;F<W;F++)S(k[F],C,b,B,v)}function P(A){A.target.removeEventListener("dispose",P);for(const b in u){const B=u[b],v=A.target.uuid;v in B&&(B[v].dispose(),delete B[v])}}}const q2={[id]:rd,[sd]:ld,[od]:cd,[ws]:ad,[rd]:id,[ld]:sd,[cd]:od,[ad]:ws};function Y2(t){function e(){let I=!1;const pe=new ot;let j=null;const Z=new ot(0,0,0,0);return{setMask:function(fe){j!==fe&&!I&&(t.colorMask(fe,fe,fe,fe),j=fe)},setLocked:function(fe){I=fe},setClear:function(fe,he,He,vt,Ft){Ft===!0&&(fe*=vt,he*=vt,He*=vt),pe.set(fe,he,He,vt),Z.equals(pe)===!1&&(t.clearColor(fe,he,He,vt),Z.copy(pe))},reset:function(){I=!1,j=null,Z.set(-1,0,0,0)}}}function n(){let I=!1,pe=!1,j=null,Z=null,fe=null;return{setReversed:function(he){pe=he},setTest:function(he){he?le(t.DEPTH_TEST):de(t.DEPTH_TEST)},setMask:function(he){j!==he&&!I&&(t.depthMask(he),j=he)},setFunc:function(he){if(pe&&(he=q2[he]),Z!==he){switch(he){case id:t.depthFunc(t.NEVER);break;case rd:t.depthFunc(t.ALWAYS);break;case sd:t.depthFunc(t.LESS);break;case ws:t.depthFunc(t.LEQUAL);break;case od:t.depthFunc(t.EQUAL);break;case ad:t.depthFunc(t.GEQUAL);break;case ld:t.depthFunc(t.GREATER);break;case cd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Z=he}},setLocked:function(he){I=he},setClear:function(he){fe!==he&&(t.clearDepth(he),fe=he)},reset:function(){I=!1,j=null,Z=null,fe=null}}}function i(){let I=!1,pe=null,j=null,Z=null,fe=null,he=null,He=null,vt=null,Ft=null;return{setTest:function(Ze){I||(Ze?le(t.STENCIL_TEST):de(t.STENCIL_TEST))},setMask:function(Ze){pe!==Ze&&!I&&(t.stencilMask(Ze),pe=Ze)},setFunc:function(Ze,Zt,Jn){(j!==Ze||Z!==Zt||fe!==Jn)&&(t.stencilFunc(Ze,Zt,Jn),j=Ze,Z=Zt,fe=Jn)},setOp:function(Ze,Zt,Jn){(he!==Ze||He!==Zt||vt!==Jn)&&(t.stencilOp(Ze,Zt,Jn),he=Ze,He=Zt,vt=Jn)},setLocked:function(Ze){I=Ze},setClear:function(Ze){Ft!==Ze&&(t.clearStencil(Ze),Ft=Ze)},reset:function(){I=!1,pe=null,j=null,Z=null,fe=null,he=null,He=null,vt=null,Ft=null}}}const r=new e,s=new n,o=new i,l=new WeakMap,c=new WeakMap;let u={},f={},p=new WeakMap,h=[],x=null,_=!1,M=null,g=null,d=null,y=null,m=null,S=null,P=null,A=new qe(0,0,0),C=0,b=!1,B=null,v=null,E=null,k=null,F=null;const W=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,H=0;const z=t.getParameter(t.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),K=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),K=H>=2);let D=null,Y={};const ee=t.getParameter(t.SCISSOR_BOX),oe=t.getParameter(t.VIEWPORT),Ee=new ot().fromArray(ee),Oe=new ot().fromArray(oe);function $(I,pe,j,Z){const fe=new Uint8Array(4),he=t.createTexture();t.bindTexture(I,he),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let He=0;He<j;He++)I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY?t.texImage3D(pe,0,t.RGBA,1,1,Z,0,t.RGBA,t.UNSIGNED_BYTE,fe):t.texImage2D(pe+He,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,fe);return he}const ie={};ie[t.TEXTURE_2D]=$(t.TEXTURE_2D,t.TEXTURE_2D,1),ie[t.TEXTURE_CUBE_MAP]=$(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[t.TEXTURE_2D_ARRAY]=$(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ie[t.TEXTURE_3D]=$(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),le(t.DEPTH_TEST),s.setFunc(ws),je(!1),Xe(vp),le(t.CULL_FACE),L(Vi);function le(I){u[I]!==!0&&(t.enable(I),u[I]=!0)}function de(I){u[I]!==!1&&(t.disable(I),u[I]=!1)}function Ie(I,pe){return f[I]!==pe?(t.bindFramebuffer(I,pe),f[I]=pe,I===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=pe),I===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=pe),!0):!1}function Re(I,pe){let j=h,Z=!1;if(I){j=p.get(pe),j===void 0&&(j=[],p.set(pe,j));const fe=I.textures;if(j.length!==fe.length||j[0]!==t.COLOR_ATTACHMENT0){for(let he=0,He=fe.length;he<He;he++)j[he]=t.COLOR_ATTACHMENT0+he;j.length=fe.length,Z=!0}}else j[0]!==t.BACK&&(j[0]=t.BACK,Z=!0);Z&&t.drawBuffers(j)}function Q(I){return x!==I?(t.useProgram(I),x=I,!0):!1}const Se={[fr]:t.FUNC_ADD,[c_]:t.FUNC_SUBTRACT,[u_]:t.FUNC_REVERSE_SUBTRACT};Se[d_]=t.MIN,Se[f_]=t.MAX;const _e={[h_]:t.ZERO,[p_]:t.ONE,[m_]:t.SRC_COLOR,[td]:t.SRC_ALPHA,[S_]:t.SRC_ALPHA_SATURATE,[y_]:t.DST_COLOR,[x_]:t.DST_ALPHA,[g_]:t.ONE_MINUS_SRC_COLOR,[nd]:t.ONE_MINUS_SRC_ALPHA,[__]:t.ONE_MINUS_DST_COLOR,[v_]:t.ONE_MINUS_DST_ALPHA,[M_]:t.CONSTANT_COLOR,[E_]:t.ONE_MINUS_CONSTANT_COLOR,[w_]:t.CONSTANT_ALPHA,[T_]:t.ONE_MINUS_CONSTANT_ALPHA};function L(I,pe,j,Z,fe,he,He,vt,Ft,Ze){if(I===Vi){_===!0&&(de(t.BLEND),_=!1);return}if(_===!1&&(le(t.BLEND),_=!0),I!==l_){if(I!==M||Ze!==b){if((g!==fr||m!==fr)&&(t.blendEquation(t.FUNC_ADD),g=fr,m=fr),Ze)switch(I){case ps:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case yp:t.blendFunc(t.ONE,t.ONE);break;case _p:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Sp:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ps:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case yp:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case _p:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Sp:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}d=null,y=null,S=null,P=null,A.set(0,0,0),C=0,M=I,b=Ze}return}fe=fe||pe,he=he||j,He=He||Z,(pe!==g||fe!==m)&&(t.blendEquationSeparate(Se[pe],Se[fe]),g=pe,m=fe),(j!==d||Z!==y||he!==S||He!==P)&&(t.blendFuncSeparate(_e[j],_e[Z],_e[he],_e[He]),d=j,y=Z,S=he,P=He),(vt.equals(A)===!1||Ft!==C)&&(t.blendColor(vt.r,vt.g,vt.b,Ft),A.copy(vt),C=Ft),M=I,b=!1}function Wt(I,pe){I.side===li?de(t.CULL_FACE):le(t.CULL_FACE);let j=I.side===an;pe&&(j=!j),je(j),I.blending===ps&&I.transparent===!1?L(Vi):L(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),r.setMask(I.colorWrite);const Z=I.stencilWrite;o.setTest(Z),Z&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ke(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?le(t.SAMPLE_ALPHA_TO_COVERAGE):de(t.SAMPLE_ALPHA_TO_COVERAGE)}function je(I){B!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),B=I)}function Xe(I){I!==o_?(le(t.CULL_FACE),I!==v&&(I===vp?t.cullFace(t.BACK):I===a_?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):de(t.CULL_FACE),v=I}function Le(I){I!==E&&(K&&t.lineWidth(I),E=I)}function Ke(I,pe,j){I?(le(t.POLYGON_OFFSET_FILL),(k!==pe||F!==j)&&(t.polygonOffset(pe,j),k=pe,F=j)):de(t.POLYGON_OFFSET_FILL)}function Ne(I){I?le(t.SCISSOR_TEST):de(t.SCISSOR_TEST)}function R(I){I===void 0&&(I=t.TEXTURE0+W-1),D!==I&&(t.activeTexture(I),D=I)}function w(I,pe,j){j===void 0&&(D===null?j=t.TEXTURE0+W-1:j=D);let Z=Y[j];Z===void 0&&(Z={type:void 0,texture:void 0},Y[j]=Z),(Z.type!==I||Z.texture!==pe)&&(D!==j&&(t.activeTexture(j),D=j),t.bindTexture(I,pe||ie[I]),Z.type=I,Z.texture=pe)}function V(){const I=Y[D];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function te(){try{t.compressedTexImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{t.compressedTexImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{t.texSubImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{t.texSubImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xe(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ve(){try{t.texStorage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{t.texStorage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{t.texImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pe(){try{t.texImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function De(I){Ee.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),Ee.copy(I))}function ve(I){Oe.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),Oe.copy(I))}function Ge(I,pe){let j=c.get(pe);j===void 0&&(j=new WeakMap,c.set(pe,j));let Z=j.get(I);Z===void 0&&(Z=t.getUniformBlockIndex(pe,I.name),j.set(I,Z))}function ke(I,pe){const Z=c.get(pe).get(I);l.get(pe)!==Z&&(t.uniformBlockBinding(pe,Z,I.__bindingPointIndex),l.set(pe,Z))}function tt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},D=null,Y={},f={},p=new WeakMap,h=[],x=null,_=!1,M=null,g=null,d=null,y=null,m=null,S=null,P=null,A=new qe(0,0,0),C=0,b=!1,B=null,v=null,E=null,k=null,F=null,Ee.set(0,0,t.canvas.width,t.canvas.height),Oe.set(0,0,t.canvas.width,t.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:le,disable:de,bindFramebuffer:Ie,drawBuffers:Re,useProgram:Q,setBlending:L,setMaterial:Wt,setFlipSided:je,setCullFace:Xe,setLineWidth:Le,setPolygonOffset:Ke,setScissorTest:Ne,activeTexture:R,bindTexture:w,unbindTexture:V,compressedTexImage2D:te,compressedTexImage3D:ne,texImage2D:ge,texImage3D:Pe,updateUBOMapping:Ge,uniformBlockBinding:ke,texStorage2D:Ve,texStorage3D:se,texSubImage2D:J,texSubImage3D:Te,compressedTexSubImage2D:ue,compressedTexSubImage3D:xe,scissor:De,viewport:ve,reset:tt}}function dm(t,e,n,i){const r=$2(i);switch(n){case z0:return t*e;case O0:return t*e;case j0:return t*e*2;case H0:return t*e/r.components*r.byteLength;case Vf:return t*e/r.components*r.byteLength;case V0:return t*e*2/r.components*r.byteLength;case Gf:return t*e*2/r.components*r.byteLength;case B0:return t*e*3/r.components*r.byteLength;case Bn:return t*e*4/r.components*r.byteLength;case Wf:return t*e*4/r.components*r.byteLength;case Ga:case Wa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case md:case xd:return Math.max(t,16)*Math.max(e,8)/4;case pd:case gd:return Math.max(t,8)*Math.max(e,8)/2;case vd:case yd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case _d:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Ed:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case wd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Td:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Cd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case bd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Rd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Dd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Ld:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Fd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Id:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Nd:case Ud:return Math.ceil(t/4)*Math.ceil(e/4)*16;case G0:case kd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case zd:case Bd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function $2(t){switch(t){case vi:case N0:return{byteLength:1,components:1};case Do:case U0:case zo:return{byteLength:2,components:1};case jf:case Hf:return{byteLength:2,components:4};case Ar:case Of:case di:return{byteLength:4,components:1};case k0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function K2(t,e,n,i,r,s,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new $e,f=new WeakMap;let p;const h=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,w){return x?new OffscreenCanvas(R,w):Al("canvas")}function M(R,w,V){let te=1;const ne=Ne(R);if((ne.width>V||ne.height>V)&&(te=V/Math.max(ne.width,ne.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const J=Math.floor(te*ne.width),Te=Math.floor(te*ne.height);p===void 0&&(p=_(J,Te));const ue=w?_(J,Te):p;return ue.width=J,ue.height=Te,ue.getContext("2d").drawImage(R,0,0,J,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+J+"x"+Te+")."),ue}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function g(R){return R.generateMipmaps&&R.minFilter!==Tn&&R.minFilter!==kn}function d(R){t.generateMipmap(R)}function y(R,w,V,te,ne=!1){if(R!==null){if(t[R]!==void 0)return t[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=w;if(w===t.RED&&(V===t.FLOAT&&(J=t.R32F),V===t.HALF_FLOAT&&(J=t.R16F),V===t.UNSIGNED_BYTE&&(J=t.R8)),w===t.RED_INTEGER&&(V===t.UNSIGNED_BYTE&&(J=t.R8UI),V===t.UNSIGNED_SHORT&&(J=t.R16UI),V===t.UNSIGNED_INT&&(J=t.R32UI),V===t.BYTE&&(J=t.R8I),V===t.SHORT&&(J=t.R16I),V===t.INT&&(J=t.R32I)),w===t.RG&&(V===t.FLOAT&&(J=t.RG32F),V===t.HALF_FLOAT&&(J=t.RG16F),V===t.UNSIGNED_BYTE&&(J=t.RG8)),w===t.RG_INTEGER&&(V===t.UNSIGNED_BYTE&&(J=t.RG8UI),V===t.UNSIGNED_SHORT&&(J=t.RG16UI),V===t.UNSIGNED_INT&&(J=t.RG32UI),V===t.BYTE&&(J=t.RG8I),V===t.SHORT&&(J=t.RG16I),V===t.INT&&(J=t.RG32I)),w===t.RGB_INTEGER&&(V===t.UNSIGNED_BYTE&&(J=t.RGB8UI),V===t.UNSIGNED_SHORT&&(J=t.RGB16UI),V===t.UNSIGNED_INT&&(J=t.RGB32UI),V===t.BYTE&&(J=t.RGB8I),V===t.SHORT&&(J=t.RGB16I),V===t.INT&&(J=t.RGB32I)),w===t.RGBA_INTEGER&&(V===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),V===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),V===t.UNSIGNED_INT&&(J=t.RGBA32UI),V===t.BYTE&&(J=t.RGBA8I),V===t.SHORT&&(J=t.RGBA16I),V===t.INT&&(J=t.RGBA32I)),w===t.RGB&&V===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),w===t.RGBA){const Te=ne?Ml:et.getTransfer(te);V===t.FLOAT&&(J=t.RGBA32F),V===t.HALF_FLOAT&&(J=t.RGBA16F),V===t.UNSIGNED_BYTE&&(J=Te===ut?t.SRGB8_ALPHA8:t.RGBA8),V===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),V===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function m(R,w){let V;return R?w===null||w===Ar||w===As?V=t.DEPTH24_STENCIL8:w===di?V=t.DEPTH32F_STENCIL8:w===Do&&(V=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ar||w===As?V=t.DEPTH_COMPONENT24:w===di?V=t.DEPTH_COMPONENT32F:w===Do&&(V=t.DEPTH_COMPONENT16),V}function S(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tn&&R.minFilter!==kn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function P(R){const w=R.target;w.removeEventListener("dispose",P),C(w),w.isVideoTexture&&f.delete(w)}function A(R){const w=R.target;w.removeEventListener("dispose",A),B(w)}function C(R){const w=i.get(R);if(w.__webglInit===void 0)return;const V=R.source,te=h.get(V);if(te){const ne=te[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(R),Object.keys(te).length===0&&h.delete(V)}i.remove(R)}function b(R){const w=i.get(R);t.deleteTexture(w.__webglTexture);const V=R.source,te=h.get(V);delete te[w.__cacheKey],o.memory.textures--}function B(R){const w=i.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ne=0;ne<w.__webglFramebuffer[te].length;ne++)t.deleteFramebuffer(w.__webglFramebuffer[te][ne]);else t.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)t.deleteFramebuffer(w.__webglFramebuffer[te]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=R.textures;for(let te=0,ne=V.length;te<ne;te++){const J=i.get(V[te]);J.__webglTexture&&(t.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(V[te])}i.remove(R)}let v=0;function E(){v=0}function k(){const R=v;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),v+=1,R}function F(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function W(R,w){const V=i.get(R);if(R.isVideoTexture&&Le(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){const te=R.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(V,R,w);return}}n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+w)}function K(R,w){const V=i.get(R);if(R.version>0&&V.__version!==R.version){Oe(V,R,w);return}n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+w)}function H(R,w){const V=i.get(R);if(R.version>0&&V.__version!==R.version){Oe(V,R,w);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+w)}function z(R,w){const V=i.get(R);if(R.version>0&&V.__version!==R.version){$(V,R,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+w)}const D={[fd]:t.REPEAT,[xr]:t.CLAMP_TO_EDGE,[hd]:t.MIRRORED_REPEAT},Y={[Tn]:t.NEAREST,[N_]:t.NEAREST_MIPMAP_NEAREST,[da]:t.NEAREST_MIPMAP_LINEAR,[kn]:t.LINEAR,[bc]:t.LINEAR_MIPMAP_NEAREST,[vr]:t.LINEAR_MIPMAP_LINEAR},ee={[B_]:t.NEVER,[W_]:t.ALWAYS,[O_]:t.LESS,[X0]:t.LEQUAL,[j_]:t.EQUAL,[G_]:t.GEQUAL,[H_]:t.GREATER,[V_]:t.NOTEQUAL};function oe(R,w){if(w.type===di&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===kn||w.magFilter===bc||w.magFilter===da||w.magFilter===vr||w.minFilter===kn||w.minFilter===bc||w.minFilter===da||w.minFilter===vr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,D[w.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,D[w.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,D[w.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,Y[w.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,Y[w.minFilter]),w.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Tn||w.minFilter!==da&&w.minFilter!==vr||w.type===di&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ee(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",P));const te=w.source;let ne=h.get(te);ne===void 0&&(ne={},h.set(te,ne));const J=F(w);if(J!==R.__cacheKey){ne[J]===void 0&&(ne[J]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ne[J].usedTimes++;const Te=ne[R.__cacheKey];Te!==void 0&&(ne[R.__cacheKey].usedTimes--,Te.usedTimes===0&&b(w)),R.__cacheKey=J,R.__webglTexture=ne[J].texture}return V}function Oe(R,w,V){let te=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=t.TEXTURE_3D);const ne=Ee(R,w),J=w.source;n.bindTexture(te,R.__webglTexture,t.TEXTURE0+V);const Te=i.get(J);if(J.version!==Te.__version||ne===!0){n.activeTexture(t.TEXTURE0+V);const ue=et.getPrimaries(et.workingColorSpace),xe=w.colorSpace===Li?null:et.getPrimaries(w.colorSpace),Ve=w.colorSpace===Li||ue===xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let se=M(w.image,!1,r.maxTextureSize);se=Ke(w,se);const ge=s.convert(w.format,w.colorSpace),Pe=s.convert(w.type);let De=y(w.internalFormat,ge,Pe,w.colorSpace,w.isVideoTexture);oe(te,w);let ve;const Ge=w.mipmaps,ke=w.isVideoTexture!==!0,tt=Te.__version===void 0||ne===!0,I=J.dataReady,pe=S(w,se);if(w.isDepthTexture)De=m(w.format===bs,w.type),tt&&(ke?n.texStorage2D(t.TEXTURE_2D,1,De,se.width,se.height):n.texImage2D(t.TEXTURE_2D,0,De,se.width,se.height,0,ge,Pe,null));else if(w.isDataTexture)if(Ge.length>0){ke&&tt&&n.texStorage2D(t.TEXTURE_2D,pe,De,Ge[0].width,Ge[0].height);for(let j=0,Z=Ge.length;j<Z;j++)ve=Ge[j],ke?I&&n.texSubImage2D(t.TEXTURE_2D,j,0,0,ve.width,ve.height,ge,Pe,ve.data):n.texImage2D(t.TEXTURE_2D,j,De,ve.width,ve.height,0,ge,Pe,ve.data);w.generateMipmaps=!1}else ke?(tt&&n.texStorage2D(t.TEXTURE_2D,pe,De,se.width,se.height),I&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,se.width,se.height,ge,Pe,se.data)):n.texImage2D(t.TEXTURE_2D,0,De,se.width,se.height,0,ge,Pe,se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ke&&tt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,pe,De,Ge[0].width,Ge[0].height,se.depth);for(let j=0,Z=Ge.length;j<Z;j++)if(ve=Ge[j],w.format!==Bn)if(ge!==null)if(ke){if(I)if(w.layerUpdates.size>0){const fe=dm(ve.width,ve.height,w.format,w.type);for(const he of w.layerUpdates){const He=ve.data.subarray(he*fe/ve.data.BYTES_PER_ELEMENT,(he+1)*fe/ve.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,he,ve.width,ve.height,1,ge,He,0,0)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,0,ve.width,ve.height,se.depth,ge,ve.data,0,0)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,j,De,ve.width,ve.height,se.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?I&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,0,ve.width,ve.height,se.depth,ge,Pe,ve.data):n.texImage3D(t.TEXTURE_2D_ARRAY,j,De,ve.width,ve.height,se.depth,0,ge,Pe,ve.data)}else{ke&&tt&&n.texStorage2D(t.TEXTURE_2D,pe,De,Ge[0].width,Ge[0].height);for(let j=0,Z=Ge.length;j<Z;j++)ve=Ge[j],w.format!==Bn?ge!==null?ke?I&&n.compressedTexSubImage2D(t.TEXTURE_2D,j,0,0,ve.width,ve.height,ge,ve.data):n.compressedTexImage2D(t.TEXTURE_2D,j,De,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?I&&n.texSubImage2D(t.TEXTURE_2D,j,0,0,ve.width,ve.height,ge,Pe,ve.data):n.texImage2D(t.TEXTURE_2D,j,De,ve.width,ve.height,0,ge,Pe,ve.data)}else if(w.isDataArrayTexture)if(ke){if(tt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,pe,De,se.width,se.height,se.depth),I)if(w.layerUpdates.size>0){const j=dm(se.width,se.height,w.format,w.type);for(const Z of w.layerUpdates){const fe=se.data.subarray(Z*j/se.data.BYTES_PER_ELEMENT,(Z+1)*j/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Z,se.width,se.height,1,ge,Pe,fe)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ge,Pe,se.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,De,se.width,se.height,se.depth,0,ge,Pe,se.data);else if(w.isData3DTexture)ke?(tt&&n.texStorage3D(t.TEXTURE_3D,pe,De,se.width,se.height,se.depth),I&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ge,Pe,se.data)):n.texImage3D(t.TEXTURE_3D,0,De,se.width,se.height,se.depth,0,ge,Pe,se.data);else if(w.isFramebufferTexture){if(tt)if(ke)n.texStorage2D(t.TEXTURE_2D,pe,De,se.width,se.height);else{let j=se.width,Z=se.height;for(let fe=0;fe<pe;fe++)n.texImage2D(t.TEXTURE_2D,fe,De,j,Z,0,ge,Pe,null),j>>=1,Z>>=1}}else if(Ge.length>0){if(ke&&tt){const j=Ne(Ge[0]);n.texStorage2D(t.TEXTURE_2D,pe,De,j.width,j.height)}for(let j=0,Z=Ge.length;j<Z;j++)ve=Ge[j],ke?I&&n.texSubImage2D(t.TEXTURE_2D,j,0,0,ge,Pe,ve):n.texImage2D(t.TEXTURE_2D,j,De,ge,Pe,ve);w.generateMipmaps=!1}else if(ke){if(tt){const j=Ne(se);n.texStorage2D(t.TEXTURE_2D,pe,De,j.width,j.height)}I&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ge,Pe,se)}else n.texImage2D(t.TEXTURE_2D,0,De,ge,Pe,se);g(w)&&d(te),Te.__version=J.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function $(R,w,V){if(w.image.length!==6)return;const te=Ee(R,w),ne=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+V);const J=i.get(ne);if(ne.version!==J.__version||te===!0){n.activeTexture(t.TEXTURE0+V);const Te=et.getPrimaries(et.workingColorSpace),ue=w.colorSpace===Li?null:et.getPrimaries(w.colorSpace),xe=w.colorSpace===Li||Te===ue?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Ve=w.isCompressedTexture||w.image[0].isCompressedTexture,se=w.image[0]&&w.image[0].isDataTexture,ge=[];for(let Z=0;Z<6;Z++)!Ve&&!se?ge[Z]=M(w.image[Z],!0,r.maxCubemapSize):ge[Z]=se?w.image[Z].image:w.image[Z],ge[Z]=Ke(w,ge[Z]);const Pe=ge[0],De=s.convert(w.format,w.colorSpace),ve=s.convert(w.type),Ge=y(w.internalFormat,De,ve,w.colorSpace),ke=w.isVideoTexture!==!0,tt=J.__version===void 0||te===!0,I=ne.dataReady;let pe=S(w,Pe);oe(t.TEXTURE_CUBE_MAP,w);let j;if(Ve){ke&&tt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,pe,Ge,Pe.width,Pe.height);for(let Z=0;Z<6;Z++){j=ge[Z].mipmaps;for(let fe=0;fe<j.length;fe++){const he=j[fe];w.format!==Bn?De!==null?ke?I&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,0,0,he.width,he.height,De,he.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,Ge,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,0,0,he.width,he.height,De,ve,he.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,Ge,he.width,he.height,0,De,ve,he.data)}}}else{if(j=w.mipmaps,ke&&tt){j.length>0&&pe++;const Z=Ne(ge[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,pe,Ge,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(se){ke?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ge[Z].width,ge[Z].height,De,ve,ge[Z].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ge,ge[Z].width,ge[Z].height,0,De,ve,ge[Z].data);for(let fe=0;fe<j.length;fe++){const He=j[fe].image[Z].image;ke?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,0,0,He.width,He.height,De,ve,He.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,Ge,He.width,He.height,0,De,ve,He.data)}}else{ke?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,De,ve,ge[Z]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ge,De,ve,ge[Z]);for(let fe=0;fe<j.length;fe++){const he=j[fe];ke?I&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,0,0,De,ve,he.image[Z]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,Ge,De,ve,he.image[Z])}}}g(w)&&d(t.TEXTURE_CUBE_MAP),J.__version=ne.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ie(R,w,V,te,ne,J){const Te=s.convert(V.format,V.colorSpace),ue=s.convert(V.type),xe=y(V.internalFormat,Te,ue,V.colorSpace);if(!i.get(w).__hasExternalTextures){const se=Math.max(1,w.width>>J),ge=Math.max(1,w.height>>J);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,J,xe,se,ge,w.depth,0,Te,ue,null):n.texImage2D(ne,J,xe,se,ge,0,Te,ue,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),Xe(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,ne,i.get(V).__webglTexture,0,je(w)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,ne,i.get(V).__webglTexture,J),n.bindFramebuffer(t.FRAMEBUFFER,null)}function le(R,w,V){if(t.bindRenderbuffer(t.RENDERBUFFER,R),w.depthBuffer){const te=w.depthTexture,ne=te&&te.isDepthTexture?te.type:null,J=m(w.stencilBuffer,ne),Te=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=je(w);Xe(w)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ue,J,w.width,w.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,ue,J,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,J,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Te,t.RENDERBUFFER,R)}else{const te=w.textures;for(let ne=0;ne<te.length;ne++){const J=te[ne],Te=s.convert(J.format,J.colorSpace),ue=s.convert(J.type),xe=y(J.internalFormat,Te,ue,J.colorSpace),Ve=je(w);V&&Xe(w)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ve,xe,w.width,w.height):Xe(w)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ve,xe,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,xe,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function de(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);const te=i.get(w.depthTexture).__webglTexture,ne=je(w);if(w.depthTexture.format===ms)Xe(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,te,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,te,0);else if(w.depthTexture.format===bs)Xe(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,te,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ie(R){const w=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const te=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){const ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",ne)};te.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=te}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");de(w.__webglFramebuffer,R)}else if(V){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=t.createRenderbuffer(),le(w.__webglDepthbuffer[te],R,!1);else{const ne=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,J)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),le(w.__webglDepthbuffer,R,!1);else{const te=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ne),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,ne)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Re(R,w,V){const te=i.get(R);w!==void 0&&ie(te.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),V!==void 0&&Ie(R)}function Q(R){const w=R.texture,V=i.get(R),te=i.get(w);R.addEventListener("dispose",A);const ne=R.textures,J=R.isWebGLCubeRenderTarget===!0,Te=ne.length>1;if(Te||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=w.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ue]=[];for(let xe=0;xe<w.mipmaps.length;xe++)V.__webglFramebuffer[ue][xe]=t.createFramebuffer()}else V.__webglFramebuffer[ue]=t.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ue=0;ue<w.mipmaps.length;ue++)V.__webglFramebuffer[ue]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(Te)for(let ue=0,xe=ne.length;ue<xe;ue++){const Ve=i.get(ne[ue]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=t.createTexture(),o.memory.textures++)}if(R.samples>0&&Xe(R)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){const xe=ne[ue];V.__webglColorRenderbuffer[ue]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[ue]);const Ve=s.convert(xe.format,xe.colorSpace),se=s.convert(xe.type),ge=y(xe.internalFormat,Ve,se,xe.colorSpace,R.isXRRenderTarget===!0),Pe=je(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,Pe,ge,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,V.__webglColorRenderbuffer[ue])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),le(V.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(J){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),oe(t.TEXTURE_CUBE_MAP,w);for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)ie(V.__webglFramebuffer[ue][xe],R,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe);else ie(V.__webglFramebuffer[ue],R,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(w)&&d(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Te){for(let ue=0,xe=ne.length;ue<xe;ue++){const Ve=ne[ue],se=i.get(Ve);n.bindTexture(t.TEXTURE_2D,se.__webglTexture),oe(t.TEXTURE_2D,Ve),ie(V.__webglFramebuffer,R,Ve,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,0),g(Ve)&&d(t.TEXTURE_2D)}n.unbindTexture()}else{let ue=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ue,te.__webglTexture),oe(ue,w),w.mipmaps&&w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)ie(V.__webglFramebuffer[xe],R,w,t.COLOR_ATTACHMENT0,ue,xe);else ie(V.__webglFramebuffer,R,w,t.COLOR_ATTACHMENT0,ue,0);g(w)&&d(ue),n.unbindTexture()}R.depthBuffer&&Ie(R)}function Se(R){const w=R.textures;for(let V=0,te=w.length;V<te;V++){const ne=w[V];if(g(ne)){const J=R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,Te=i.get(ne).__webglTexture;n.bindTexture(J,Te),d(J),n.unbindTexture()}}}const _e=[],L=[];function Wt(R){if(R.samples>0){if(Xe(R)===!1){const w=R.textures,V=R.width,te=R.height;let ne=t.COLOR_BUFFER_BIT;const J=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Te=i.get(R),ue=w.length>1;if(ue)for(let xe=0;xe<w.length;xe++)n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let xe=0;xe<w.length;xe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),ue){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);const Ve=i.get(w[xe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ve,0)}t.blitFramebuffer(0,0,V,te,0,0,V,te,ne,t.NEAREST),c===!0&&(_e.length=0,L.length=0,_e.push(t.COLOR_ATTACHMENT0+xe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(_e.push(J),L.push(J),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,L)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ue)for(let xe=0;xe<w.length;xe++){n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);const Ve=i.get(w[xe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,Ve,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const w=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function je(R){return Math.min(r.maxSamples,R.samples)}function Xe(R){const w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Le(R){const w=o.render.frame;f.get(R)!==w&&(f.set(R,w),R.update())}function Ke(R,w){const V=R.colorSpace,te=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Ji&&V!==Li&&(et.getTransfer(V)===ut?(te!==Bn||ne!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=k,this.resetTextureUnits=E,this.setTexture2D=W,this.setTexture2DArray=K,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=Re,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Xe}function Z2(t,e){function n(i,r=Li){let s;const o=et.getTransfer(r);if(i===vi)return t.UNSIGNED_BYTE;if(i===jf)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Hf)return t.UNSIGNED_SHORT_5_5_5_1;if(i===k0)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===N0)return t.BYTE;if(i===U0)return t.SHORT;if(i===Do)return t.UNSIGNED_SHORT;if(i===Of)return t.INT;if(i===Ar)return t.UNSIGNED_INT;if(i===di)return t.FLOAT;if(i===zo)return t.HALF_FLOAT;if(i===z0)return t.ALPHA;if(i===B0)return t.RGB;if(i===Bn)return t.RGBA;if(i===O0)return t.LUMINANCE;if(i===j0)return t.LUMINANCE_ALPHA;if(i===ms)return t.DEPTH_COMPONENT;if(i===bs)return t.DEPTH_STENCIL;if(i===H0)return t.RED;if(i===Vf)return t.RED_INTEGER;if(i===V0)return t.RG;if(i===Gf)return t.RG_INTEGER;if(i===Wf)return t.RGBA_INTEGER;if(i===Ga||i===Wa||i===Xa||i===qa)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pd||i===md||i===gd||i===xd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===pd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===md)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vd||i===yd||i===_d)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vd||i===yd)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_d)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sd||i===Md||i===Ed||i===wd||i===Td||i===Cd||i===Ad||i===bd||i===Rd||i===Pd||i===Dd||i===Ld||i===Fd||i===Id)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sd)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Md)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ed)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wd)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Td)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cd)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ad)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bd)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rd)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pd)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dd)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ld)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fd)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Id)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ya||i===Nd||i===Ud)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ya)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ud)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===G0||i===kd||i===zd||i===Bd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ya)return s.COMPRESSED_RED_RGTC1_EXT;if(i===kd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class Q2 extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class no extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const J2={type:"move"};class ru{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new no,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new no,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new no,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const l=this._targetRay,c=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const g=n.getJointPose(M,i),d=this._getHandJoint(u,M);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],h=f.position.distanceTo(p.position),x=.02,_=.005;u.inputState.pinching&&h>x+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=x-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(J2)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new no;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tw=`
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

}`;class nw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new ln,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Yi({vertexShader:ew,fragmentShader:tw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new dt(new Vo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iw extends Fs{constructor(e,n){super();const i=this;let r=null,s=1,o=null,l="local-floor",c=1,u=null,f=null,p=null,h=null,x=null,_=null;const M=new nw,g=n.getContextAttributes();let d=null,y=null;const m=[],S=[],P=new $e;let A=null;const C=new tn;C.layers.enable(1),C.viewport=new ot;const b=new tn;b.layers.enable(2),b.viewport=new ot;const B=[C,b],v=new Q2;v.layers.enable(1),v.layers.enable(2);let E=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=m[$];return ie===void 0&&(ie=new ru,m[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=m[$];return ie===void 0&&(ie=new ru,m[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=m[$];return ie===void 0&&(ie=new ru,m[$]=ie),ie.getHandSpace()};function F($){const ie=S.indexOf($.inputSource);if(ie===-1)return;const le=m[ie];le!==void 0&&(le.update($.inputSource,$.frame,u||o),le.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",K);for(let $=0;$<m.length;$++){const ie=S[$];ie!==null&&(S[$]=null,m[$].disconnect(ie))}E=null,k=null,M.reset(),e.setRenderTarget(d),x=null,h=null,p=null,r=null,y=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",W),r.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await n.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){const ie={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,n,ie),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),y=new br(x.framebufferWidth,x.framebufferHeight,{format:Bn,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ie=null,le=null,de=null;g.depth&&(de=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ie=g.stencil?bs:ms,le=g.stencil?As:Ar);const Ie={colorFormat:n.RGBA8,depthFormat:de,scaleFactor:s};p=new XRWebGLBinding(r,n),h=p.createProjectionLayer(Ie),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new br(h.textureWidth,h.textureHeight,{format:Bn,type:vi,depthTexture:new sx(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(l),Oe.setContext(r),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function K($){for(let ie=0;ie<$.removed.length;ie++){const le=$.removed[ie],de=S.indexOf(le);de>=0&&(S[de]=null,m[de].disconnect(le))}for(let ie=0;ie<$.added.length;ie++){const le=$.added[ie];let de=S.indexOf(le);if(de===-1){for(let Re=0;Re<m.length;Re++)if(Re>=S.length){S.push(le),de=Re;break}else if(S[Re]===null){S[Re]=le,de=Re;break}if(de===-1)break}const Ie=m[de];Ie&&Ie.connect(le)}}const H=new O,z=new O;function D($,ie,le){H.setFromMatrixPosition(ie.matrixWorld),z.setFromMatrixPosition(le.matrixWorld);const de=H.distanceTo(z),Ie=ie.projectionMatrix.elements,Re=le.projectionMatrix.elements,Q=Ie[14]/(Ie[10]-1),Se=Ie[14]/(Ie[10]+1),_e=(Ie[9]+1)/Ie[5],L=(Ie[9]-1)/Ie[5],Wt=(Ie[8]-1)/Ie[0],je=(Re[8]+1)/Re[0],Xe=Q*Wt,Le=Q*je,Ke=de/(-Wt+je),Ne=Ke*-Wt;if(ie.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ne),$.translateZ(Ke),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ie[10]===-1)$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const R=Q+Ke,w=Se+Ke,V=Xe-Ne,te=Le+(de-Ne),ne=_e*Se/w*R,J=L*Se/w*R;$.projectionMatrix.makePerspective(V,te,ne,J,R,w),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Y($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ie=$.near,le=$.far;M.texture!==null&&(M.depthNear>0&&(ie=M.depthNear),M.depthFar>0&&(le=M.depthFar)),v.near=b.near=C.near=ie,v.far=b.far=C.far=le,(E!==v.near||k!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,k=v.far);const de=$.parent,Ie=v.cameras;Y(v,de);for(let Re=0;Re<Ie.length;Re++)Y(Ie[Re],de);Ie.length===2?D(v,C,b):v.projectionMatrix.copy(C.projectionMatrix),ee($,v,de)};function ee($,ie,le){le===null?$.matrix.copy(ie.matrixWorld):($.matrix.copy(le.matrixWorld),$.matrix.invert(),$.matrix.multiply(ie.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Cl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&x===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=$)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(v)};let oe=null;function Ee($,ie){if(f=ie.getViewerPose(u||o),_=ie,f!==null){const le=f.views;x!==null&&(e.setRenderTargetFramebuffer(y,x.framebuffer),e.setRenderTarget(y));let de=!1;le.length!==v.cameras.length&&(v.cameras.length=0,de=!0);for(let Re=0;Re<le.length;Re++){const Q=le[Re];let Se=null;if(x!==null)Se=x.getViewport(Q);else{const L=p.getViewSubImage(h,Q);Se=L.viewport,Re===0&&(e.setRenderTargetTextures(y,L.colorTexture,h.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(y))}let _e=B[Re];_e===void 0&&(_e=new tn,_e.layers.enable(Re),_e.viewport=new ot,B[Re]=_e),_e.matrix.fromArray(Q.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Q.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Se.x,Se.y,Se.width,Se.height),Re===0&&(v.matrix.copy(_e.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),de===!0&&v.cameras.push(_e)}const Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){const Re=p.getDepthInformation(le[0]);Re&&Re.isValid&&Re.texture&&M.init(e,Re,r.renderState)}}for(let le=0;le<m.length;le++){const de=S[le],Ie=m[le];de!==null&&Ie!==void 0&&Ie.update(de,ie,u||o)}oe&&oe($,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),_=null}const Oe=new ix;Oe.setAnimationLoop(Ee),this.setAnimationLoop=function($){oe=$},this.dispose=function(){}}}const ar=new Qn,rw=new gt;function sw(t,e){function n(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,ex(t)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,y,m,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),p(g,d)):d.isMeshPhongMaterial?(s(g,d),f(g,d)):d.isMeshStandardMaterial?(s(g,d),h(g,d),d.isMeshPhysicalMaterial&&x(g,d,S)):d.isMeshMatcapMaterial?(s(g,d),_(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),M(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&l(g,d)):d.isPointsMaterial?c(g,d,y,m):d.isSpriteMaterial?u(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,n(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===an&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,n(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===an&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,n(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,n(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const y=e.get(d),m=y.envMap,S=y.envMapRotation;m&&(g.envMap.value=m,ar.copy(S),ar.x*=-1,ar.y*=-1,ar.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),g.envMapRotation.value.setFromMatrix4(rw.makeRotationFromEuler(ar)),g.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform))}function l(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,y,m){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*y,g.scale.value=m*.5,d.map&&(g.map.value=d.map,n(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function f(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function p(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function h(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function x(g,d,y){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===an&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){const y=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ow(t,e,n,i){let r={},s={},o=[];const l=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,m){const S=m.program;i.uniformBlockBinding(y,S)}function u(y,m){let S=r[y.id];S===void 0&&(_(y),S=f(y),r[y.id]=S,y.addEventListener("dispose",g));const P=m.program;i.updateUBOMapping(y,P);const A=e.render.frame;s[y.id]!==A&&(h(y),s[y.id]=A)}function f(y){const m=p();y.__bindingPointIndex=m;const S=t.createBuffer(),P=y.__size,A=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,P,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,m,S),S}function p(){for(let y=0;y<l;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const m=r[y.id],S=y.uniforms,P=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,m);for(let A=0,C=S.length;A<C;A++){const b=Array.isArray(S[A])?S[A]:[S[A]];for(let B=0,v=b.length;B<v;B++){const E=b[B];if(x(E,A,B,P)===!0){const k=E.__offset,F=Array.isArray(E.value)?E.value:[E.value];let W=0;for(let K=0;K<F.length;K++){const H=F[K],z=M(H);typeof H=="number"||typeof H=="boolean"?(E.__data[0]=H,t.bufferSubData(t.UNIFORM_BUFFER,k+W,E.__data)):H.isMatrix3?(E.__data[0]=H.elements[0],E.__data[1]=H.elements[1],E.__data[2]=H.elements[2],E.__data[3]=0,E.__data[4]=H.elements[3],E.__data[5]=H.elements[4],E.__data[6]=H.elements[5],E.__data[7]=0,E.__data[8]=H.elements[6],E.__data[9]=H.elements[7],E.__data[10]=H.elements[8],E.__data[11]=0):(H.toArray(E.__data,W),W+=z.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,k,E.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(y,m,S,P){const A=y.value,C=m+"_"+S;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{const b=P[C];if(typeof A=="number"||typeof A=="boolean"){if(b!==A)return P[C]=A,!0}else if(b.equals(A)===!1)return b.copy(A),!0}return!1}function _(y){const m=y.uniforms;let S=0;const P=16;for(let C=0,b=m.length;C<b;C++){const B=Array.isArray(m[C])?m[C]:[m[C]];for(let v=0,E=B.length;v<E;v++){const k=B[v],F=Array.isArray(k.value)?k.value:[k.value];for(let W=0,K=F.length;W<K;W++){const H=F[W],z=M(H),D=S%P,Y=D%z.boundary,ee=D+Y;S+=Y,ee!==0&&P-ee<z.storage&&(S+=P-ee),k.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=S,S+=z.storage}}}const A=S%P;return A>0&&(S+=P-A),y.__size=S,y.__cache={},this}function M(y){const m={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(m.boundary=4,m.storage=4):y.isVector2?(m.boundary=8,m.storage=8):y.isVector3||y.isColor?(m.boundary=16,m.storage=12):y.isVector4?(m.boundary=16,m.storage=16):y.isMatrix3?(m.boundary=48,m.storage=48):y.isMatrix4?(m.boundary=64,m.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),m}function g(y){const m=y.target;m.removeEventListener("dispose",g);const S=o.indexOf(m.__bindingPointIndex);o.splice(S,1),t.deleteBuffer(r[m.id]),delete r[m.id],delete s[m.id]}function d(){for(const y in r)t.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:u,dispose:d}}class aw{constructor(e={}){const{canvas:n=q_(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const x=new Uint32Array(4),_=new Int32Array(4);let M=null,g=null;const d=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wn,this.toneMapping=Gi,this.toneMappingExposure=1;const m=this;let S=!1,P=0,A=0,C=null,b=-1,B=null;const v=new ot,E=new ot;let k=null;const F=new qe(0);let W=0,K=n.width,H=n.height,z=1,D=null,Y=null;const ee=new ot(0,0,K,H),oe=new ot(0,0,K,H);let Ee=!1;const Oe=new Yf;let $=!1,ie=!1;const le=new gt,de=new gt,Ie=new O,Re=new ot,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function _e(){return C===null?z:1}let L=i;function Wt(T,N){return n.getContext(T,N)}try{const T={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Bf}`),n.addEventListener("webglcontextlost",Z,!1),n.addEventListener("webglcontextrestored",fe,!1),n.addEventListener("webglcontextcreationerror",he,!1),L===null){const N="webgl2";if(L=Wt(N,T),L===null)throw Wt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let je,Xe,Le,Ke,Ne,R,w,V,te,ne,J,Te,ue,xe,Ve,se,ge,Pe,De,ve,Ge,ke,tt,I;function pe(){je=new fE(L),je.init(),ke=new Z2(L,je),Xe=new oE(L,je,e,ke),Le=new Y2(L),Xe.reverseDepthBuffer&&Le.buffers.depth.setReversed(!0),Ke=new mE(L),Ne=new F2,R=new K2(L,je,Le,Ne,Xe,ke,Ke),w=new lE(m),V=new dE(m),te=new M1(L),tt=new rE(L,te),ne=new hE(L,te,Ke,tt),J=new xE(L,ne,te,Ke),De=new gE(L,Xe,R),se=new aE(Ne),Te=new L2(m,w,V,je,Xe,tt,se),ue=new sw(m,Ne),xe=new N2,Ve=new j2(je),Pe=new iE(m,w,V,Le,J,h,c),ge=new X2(m,J,Xe),I=new ow(L,Ke,Xe,Le),ve=new sE(L,je,Ke),Ge=new pE(L,je,Ke),Ke.programs=Te.programs,m.capabilities=Xe,m.extensions=je,m.properties=Ne,m.renderLists=xe,m.shadowMap=ge,m.state=Le,m.info=Ke}pe();const j=new iw(m,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(K,H,!1))},this.getSize=function(T){return T.set(K,H)},this.setSize=function(T,N,G=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=T,H=N,n.width=Math.floor(T*z),n.height=Math.floor(N*z),G===!0&&(n.style.width=T+"px",n.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(K*z,H*z).floor()},this.setDrawingBufferSize=function(T,N,G){K=T,H=N,z=G,n.width=Math.floor(T*G),n.height=Math.floor(N*G),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(v)},this.getViewport=function(T){return T.copy(ee)},this.setViewport=function(T,N,G,X){T.isVector4?ee.set(T.x,T.y,T.z,T.w):ee.set(T,N,G,X),Le.viewport(v.copy(ee).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(oe)},this.setScissor=function(T,N,G,X){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,N,G,X),Le.scissor(E.copy(oe).multiplyScalar(z).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(T){Le.setScissorTest(Ee=T)},this.setOpaqueSort=function(T){D=T},this.setTransparentSort=function(T){Y=T},this.getClearColor=function(T){return T.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(T=!0,N=!0,G=!0){let X=0;if(T){let U=!1;if(C!==null){const ae=C.texture.format;U=ae===Wf||ae===Gf||ae===Vf}if(U){const ae=C.texture.type,me=ae===vi||ae===Ar||ae===Do||ae===As||ae===jf||ae===Hf,Me=Pe.getClearColor(),we=Pe.getClearAlpha(),Fe=Me.r,Ue=Me.g,Ce=Me.b;me?(x[0]=Fe,x[1]=Ue,x[2]=Ce,x[3]=we,L.clearBufferuiv(L.COLOR,0,x)):(_[0]=Fe,_[1]=Ue,_[2]=Ce,_[3]=we,L.clearBufferiv(L.COLOR,0,_))}else X|=L.COLOR_BUFFER_BIT}N&&(X|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),G&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Z,!1),n.removeEventListener("webglcontextrestored",fe,!1),n.removeEventListener("webglcontextcreationerror",he,!1),xe.dispose(),Ve.dispose(),Ne.dispose(),w.dispose(),V.dispose(),J.dispose(),tt.dispose(),I.dispose(),Te.dispose(),j.dispose(),j.removeEventListener("sessionstart",th),j.removeEventListener("sessionend",nh),tr.stop()};function Z(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const T=Ke.autoReset,N=ge.enabled,G=ge.autoUpdate,X=ge.needsUpdate,U=ge.type;pe(),Ke.autoReset=T,ge.enabled=N,ge.autoUpdate=G,ge.needsUpdate=X,ge.type=U}function he(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function He(T){const N=T.target;N.removeEventListener("dispose",He),vt(N)}function vt(T){Ft(T),Ne.remove(T)}function Ft(T){const N=Ne.get(T).programs;N!==void 0&&(N.forEach(function(G){Te.releaseProgram(G)}),T.isShaderMaterial&&Te.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,G,X,U,ae){N===null&&(N=Q);const me=U.isMesh&&U.matrixWorld.determinant()<0,Me=Cx(T,N,G,X,U);Le.setMaterial(X,me);let we=G.index,Fe=1;if(X.wireframe===!0){if(we=ne.getWireframeAttribute(G),we===void 0)return;Fe=2}const Ue=G.drawRange,Ce=G.attributes.position;let nt=Ue.start*Fe,lt=(Ue.start+Ue.count)*Fe;ae!==null&&(nt=Math.max(nt,ae.start*Fe),lt=Math.min(lt,(ae.start+ae.count)*Fe)),we!==null?(nt=Math.max(nt,0),lt=Math.min(lt,we.count)):Ce!=null&&(nt=Math.max(nt,0),lt=Math.min(lt,Ce.count));const yt=lt-nt;if(yt<0||yt===1/0)return;tt.setup(U,X,Me,G,we);let cn,Qe=ve;if(we!==null&&(cn=te.get(we),Qe=Ge,Qe.setIndex(cn)),U.isMesh)X.wireframe===!0?(Le.setLineWidth(X.wireframeLinewidth*_e()),Qe.setMode(L.LINES)):Qe.setMode(L.TRIANGLES);else if(U.isLine){let Ae=X.linewidth;Ae===void 0&&(Ae=1),Le.setLineWidth(Ae*_e()),U.isLineSegments?Qe.setMode(L.LINES):U.isLineLoop?Qe.setMode(L.LINE_LOOP):Qe.setMode(L.LINE_STRIP)}else U.isPoints?Qe.setMode(L.POINTS):U.isSprite&&Qe.setMode(L.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Qe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))Qe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ae=U._multiDrawStarts,It=U._multiDrawCounts,Je=U._multiDrawCount,Rn=we?te.get(we).bytesPerElement:1,Lr=Ne.get(X).currentProgram.getUniforms();for(let un=0;un<Je;un++)Lr.setValue(L,"_gl_DrawID",un),Qe.render(Ae[un]/Rn,It[un])}else if(U.isInstancedMesh)Qe.renderInstances(nt,yt,U.count);else if(G.isInstancedBufferGeometry){const Ae=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,It=Math.min(G.instanceCount,Ae);Qe.renderInstances(nt,yt,It)}else Qe.render(nt,yt)};function Ze(T,N,G){T.transparent===!0&&T.side===li&&T.forceSinglePass===!1?(T.side=an,T.needsUpdate=!0,qo(T,N,G),T.side=qi,T.needsUpdate=!0,qo(T,N,G),T.side=li):qo(T,N,G)}this.compile=function(T,N,G=null){G===null&&(G=T),g=Ve.get(G),g.init(N),y.push(g),G.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(g.pushLight(U),U.castShadow&&g.pushShadow(U))}),T!==G&&T.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(g.pushLight(U),U.castShadow&&g.pushShadow(U))}),g.setupLights();const X=new Set;return T.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ae=U.material;if(ae)if(Array.isArray(ae))for(let me=0;me<ae.length;me++){const Me=ae[me];Ze(Me,G,U),X.add(Me)}else Ze(ae,G,U),X.add(ae)}),y.pop(),g=null,X},this.compileAsync=function(T,N,G=null){const X=this.compile(T,N,G);return new Promise(U=>{function ae(){if(X.forEach(function(me){Ne.get(me).currentProgram.isReady()&&X.delete(me)}),X.size===0){U(T);return}setTimeout(ae,10)}je.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Zt=null;function Jn(T){Zt&&Zt(T)}function th(){tr.stop()}function nh(){tr.start()}const tr=new ix;tr.setAnimationLoop(Jn),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(T){Zt=T,j.setAnimationLoop(T),T===null?tr.stop():tr.start()},j.addEventListener("sessionstart",th),j.addEventListener("sessionend",nh),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(N),N=j.getCamera()),T.isScene===!0&&T.onBeforeRender(m,T,N,C),g=Ve.get(T,y.length),g.init(N),y.push(g),de.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Oe.setFromProjectionMatrix(de),ie=this.localClippingEnabled,$=se.init(this.clippingPlanes,ie),M=xe.get(T,d.length),M.init(),d.push(M),j.enabled===!0&&j.isPresenting===!0){const ae=m.xr.getDepthSensingMesh();ae!==null&&Kl(ae,N,-1/0,m.sortObjects)}Kl(T,N,0,m.sortObjects),M.finish(),m.sortObjects===!0&&M.sort(D,Y),Se=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Se&&Pe.addToRenderList(M,T),this.info.render.frame++,$===!0&&se.beginShadows();const G=g.state.shadowsArray;ge.render(G,T,N),$===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=M.opaque,U=M.transmissive;if(g.setupLights(),N.isArrayCamera){const ae=N.cameras;if(U.length>0)for(let me=0,Me=ae.length;me<Me;me++){const we=ae[me];rh(X,U,T,we)}Se&&Pe.render(T);for(let me=0,Me=ae.length;me<Me;me++){const we=ae[me];ih(M,T,we,we.viewport)}}else U.length>0&&rh(X,U,T,N),Se&&Pe.render(T),ih(M,T,N);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(m,T,N),tt.resetDefaultState(),b=-1,B=null,y.pop(),y.length>0?(g=y[y.length-1],$===!0&&se.setGlobalState(m.clippingPlanes,g.state.camera)):g=null,d.pop(),d.length>0?M=d[d.length-1]:M=null};function Kl(T,N,G,X){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Oe.intersectsSprite(T)){X&&Re.setFromMatrixPosition(T.matrixWorld).applyMatrix4(de);const me=J.update(T),Me=T.material;Me.visible&&M.push(T,me,Me,G,Re.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Oe.intersectsObject(T))){const me=J.update(T),Me=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Re.copy(T.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Re.copy(me.boundingSphere.center)),Re.applyMatrix4(T.matrixWorld).applyMatrix4(de)),Array.isArray(Me)){const we=me.groups;for(let Fe=0,Ue=we.length;Fe<Ue;Fe++){const Ce=we[Fe],nt=Me[Ce.materialIndex];nt&&nt.visible&&M.push(T,me,nt,G,Re.z,Ce)}}else Me.visible&&M.push(T,me,Me,G,Re.z,null)}}const ae=T.children;for(let me=0,Me=ae.length;me<Me;me++)Kl(ae[me],N,G,X)}function ih(T,N,G,X){const U=T.opaque,ae=T.transmissive,me=T.transparent;g.setupLightsView(G),$===!0&&se.setGlobalState(m.clippingPlanes,G),X&&Le.viewport(v.copy(X)),U.length>0&&Xo(U,N,G),ae.length>0&&Xo(ae,N,G),me.length>0&&Xo(me,N,G),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function rh(T,N,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[X.id]===void 0&&(g.state.transmissionRenderTarget[X.id]=new br(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?zo:vi,minFilter:vr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const ae=g.state.transmissionRenderTarget[X.id],me=X.viewport||v;ae.setSize(me.z,me.w);const Me=m.getRenderTarget();m.setRenderTarget(ae),m.getClearColor(F),W=m.getClearAlpha(),W<1&&m.setClearColor(16777215,.5),m.clear(),Se&&Pe.render(G);const we=m.toneMapping;m.toneMapping=Gi;const Fe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),g.setupLightsView(X),$===!0&&se.setGlobalState(m.clippingPlanes,X),Xo(T,G,X),R.updateMultisampleRenderTarget(ae),R.updateRenderTargetMipmap(ae),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Ce=0,nt=N.length;Ce<nt;Ce++){const lt=N[Ce],yt=lt.object,cn=lt.geometry,Qe=lt.material,Ae=lt.group;if(Qe.side===li&&yt.layers.test(X.layers)){const It=Qe.side;Qe.side=an,Qe.needsUpdate=!0,sh(yt,G,X,cn,Qe,Ae),Qe.side=It,Qe.needsUpdate=!0,Ue=!0}}Ue===!0&&(R.updateMultisampleRenderTarget(ae),R.updateRenderTargetMipmap(ae))}m.setRenderTarget(Me),m.setClearColor(F,W),Fe!==void 0&&(X.viewport=Fe),m.toneMapping=we}function Xo(T,N,G){const X=N.isScene===!0?N.overrideMaterial:null;for(let U=0,ae=T.length;U<ae;U++){const me=T[U],Me=me.object,we=me.geometry,Fe=X===null?me.material:X,Ue=me.group;Me.layers.test(G.layers)&&sh(Me,N,G,we,Fe,Ue)}}function sh(T,N,G,X,U,ae){T.onBeforeRender(m,N,G,X,U,ae),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),U.onBeforeRender(m,N,G,X,T,ae),U.transparent===!0&&U.side===li&&U.forceSinglePass===!1?(U.side=an,U.needsUpdate=!0,m.renderBufferDirect(G,N,X,U,T,ae),U.side=qi,U.needsUpdate=!0,m.renderBufferDirect(G,N,X,U,T,ae),U.side=li):m.renderBufferDirect(G,N,X,U,T,ae),T.onAfterRender(m,N,G,X,U,ae)}function qo(T,N,G){N.isScene!==!0&&(N=Q);const X=Ne.get(T),U=g.state.lights,ae=g.state.shadowsArray,me=U.state.version,Me=Te.getParameters(T,U.state,ae,N,G),we=Te.getProgramCacheKey(Me);let Fe=X.programs;X.environment=T.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(T.isMeshStandardMaterial?V:w).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",He),Fe=new Map,X.programs=Fe);let Ue=Fe.get(we);if(Ue!==void 0){if(X.currentProgram===Ue&&X.lightsStateVersion===me)return ah(T,Me),Ue}else Me.uniforms=Te.getUniforms(T),T.onBeforeCompile(Me,m),Ue=Te.acquireProgram(Me,we),Fe.set(we,Ue),X.uniforms=Me.uniforms;const Ce=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ce.clippingPlanes=se.uniform),ah(T,Me),X.needsLights=bx(T),X.lightsStateVersion=me,X.needsLights&&(Ce.ambientLightColor.value=U.state.ambient,Ce.lightProbe.value=U.state.probe,Ce.directionalLights.value=U.state.directional,Ce.directionalLightShadows.value=U.state.directionalShadow,Ce.spotLights.value=U.state.spot,Ce.spotLightShadows.value=U.state.spotShadow,Ce.rectAreaLights.value=U.state.rectArea,Ce.ltc_1.value=U.state.rectAreaLTC1,Ce.ltc_2.value=U.state.rectAreaLTC2,Ce.pointLights.value=U.state.point,Ce.pointLightShadows.value=U.state.pointShadow,Ce.hemisphereLights.value=U.state.hemi,Ce.directionalShadowMap.value=U.state.directionalShadowMap,Ce.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ce.spotShadowMap.value=U.state.spotShadowMap,Ce.spotLightMatrix.value=U.state.spotLightMatrix,Ce.spotLightMap.value=U.state.spotLightMap,Ce.pointShadowMap.value=U.state.pointShadowMap,Ce.pointShadowMatrix.value=U.state.pointShadowMatrix),X.currentProgram=Ue,X.uniformsList=null,Ue}function oh(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=Ka.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function ah(T,N){const G=Ne.get(T);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Cx(T,N,G,X,U){N.isScene!==!0&&(N=Q),R.resetTextureUnits();const ae=N.fog,me=X.isMeshStandardMaterial?N.environment:null,Me=C===null?m.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ji,we=(X.isMeshStandardMaterial?V:w).get(X.envMap||me),Fe=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ue=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ce=!!G.morphAttributes.position,nt=!!G.morphAttributes.normal,lt=!!G.morphAttributes.color;let yt=Gi;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(yt=m.toneMapping);const cn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qe=cn!==void 0?cn.length:0,Ae=Ne.get(X),It=g.state.lights;if($===!0&&(ie===!0||T!==B)){const yn=T===B&&X.id===b;se.setState(X,T,yn)}let Je=!1;X.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==It.state.version||Ae.outputColorSpace!==Me||U.isBatchedMesh&&Ae.batching===!1||!U.isBatchedMesh&&Ae.batching===!0||U.isBatchedMesh&&Ae.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ae.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ae.instancing===!1||!U.isInstancedMesh&&Ae.instancing===!0||U.isSkinnedMesh&&Ae.skinning===!1||!U.isSkinnedMesh&&Ae.skinning===!0||U.isInstancedMesh&&Ae.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ae.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ae.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ae.instancingMorph===!1&&U.morphTexture!==null||Ae.envMap!==we||X.fog===!0&&Ae.fog!==ae||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==se.numPlanes||Ae.numIntersection!==se.numIntersection)||Ae.vertexAlphas!==Fe||Ae.vertexTangents!==Ue||Ae.morphTargets!==Ce||Ae.morphNormals!==nt||Ae.morphColors!==lt||Ae.toneMapping!==yt||Ae.morphTargetsCount!==Qe)&&(Je=!0):(Je=!0,Ae.__version=X.version);let Rn=Ae.currentProgram;Je===!0&&(Rn=qo(X,N,U));let Lr=!1,un=!1,Zl=!1;const St=Rn.getUniforms(),_i=Ae.uniforms;if(Le.useProgram(Rn.program)&&(Lr=!0,un=!0,Zl=!0),X.id!==b&&(b=X.id,un=!0),Lr||B!==T){Xe.reverseDepthBuffer?(le.copy(T.projectionMatrix),$_(le),K_(le),St.setValue(L,"projectionMatrix",le)):St.setValue(L,"projectionMatrix",T.projectionMatrix),St.setValue(L,"viewMatrix",T.matrixWorldInverse);const yn=St.map.cameraPosition;yn!==void 0&&yn.setValue(L,Ie.setFromMatrixPosition(T.matrixWorld)),Xe.logarithmicDepthBuffer&&St.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&St.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),B!==T&&(B=T,un=!0,Zl=!0)}if(U.isSkinnedMesh){St.setOptional(L,U,"bindMatrix"),St.setOptional(L,U,"bindMatrixInverse");const yn=U.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),St.setValue(L,"boneTexture",yn.boneTexture,R))}U.isBatchedMesh&&(St.setOptional(L,U,"batchingTexture"),St.setValue(L,"batchingTexture",U._matricesTexture,R),St.setOptional(L,U,"batchingIdTexture"),St.setValue(L,"batchingIdTexture",U._indirectTexture,R),St.setOptional(L,U,"batchingColorTexture"),U._colorsTexture!==null&&St.setValue(L,"batchingColorTexture",U._colorsTexture,R));const Ql=G.morphAttributes;if((Ql.position!==void 0||Ql.normal!==void 0||Ql.color!==void 0)&&De.update(U,G,Rn),(un||Ae.receiveShadow!==U.receiveShadow)&&(Ae.receiveShadow=U.receiveShadow,St.setValue(L,"receiveShadow",U.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(_i.envMap.value=we,_i.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(_i.envMapIntensity.value=N.environmentIntensity),un&&(St.setValue(L,"toneMappingExposure",m.toneMappingExposure),Ae.needsLights&&Ax(_i,Zl),ae&&X.fog===!0&&ue.refreshFogUniforms(_i,ae),ue.refreshMaterialUniforms(_i,X,z,H,g.state.transmissionRenderTarget[T.id]),Ka.upload(L,oh(Ae),_i,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ka.upload(L,oh(Ae),_i,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&St.setValue(L,"center",U.center),St.setValue(L,"modelViewMatrix",U.modelViewMatrix),St.setValue(L,"normalMatrix",U.normalMatrix),St.setValue(L,"modelMatrix",U.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const yn=X.uniformsGroups;for(let Jl=0,Rx=yn.length;Jl<Rx;Jl++){const lh=yn[Jl];I.update(lh,Rn),I.bind(lh,Rn)}}return Rn}function Ax(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function bx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,N,G){Ne.get(T.texture).__webglTexture=N,Ne.get(T.depthTexture).__webglTexture=G;const X=Ne.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){const G=Ne.get(T);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,G=0){C=T,P=N,A=G;let X=!0,U=null,ae=!1,me=!1;if(T){const we=Ne.get(T);if(we.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(we.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(we.__hasExternalTextures)R.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ce=T.depthTexture;if(we.__boundDepthTexture!==Ce){if(Ce!==null&&Ne.has(Ce)&&(T.width!==Ce.image.width||T.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(me=!0);const Ue=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ue[N])?U=Ue[N][G]:U=Ue[N],ae=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?U=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Ue)?U=Ue[G]:U=Ue,v.copy(T.viewport),E.copy(T.scissor),k=T.scissorTest}else v.copy(ee).multiplyScalar(z).floor(),E.copy(oe).multiplyScalar(z).floor(),k=Ee;if(Le.bindFramebuffer(L.FRAMEBUFFER,U)&&X&&Le.drawBuffers(T,U),Le.viewport(v),Le.scissor(E),Le.setScissorTest(k),ae){const we=Ne.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,we.__webglTexture,G)}else if(me){const we=Ne.get(T.texture),Fe=N||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.__webglTexture,G||0,Fe)}b=-1},this.readRenderTargetPixels=function(T,N,G,X,U,ae,me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me){Le.bindFramebuffer(L.FRAMEBUFFER,Me);try{const we=T.texture,Fe=we.format,Ue=we.type;if(!Xe.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-X&&G>=0&&G<=T.height-U&&L.readPixels(N,G,X,U,ke.convert(Fe),ke.convert(Ue),ae)}finally{const we=C!==null?Ne.get(C).__webglFramebuffer:null;Le.bindFramebuffer(L.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(T,N,G,X,U,ae,me){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me){const we=T.texture,Fe=we.format,Ue=we.type;if(!Xe.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-X&&G>=0&&G<=T.height-U){Le.bindFramebuffer(L.FRAMEBUFFER,Me);const Ce=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ce),L.bufferData(L.PIXEL_PACK_BUFFER,ae.byteLength,L.STREAM_READ),L.readPixels(N,G,X,U,ke.convert(Fe),ke.convert(Ue),0);const nt=C!==null?Ne.get(C).__webglFramebuffer:null;Le.bindFramebuffer(L.FRAMEBUFFER,nt);const lt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Y_(L,lt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ce),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ae),L.deleteBuffer(Ce),L.deleteSync(lt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,G=0){T.isTexture!==!0&&($a("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);const X=Math.pow(2,-G),U=Math.floor(T.image.width*X),ae=Math.floor(T.image.height*X),me=N!==null?N.x:0,Me=N!==null?N.y:0;R.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,me,Me,U,ae),Le.unbindTexture()},this.copyTextureToTexture=function(T,N,G=null,X=null,U=0){T.isTexture!==!0&&($a("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],N=arguments[2],U=arguments[3]||0,G=null);let ae,me,Me,we,Fe,Ue;G!==null?(ae=G.max.x-G.min.x,me=G.max.y-G.min.y,Me=G.min.x,we=G.min.y):(ae=T.image.width,me=T.image.height,Me=0,we=0),X!==null?(Fe=X.x,Ue=X.y):(Fe=0,Ue=0);const Ce=ke.convert(N.format),nt=ke.convert(N.type);R.setTexture2D(N,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const lt=L.getParameter(L.UNPACK_ROW_LENGTH),yt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),cn=L.getParameter(L.UNPACK_SKIP_PIXELS),Qe=L.getParameter(L.UNPACK_SKIP_ROWS),Ae=L.getParameter(L.UNPACK_SKIP_IMAGES),It=T.isCompressedTexture?T.mipmaps[U]:T.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,It.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,It.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Me),L.pixelStorei(L.UNPACK_SKIP_ROWS,we),T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,U,Fe,Ue,ae,me,Ce,nt,It.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,U,Fe,Ue,It.width,It.height,Ce,It.data):L.texSubImage2D(L.TEXTURE_2D,U,Fe,Ue,ae,me,Ce,nt,It),L.pixelStorei(L.UNPACK_ROW_LENGTH,lt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,cn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ae),U===0&&N.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Le.unbindTexture()},this.copyTextureToTexture3D=function(T,N,G=null,X=null,U=0){T.isTexture!==!0&&($a("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,X=arguments[1]||null,T=arguments[2],N=arguments[3],U=arguments[4]||0);let ae,me,Me,we,Fe,Ue,Ce,nt,lt;const yt=T.isCompressedTexture?T.mipmaps[U]:T.image;G!==null?(ae=G.max.x-G.min.x,me=G.max.y-G.min.y,Me=G.max.z-G.min.z,we=G.min.x,Fe=G.min.y,Ue=G.min.z):(ae=yt.width,me=yt.height,Me=yt.depth,we=0,Fe=0,Ue=0),X!==null?(Ce=X.x,nt=X.y,lt=X.z):(Ce=0,nt=0,lt=0);const cn=ke.convert(N.format),Qe=ke.convert(N.type);let Ae;if(N.isData3DTexture)R.setTexture3D(N,0),Ae=L.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)R.setTexture2DArray(N,0),Ae=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const It=L.getParameter(L.UNPACK_ROW_LENGTH),Je=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Rn=L.getParameter(L.UNPACK_SKIP_PIXELS),Lr=L.getParameter(L.UNPACK_SKIP_ROWS),un=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,yt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,we),L.pixelStorei(L.UNPACK_SKIP_ROWS,Fe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ue),T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Ae,U,Ce,nt,lt,ae,me,Me,cn,Qe,yt.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Ae,U,Ce,nt,lt,ae,me,Me,cn,yt.data):L.texSubImage3D(Ae,U,Ce,nt,lt,ae,me,Me,cn,Qe,yt),L.pixelStorei(L.UNPACK_ROW_LENGTH,It),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Je),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Lr),L.pixelStorei(L.UNPACK_SKIP_IMAGES,un),U===0&&N.generateMipmaps&&L.generateMipmap(Ae),Le.unbindTexture()},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Le.unbindTexture()},this.resetState=function(){P=0,A=0,C=null,Le.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===Xf?"display-p3":"srgb",n.unpackColorSpace=et.workingColorSpace===Xl?"display-p3":"srgb"}}class Kf{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=n}clone(){return new Kf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class lw extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Lo extends er{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:c};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],p=[],h=[],x=[];let _=0;const M=[],g=i/2;let d=0;y(),o===!1&&(e>0&&m(!0),n>0&&m(!1)),this.setIndex(f),this.setAttribute("position",new Zn(p,3)),this.setAttribute("normal",new Zn(h,3)),this.setAttribute("uv",new Zn(x,2));function y(){const S=new O,P=new O;let A=0;const C=(n-e)/i;for(let b=0;b<=s;b++){const B=[],v=b/s,E=v*(n-e)+e;for(let k=0;k<=r;k++){const F=k/r,W=F*c+l,K=Math.sin(W),H=Math.cos(W);P.x=E*K,P.y=-v*i+g,P.z=E*H,p.push(P.x,P.y,P.z),S.set(K,C,H).normalize(),h.push(S.x,S.y,S.z),x.push(F,1-v),B.push(_++)}M.push(B)}for(let b=0;b<r;b++)for(let B=0;B<s;B++){const v=M[B][b],E=M[B+1][b],k=M[B+1][b+1],F=M[B][b+1];e>0&&(f.push(v,E,F),A+=3),n>0&&(f.push(E,k,F),A+=3)}u.addGroup(d,A,0),d+=A}function m(S){const P=_,A=new $e,C=new O;let b=0;const B=S===!0?e:n,v=S===!0?1:-1;for(let k=1;k<=r;k++)p.push(0,g*v,0),h.push(0,v,0),x.push(.5,.5),_++;const E=_;for(let k=0;k<=r;k++){const W=k/r*c+l,K=Math.cos(W),H=Math.sin(W);C.x=B*H,C.y=g*v,C.z=B*K,p.push(C.x,C.y,C.z),h.push(0,v,0),A.x=K*.5+.5,A.y=H*.5*v+.5,x.push(A.x,A.y),_++}for(let k=0;k<r;k++){const F=P+k,W=E+k;S===!0?f.push(W,W+1,F):f.push(W+1,W,F),b+=3}u.addGroup(d,b,S===!0?1:2),d+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zf extends Lo{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,l=Math.PI*2){super(0,e,n,i,r,s,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l}}static fromJSON(e){return new Zf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sn extends Ho{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=W0,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yl extends Lt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const su=new gt,fm=new O,hm=new O;class Qf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yf,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;fm.setFromMatrixPosition(e.matrixWorld),n.position.copy(fm),hm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(hm),n.updateMatrixWorld(),su.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(su),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class cw extends Qf{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const n=this.camera,i=Cl*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class pm extends Yl{constructor(e,n,i=0,r=Math.PI/3,s=0,o=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new cw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const mm=new gt,Ks=new O,ou=new O;class uw extends Qf{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $e(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,n=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ks.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ks),ou.copy(i.position),ou.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(ou),i.updateMatrixWorld(),r.makeTranslation(-Ks.x,-Ks.y,-Ks.z),mm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mm)}}class dw extends Yl{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new uw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class fw extends Qf{constructor(){super(new rx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hw extends Yl{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new fw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class pw extends Yl{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class mw{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=gm();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function gm(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bf);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gw=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ux=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw=q.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:o,...l},c)=>q.createElement("svg",{ref:c,...xw,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:ux("lucide",r),...l},[...o.map(([u,f])=>q.createElement(u,f)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=(t,e)=>{const n=q.forwardRef(({className:i,...r},s)=>q.createElement(vw,{ref:s,iconNode:e,className:ux(`lucide-${gw(t)}`,i),...r}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bl=be("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yr=be("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=be("Bell",[["path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",key:"1qo2s2"}],["path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0",key:"qgo35s"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fx=be("BotMessageSquare",[["path",{d:"M12 6V2H8",key:"1155em"}],["path",{d:"m8 18-4 4V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2Z",key:"w2lp3e"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M9 11v2",key:"1ueba0"}],["path",{d:"M15 11v2",key:"i11awn"}],["path",{d:"M20 12h2",key:"1q8mjw"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hx=be("BrainCircuit",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M9 13a4.5 4.5 0 0 0 3-4",key:"10igwf"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M12 13h4",key:"1ku699"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1",key:"105ag5"}],["path",{d:"M12 8h8",key:"1lhi5i"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2",key:"u6izg6"}],["circle",{cx:"16",cy:"13",r:".5",key:"ry7gng"}],["circle",{cx:"18",cy:"3",r:".5",key:"1aiba7"}],["circle",{cx:"20",cy:"21",r:".5",key:"yhc1fs"}],["circle",{cx:"20",cy:"8",r:".5",key:"1e43v0"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const px=be("Briefcase",[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jf=be("Building",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",ry:"2",key:"76otgf"}],["path",{d:"M9 22v-4h6v4",key:"r93iot"}],["path",{d:"M8 6h.01",key:"1dz90k"}],["path",{d:"M16 6h.01",key:"1x0f13"}],["path",{d:"M12 6h.01",key:"1vi96p"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M8 14h.01",key:"6423bh"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mx=be("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yw=be("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _w=be("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jd=be("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw=be("CircleCheckBig",[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $i=be("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xm=be("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gx=be("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mw=be("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew=be("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww=be("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tw=be("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cw=be("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ns=be("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aw=be("FolderKanban",[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",key:"1fr9dc"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M12 10v2",key:"hh53o1"}],["path",{d:"M16 10v6",key:"1d6xys"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xx=be("GitCompare",[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7",key:"1yeb86"}],["path",{d:"M11 18H8a2 2 0 0 1-2-2V9",key:"19pyzm"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vx=be("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yx=be("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bw=be("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rw=be("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _x=be("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pw=be("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sx=be("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eh=be("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dw=be("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lw=be("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fw=be("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iw=be("Repeat",[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nw=be("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Go=be("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uw=be("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=be("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=be("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=be("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wo=be("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow=be("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rr=be("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mx=be("TramFront",[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2",key:"1wxw4b"}],["path",{d:"M4 11h16",key:"mpoxn0"}],["path",{d:"M12 3v8",key:"1h2ygw"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m18 22-2-3",key:"1p0ohu"}],["path",{d:"M8 15h.01",key:"a7atzg"}],["path",{d:"M16 15h.01",key:"rnfrdf"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=be("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Za=be("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hd=be("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wx=be("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=be("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=be("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $l=be("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const as=be("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function Hw({onLoginSuccess:t}){const e=q.useRef(null),[n,i]=q.useState(!1),[r,s]=q.useState(!1),[o,l]=q.useState(!1),[c,u]=q.useState(""),[f,p]=q.useState(""),[h,x]=q.useState("operator@metro.gov"),[_,M]=q.useState("metro123"),[g,d]=q.useState(""),[y,m]=q.useState(""),[S,P]=q.useState("Operations"),A=(b,B)=>{x(b),M("metro123"),P(B),u("")};q.useEffect(()=>{const b=e.current;if(!b)return;const B=new lw;B.background=new qe(396056),B.fog=new Kf(396056,.016);const v=new tn(42,b.clientWidth/b.clientHeight,.1,1e3);v.position.set(13,5,22),v.lookAt(0,2.6,0);const E=new aw({antialias:!0,alpha:!0});E.setSize(b.clientWidth,b.clientHeight),E.setPixelRatio(Math.min(window.devicePixelRatio,2)),E.shadowMap.enabled=!0,E.shadowMap.type=L0,b.appendChild(E.domElement);const k=new pw(1450559,2);B.add(k);const F=new hw(12035573,1.4);F.position.set(8,18,8),F.castShadow=!0,B.add(F);for(let j=-36;j<=36;j+=14){const Z=new dw(16772305,1.1,20);Z.position.set(7.5,8.5,j),B.add(Z);const fe=new Ht(.8,.15,3.5),he=new ho({color:16777215}),He=new dt(fe,he);He.position.set(7.5,9.2,j),B.add(He)}const W=new Ht(14,2,100),K=new Sn({color:1318973,roughness:.65,metalness:.2}),H=new dt(W,K);H.position.set(12.5,0,0),H.receiveShadow=!0,B.add(H);const z=new Ht(.5,.04,100),D=new Sn({color:16096779,roughness:.35,emissive:14251782,emissiveIntensity:.25}),Y=new dt(z,D);Y.position.set(5.7,1.02,0),B.add(Y);for(let j=-32;j<=32;j+=16){const Z=new Lo(.35,.35,9,16),fe=new Sn({color:1780818,metalness:.5,roughness:.3}),he=new dt(Z,fe);he.position.set(11,5.5,j),B.add(he);const He=new Ht(.06,8.5,.06),vt=new ho({color:2606773}),Ft=new dt(He,vt);Ft.position.set(10.6,5.5,j),B.add(Ft)}const ee=new Vo(26,120),oe=new Sn({color:461848,roughness:.95}),Ee=new dt(ee,oe);Ee.rotation.x=-Math.PI/2,Ee.position.set(-2,-.05,0),Ee.receiveShadow=!0,B.add(Ee);const Oe=new Sn({color:9741240,metalness:.95,roughness:.15}),$=new Ht(.16,.25,100),ie=new dt($,Oe);ie.position.set(-1.8,.12,0),B.add(ie);const le=new dt($,Oe);le.position.set(1.8,.12,0),B.add(le);const de=new Ht(.22,.35,100),Ie=new Sn({color:2606773,metalness:.8,emissive:1074525,emissiveIntensity:.4}),Re=new dt(de,Ie);Re.position.set(3.2,.25,0),B.add(Re);const Q=new Ht(4.4,.15,.45),Se=new Sn({color:1383468,roughness:.85});for(let j=-48;j<=48;j+=1.4){const Z=new dt(Q,Se);Z.position.set(0,.02,j),Z.receiveShadow=!0,B.add(Z)}const _e=new no,L=new Ht(3.5,3.1,26),Wt=new Sn({color:659752,metalness:.55,roughness:.2}),je=new dt(L,Wt);je.position.set(0,2.2,0),je.castShadow=!0,_e.add(je);const Xe=new Zf(2.1,4.2,4),Le=new Sn({color:659752,metalness:.6,roughness:.2}),Ke=new dt(Xe,Le);Ke.rotation.x=Math.PI/2,Ke.rotation.y=Math.PI/4,Ke.scale.set(1.15,1,.78),Ke.position.set(0,2.1,14.5),_e.add(Ke);const Ne=new Ht(2.3,1.1,.7),R=new Sn({color:1453130,metalness:.9,roughness:.1,transparent:!0,opacity:.85}),w=new dt(Ne,R);w.position.set(0,2.6,14.6),w.rotation.x=-.2,_e.add(w);const V=new Ht(3.56,.3,27),te=new Sn({color:2606773,emissive:2606773,emissiveIntensity:.6}),ne=new dt(V,te);ne.position.set(0,1.7,1),_e.add(ne);const J=new Ht(3.55,.85,2.1),Te=new Sn({color:16774877,emissive:16770713,emissiveIntensity:.85,roughness:.2});for(let j=-9;j<=9;j+=3.8){const Z=new dt(J,Te);Z.position.set(0,2.5,j),_e.add(Z)}const ue=new Lo(.22,.22,.15,16),xe=new ho({color:16777215}),Ve=new dt(ue,xe);Ve.rotation.x=Math.PI/2,Ve.position.set(-1.05,1.35,15.5),_e.add(Ve);const se=Ve.clone();se.position.x=1.05,_e.add(se);const ge=new pm(16777215,4.5,40,Math.PI/7,.5,1);ge.position.set(-1.05,1.35,15.5),ge.target.position.set(-1.05,0,36),_e.add(ge),_e.add(ge.target);const Pe=new pm(16777215,4.5,40,Math.PI/7,.5,1);Pe.position.set(1.05,1.35,15.5),Pe.target.position.set(1.05,0,36),_e.add(Pe),_e.add(Pe.target),_e.position.set(0,0,-10),B.add(_e);let De=0,ve=0;const Ge=j=>{const Z=b.getBoundingClientRect();De=(j.clientX-Z.left)/Z.width*2-1,ve=-((j.clientY-Z.top)/Z.height*2-1)};window.addEventListener("mousemove",Ge);let ke=new mw,tt;const I=()=>{tt=requestAnimationFrame(I);const j=ke.getElapsedTime(),Z=Math.sin(j*.3)*7-1;_e.position.z+=(Z-_e.position.z)*.04,_e.position.y=Math.sin(j*1.6)*.025,_e.rotation.z=Math.sin(j*.9)*.0025,v.position.x+=(13+De*2-v.position.x)*.05,v.position.y+=(5+ve*1.2-v.position.y)*.05,v.lookAt(_e.position.x*.3,2.4,_e.position.z*.4),E.render(B,v)};I();const pe=()=>{b&&(v.aspect=b.clientWidth/b.clientHeight,v.updateProjectionMatrix(),E.setSize(b.clientWidth,b.clientHeight))};return window.addEventListener("resize",pe),()=>{cancelAnimationFrame(tt),window.removeEventListener("mousemove",Ge),window.removeEventListener("resize",pe),b&&E.domElement&&b.removeChild(E.domElement),E.dispose()}},[]);const C=async b=>{b.preventDefault(),u(""),p(""),l(!0);try{if(r){const B=await rt.forgotPassword(h);p(B.message),l(!1);return}if(n){if(_!==y)throw new Error("Passwords do not match");const B=await rt.register({full_name:g,email:h,password:_,confirm_password:y,department:S});p("Account created successfully!"),setTimeout(()=>{t(B.user)},500)}else{const B=await rt.login(h,_);t(B.user)}}catch(B){u(B.message||"Operation failed. Please check credentials.")}finally{l(!1)}};return a.jsxs("div",{style:{display:"flex",width:"100vw",height:"100vh",background:"#060B18",overflow:"hidden"},children:[a.jsxs("div",{style:{flex:"1.25",height:"100%",position:"relative",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[a.jsx("div",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%"}}),a.jsxs("div",{style:{position:"relative",zIndex:10,padding:"32px 40px",display:"flex",alignItems:"center",gap:14},children:[a.jsx("div",{style:{width:44,height:44,borderRadius:12,background:"linear-gradient(135deg, #27C6B5 0%, #101C35 100%)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 20px rgba(39, 198, 181, 0.45)"},children:a.jsx(Mx,{size:24,color:"#FFFFFF"})}),a.jsxs("div",{children:[a.jsxs("div",{style:{color:"#FFFFFF",fontWeight:800,fontSize:"1.25rem",letterSpacing:"-0.02em",display:"flex",alignItems:"center",gap:8},children:["MetroAI",a.jsx("span",{style:{fontSize:"0.65rem",background:"rgba(39, 198, 181, 0.18)",color:"#27C6B5",padding:"2px 8px",borderRadius:999,border:"1px solid rgba(39,198,181,0.4)",fontWeight:700},children:"ENTERPRISE"})]}),a.jsx("div",{style:{color:"#94A3B8",fontSize:"0.76rem"},children:"Document Summarization & Operational Knowledge Platform"})]})]}),a.jsxs("div",{style:{position:"relative",zIndex:10,padding:"24px 40px",background:"linear-gradient(to top, rgba(6, 11, 24, 0.85) 0%, transparent 100%)",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx("span",{className:"pulse-dot"}),a.jsx("span",{style:{color:"#CBD5E1",fontSize:"0.78rem",fontWeight:600},children:"STATION 4 • CENTRAL JUNCTION • 750V DC THIRD RAIL ACTIVE"})]}),a.jsxs("div",{style:{display:"flex",gap:16,fontSize:"0.74rem",color:"#64748B"},children:[a.jsx("span",{children:"CBTC GoA2 Nominal"}),a.jsx("span",{children:"Headway: 180s"})]})]})]}),a.jsxs("div",{style:{flex:"0.85",maxWidth:520,minWidth:420,height:"100%",backgroundColor:"#0A1128",borderLeft:"1px solid rgba(255, 255, 255, 0.08)",boxShadow:"-10px 0 40px rgba(0, 0, 0, 0.5)",padding:"44px 40px",display:"flex",flexDirection:"column",justifyContent:"center",overflowY:"auto",zIndex:20,color:"#FFFFFF"},children:[a.jsxs("div",{style:{marginBottom:28},children:[a.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:6,color:"#27C6B5",fontSize:"0.74rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:8},children:[a.jsx(Wo,{size:14})," Official Station Portal"]}),a.jsx("h1",{style:{fontSize:"1.6rem",fontWeight:800,color:"#FFFFFF",lineHeight:1.25,margin:"0 0 6px 0"},children:n?"Operator Registration":"Station Controller Login"}),a.jsx("p",{style:{color:"#94A3B8",fontSize:"0.84rem",margin:0},children:"Access verified operational manuals, AI summaries, and memory archives."})]}),!r&&!n&&a.jsxs("div",{style:{marginBottom:22,padding:"12px 14px",borderRadius:10,background:"rgba(255, 255, 255, 0.04)",border:"1px solid rgba(255, 255, 255, 0.08)"},children:[a.jsx("div",{style:{fontSize:"0.7rem",color:"#94A3B8",fontWeight:700,marginBottom:8,textTransform:"uppercase"},children:"One-Click Demo Department Login:"}),a.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[{label:"Operations",email:"operator@metro.gov"},{label:"Engineering",email:"engineer@metro.gov"},{label:"Safety",email:"safety@metro.gov"},{label:"Executive",email:"director@metro.gov"}].map(b=>a.jsx("button",{type:"button",onClick:()=>A(b.email,b.label),style:{fontSize:"0.72rem",background:h===b.email?"#27C6B5":"rgba(255, 255, 255, 0.07)",color:h===b.email?"#0A1128":"#CBD5E1",border:"none",padding:"4px 11px",borderRadius:6,cursor:"pointer",fontWeight:700,transition:"all 0.15s ease"},children:b.label},b.label))})]}),c&&a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"10px 14px",borderRadius:8,background:"rgba(239, 68, 68, 0.18)",border:"1px solid rgba(239, 68, 68, 0.35)",color:"#FCA5A5",fontSize:"0.8rem",marginBottom:16},children:[a.jsx(jd,{size:15})," ",c]}),f&&a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"10px 14px",borderRadius:8,background:"rgba(16, 185, 129, 0.18)",border:"1px solid rgba(16, 185, 129, 0.35)",color:"#6EE7B7",fontSize:"0.8rem",marginBottom:16},children:[a.jsx($i,{size:15})," ",f]}),a.jsxs("form",{onSubmit:C,children:[n&&a.jsxs("div",{style:{marginBottom:14},children:[a.jsx("label",{style:{display:"block",fontSize:"0.76rem",color:"#94A3B8",marginBottom:6,fontWeight:600},children:"Full Name"}),a.jsxs("div",{style:{position:"relative"},children:[a.jsx(Tx,{size:16,color:"#94A3B8",style:{position:"absolute",left:12,top:12}}),a.jsx("input",{type:"text",required:!0,placeholder:"e.g. Vikram Menon",value:g,onChange:b=>d(b.target.value),style:{width:"100%",padding:"10px 12px 10px 38px",borderRadius:8,background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.12)",color:"#FFFFFF",fontSize:"0.86rem",outline:"none"}})]})]}),a.jsxs("div",{style:{marginBottom:14},children:[a.jsx("label",{style:{display:"block",fontSize:"0.76rem",color:"#94A3B8",marginBottom:6,fontWeight:600},children:"Metro Enterprise Email"}),a.jsxs("div",{style:{position:"relative"},children:[a.jsx(eh,{size:16,color:"#94A3B8",style:{position:"absolute",left:12,top:12}}),a.jsx("input",{type:"email",required:!0,placeholder:"name@metro.gov",value:h,onChange:b=>x(b.target.value),style:{width:"100%",padding:"10px 12px 10px 38px",borderRadius:8,background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.12)",color:"#FFFFFF",fontSize:"0.86rem",outline:"none"}})]})]}),!r&&a.jsxs("div",{style:{marginBottom:14},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:6},children:[a.jsx("label",{style:{fontSize:"0.76rem",color:"#94A3B8",fontWeight:600},children:"Password"}),!n&&a.jsx("button",{type:"button",onClick:()=>{s(!0),u("")},style:{background:"none",border:"none",color:"#27C6B5",fontSize:"0.74rem",cursor:"pointer",padding:0},children:"Forgot Password?"})]}),a.jsxs("div",{style:{position:"relative"},children:[a.jsx(Pw,{size:16,color:"#94A3B8",style:{position:"absolute",left:12,top:12}}),a.jsx("input",{type:"password",required:!0,placeholder:"••••••••",value:_,onChange:b=>M(b.target.value),style:{width:"100%",padding:"10px 12px 10px 38px",borderRadius:8,background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.12)",color:"#FFFFFF",fontSize:"0.86rem",outline:"none"}})]})]}),n&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{marginBottom:14},children:[a.jsx("label",{style:{display:"block",fontSize:"0.76rem",color:"#94A3B8",marginBottom:6,fontWeight:600},children:"Confirm Password"}),a.jsxs("div",{style:{position:"relative"},children:[a.jsx(yx,{size:16,color:"#94A3B8",style:{position:"absolute",left:12,top:12}}),a.jsx("input",{type:"password",required:!0,placeholder:"••••••••",value:y,onChange:b=>m(b.target.value),style:{width:"100%",padding:"10px 12px 10px 38px",borderRadius:8,background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.12)",color:"#FFFFFF",fontSize:"0.86rem",outline:"none"}})]})]}),a.jsxs("div",{style:{marginBottom:18},children:[a.jsx("label",{style:{display:"block",fontSize:"0.76rem",color:"#94A3B8",marginBottom:6,fontWeight:600},children:"Department Selection"}),a.jsxs("div",{style:{position:"relative"},children:[a.jsx(Jf,{size:16,color:"#94A3B8",style:{position:"absolute",left:12,top:12}}),a.jsxs("select",{value:S,onChange:b=>P(b.target.value),style:{width:"100%",padding:"10px 12px 10px 38px",borderRadius:8,background:"#101C35",border:"1px solid rgba(255,255,255,0.15)",color:"#FFFFFF",fontSize:"0.86rem",outline:"none"},children:[a.jsx("option",{value:"Operations",children:"Operations"}),a.jsx("option",{value:"Engineering",children:"Engineering"}),a.jsx("option",{value:"Safety & Security",children:"Safety & Security"}),a.jsx("option",{value:"HR & Finance",children:"HR & Finance"}),a.jsx("option",{value:"Management",children:"Management"})]})]})]})]}),a.jsx("button",{type:"submit",disabled:o,style:{width:"100%",padding:"12px",borderRadius:8,background:"linear-gradient(135deg, #27C6B5 0%, #1FB2A2 100%)",color:"#0A1128",fontWeight:800,fontSize:"0.9rem",border:"none",cursor:o?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 4px 16px rgba(39, 198, 181, 0.4)",transition:"all 0.2s ease",marginTop:18},children:o?a.jsx("span",{children:"Authenticating..."}):r?a.jsx("span",{children:"Dispatch Recovery Link"}):n?a.jsxs(a.Fragment,{children:[a.jsx("span",{children:"Create Metro Account"}),a.jsx(yr,{size:17})]}):a.jsxs(a.Fragment,{children:[a.jsx("span",{children:"Sign In to Station Console"}),a.jsx(yr,{size:17})]})})]}),a.jsx("div",{style:{marginTop:24,textAlign:"center",fontSize:"0.8rem",color:"#94A3B8"},children:r?a.jsx("button",{type:"button",onClick:()=>{s(!1),u("")},style:{background:"none",border:"none",color:"#27C6B5",cursor:"pointer",fontWeight:700},children:"← Back to Sign In"}):n?a.jsxs("span",{children:["Already registered?"," ",a.jsx("button",{type:"button",onClick:()=>{i(!1),u("")},style:{background:"none",border:"none",color:"#27C6B5",cursor:"pointer",fontWeight:700},children:"Sign In"})]}):a.jsxs("span",{children:["New personnel?"," ",a.jsx("button",{type:"button",onClick:()=>{i(!0),u("")},style:{background:"none",border:"none",color:"#27C6B5",cursor:"pointer",fontWeight:700},children:"Create Account"})]})})]})]})}const Vd=[{id:"dashboard",label:"Dashboard",icon:Rw},{id:"documents",label:"Document Management",icon:Aw},{id:"summarization",label:"AI Summarization",icon:Ns},{id:"ask-ai",label:"Ask AI",icon:fx,badge:"RAG"},{id:"search",label:"Smart Search",icon:Go},{id:"knowledge-graph",label:"Knowledge Graph",icon:Lw},{id:"document-memory",label:"Intelligent Document Memory",icon:hx,badge:"Unique"},{id:"conflict-detection",label:"Document Conflict Detection",icon:xx,badge:"3 Alerts"},{id:"hidden-knowledge",label:"Hidden Knowledge Discovery",icon:_x,badge:"Patterns"},{id:"compliance-alerts",label:"Compliance & Alerts",icon:zw,badge:"5 Active"},{id:"department-workspace",label:"Department Workspace",icon:px},{id:"user-profile",label:"User Profile",icon:wx},{id:"settings",label:"Settings",icon:kw},{id:"logout",label:"Logout",icon:Sx,isAction:!0}];function Vw({isOpen:t,onClose:e,activePage:n,setActivePage:i,user:r,onLogout:s}){return t?a.jsxs(a.Fragment,{children:[a.jsx("div",{onClick:e,style:{position:"fixed",inset:0,background:"rgba(10, 16, 32, 0.65)",backdropFilter:"blur(4px)",zIndex:90,transition:"opacity 0.2s ease"}}),a.jsxs("aside",{style:{position:"fixed",top:0,left:0,width:300,height:"100vh",backgroundColor:"#101C35",color:"#FFFFFF",display:"flex",flexDirection:"column",zIndex:100,boxShadow:"8px 0 30px rgba(0, 0, 0, 0.4)",borderRight:"1px solid rgba(39, 198, 181, 0.25)",animation:"slideInLeft 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards"},children:[a.jsxs("div",{style:{padding:"20px 22px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid rgba(255, 255, 255, 0.08)"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[a.jsx("div",{style:{width:42,height:42,borderRadius:10,background:"linear-gradient(135deg, #27C6B5, #12213F)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 14px rgba(39, 198, 181, 0.35)"},children:a.jsx(Mx,{size:24,color:"#FFFFFF"})}),a.jsxs("div",{children:[a.jsx("div",{style:{fontWeight:800,fontSize:"1.15rem",letterSpacing:"-0.02em",color:"#FFFFFF"},children:"MetroAI"}),a.jsx("div",{style:{fontSize:"0.68rem",color:"#27C6B5",fontWeight:700,letterSpacing:"0.04em"},children:"KNOWLEDGE HUB"})]})]}),a.jsx("button",{onClick:e,style:{background:"rgba(255, 255, 255, 0.08)",border:"none",borderRadius:8,color:"#CBD5E1",cursor:"pointer",padding:8,display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s ease"},title:"Close Menu",children:a.jsx(as,{size:18})})]}),a.jsxs("div",{style:{flex:1,overflowY:"auto",padding:"16px 14px",display:"flex",flexDirection:"column",gap:4},children:[a.jsx("div",{style:{fontSize:"0.68rem",fontWeight:800,color:"#64748B",letterSpacing:"0.06em",textTransform:"uppercase",padding:"0 12px 6px 12px"},children:"Operations & Knowledge"}),Vd.map(o=>{const l=o.icon,c=n===o.id,u=o.id==="logout";return a.jsxs("button",{onClick:()=>{u?s():i(o.id),e()},style:{display:"flex",alignItems:"center",gap:12,padding:"11px 14px",borderRadius:10,background:c?"rgba(39, 198, 181, 0.18)":"transparent",color:c?"#27C6B5":u?"#FCA5A5":"#E2E8F0",border:"none",borderLeft:c?"3px solid #27C6B5":"3px solid transparent",cursor:"pointer",transition:"all 0.15s ease",width:"100%",textAlign:"left"},onMouseEnter:f=>{c||(f.currentTarget.style.backgroundColor=u?"rgba(239, 68, 68, 0.15)":"rgba(255, 255, 255, 0.06)")},onMouseLeave:f=>{c||(f.currentTarget.style.backgroundColor="transparent")},children:[a.jsx(l,{size:19,color:c?"#27C6B5":u?"#EF4444":"#94A3B8"}),a.jsxs("div",{style:{flex:1,display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsx("span",{style:{fontSize:"0.85rem",fontWeight:c?800:500,color:u?"#FCA5A5":c?"#FFFFFF":"#CBD5E1"},children:o.label}),o.badge&&a.jsx("span",{style:{fontSize:"0.65rem",padding:"2px 7px",borderRadius:999,background:o.badge.includes("Alert")?"#EF4444":o.badge==="Unique"?"#B7A5F5":"#27C6B5",color:o.badge==="Unique"?"#101C35":"#FFFFFF",fontWeight:800},children:o.badge})]})]},o.id)})]}),a.jsxs("div",{style:{padding:"16px 20px",borderTop:"1px solid rgba(255, 255, 255, 0.08)",backgroundColor:"rgba(10, 16, 32, 0.7)",display:"flex",alignItems:"center",gap:12},children:[a.jsx("div",{style:{width:38,height:38,minWidth:38,borderRadius:"50%",background:"linear-gradient(135deg, #B7A5F5, #27C6B5)",display:"flex",alignItems:"center",justifyContent:"center",color:"#101C35",fontWeight:800,fontSize:"0.9rem"},children:r!=null&&r.full_name?r.full_name[0].toUpperCase():"M"}),a.jsxs("div",{style:{flex:1,minWidth:0},children:[a.jsx("div",{style:{fontSize:"0.82rem",fontWeight:700,color:"#FFFFFF",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:(r==null?void 0:r.full_name)||"Station Controller"}),a.jsx("div",{style:{fontSize:"0.7rem",color:"#27C6B5",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:(r==null?void 0:r.department)||"Operations"})]})]})]})]}):null}function Gw({activePage:t,pageTitle:e,user:n,onSearch:i,alertsCount:r=5,currentLang:s="en",onToggleLang:o,onOpenAlerts:l,onToggleSidebar:c}){const[u,f]=q.useState(""),p=h=>{h.preventDefault(),u.trim()&&i(u.trim())};return a.jsxs("header",{style:{height:64,backgroundColor:"#FFFFFF",borderBottom:"1px solid #E2E8F0",padding:"0 28px",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:40,boxShadow:"0 1px 3px rgba(10, 17, 40, 0.04)"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[a.jsx("button",{onClick:c,style:{background:"#F1F5F9",border:"1px solid #CBD5E1",borderRadius:8,width:38,height:38,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"#101C35",transition:"all 0.15s ease"},onMouseEnter:h=>{h.currentTarget.style.backgroundColor="rgba(39, 198, 181, 0.15)",h.currentTarget.style.borderColor="#27C6B5"},onMouseLeave:h=>{h.currentTarget.style.backgroundColor="#F1F5F9",h.currentTarget.style.borderColor="#CBD5E1"},title:"Open Menu (3 Lines)",children:a.jsx(Dw,{size:20,color:"#101C35"})}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[a.jsx("span",{style:{fontSize:"0.8rem",color:"#64748B",fontWeight:600},children:"MetroAI"}),a.jsx(_w,{size:14,color:"#94A3B8"}),a.jsx("h2",{style:{fontSize:"1.05rem",fontWeight:800,color:"#101C35",margin:0},children:e})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,padding:"3px 10px",borderRadius:999,background:"#ECFDF5",border:"1px solid #A7F3D0",fontSize:"0.68rem",color:"#065F46",fontWeight:700,marginLeft:6},children:[a.jsx("span",{className:"pulse-dot",style:{width:6,height:6}}),a.jsx("span",{children:"CBTC ONLINE"})]})]}),a.jsx("form",{onSubmit:p,style:{flex:1,maxWidth:420,margin:"0 20px"},children:a.jsxs("div",{style:{position:"relative"},children:[a.jsx(Go,{size:15,color:"#94A3B8",style:{position:"absolute",left:14,top:10}}),a.jsx("input",{type:"text",placeholder:"Search documents, SOPs, escalator faults, CBTC...",value:u,onChange:h=>f(h.target.value),style:{width:"100%",padding:"8px 14px 8px 36px",borderRadius:20,border:"1px solid #E2E8F0",backgroundColor:"#F8FAFC",fontSize:"0.82rem",color:"#101C35",outline:"none",transition:"all 0.18s ease"}})]})}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[a.jsxs("button",{onClick:o,style:{display:"flex",alignItems:"center",gap:6,padding:"5px 12px",borderRadius:20,background:s==="ml"?"rgba(183, 165, 245, 0.2)":"#F1F5F9",border:s==="ml"?"1px solid #B7A5F5":"1px solid #E2E8F0",color:s==="ml"?"#6D28D9":"#334155",fontSize:"0.76rem",fontWeight:700,cursor:"pointer"},title:"Toggle Language",children:[a.jsx(vx,{size:13,color:s==="ml"?"#6D28D9":"#64748B"}),a.jsx("span",{children:s==="ml"?"മലയാളം":"EN"})]}),a.jsxs("button",{onClick:l,style:{position:"relative",background:"#F1F5F9",border:"none",borderRadius:"50%",width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"#101C35"},title:"Alerts",children:[a.jsx(dx,{size:17}),r>0&&a.jsx("span",{style:{position:"absolute",top:-2,right:-2,background:"#EF4444",color:"#FFFFFF",fontSize:"0.62rem",fontWeight:800,width:17,height:17,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid #FFFFFF"},children:r})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",borderRadius:8,background:"rgba(39, 198, 181, 0.12)",border:"1px solid rgba(39, 198, 181, 0.3)"},children:[a.jsx(Wo,{size:13,color:"#27C6B5"}),a.jsx("span",{style:{fontSize:"0.76rem",fontWeight:700,color:"#0F766E"},children:(n==null?void 0:n.department)||"Operations"})]})]})]})}function Ww({onNavigate:t,user:e}){var f,p;const[n,i]=q.useState(null),[r,s]=q.useState(!0),[o,l]=q.useState("Station Controller"),c=[{id:"Station Controller",dept:"Operations",icon:bl,desc:"Real-time passenger dispatch, headway, station concourse, and PA announcements"},{id:"Maintenance Engineer",dept:"Engineering",icon:$l,desc:"Rolling stock overhauls, turnout switches, VVVF inverters, and escalator clearances"},{id:"Safety Officer",dept:"Safety & Security",icon:Wo,desc:"CMRS statutory compliance, emergency evacuation SOPs, hazard audits, and conflict resolution"},{id:"Operations Admin",dept:"Management",icon:Ow,desc:"Multi-format ingestion pipeline, OCR readiness, user access control, and knowledge graph"}];q.useEffect(()=>{u()},[]);const u=async()=>{try{s(!0);const h=await rt.getDashboardStats();i(h)}catch(h){console.error(h)}finally{s(!1)}};return r?a.jsx("div",{className:"page-container",style:{textAlign:"center",padding:"60px 0",color:"#27C6B5",fontWeight:600},children:"Loading..."}):a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16},children:[a.jsxs("div",{children:[a.jsx("h1",{style:{fontSize:"1.4rem",fontWeight:800,color:"#101C35",margin:0},children:"Operations Command Dashboard"}),a.jsx("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:"Multi-Department Knowledge Management & Automated Ingestion System"})]}),a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsxs("button",{onClick:()=>t("documents"),className:"btn btn-primary",style:{padding:"8px 16px",borderRadius:8,fontSize:"0.8rem"},children:[a.jsx(Hd,{size:14})," Upload Documents"]}),a.jsxs("button",{onClick:()=>t("ask-ai"),className:"btn btn-secondary",style:{padding:"8px 16px",borderRadius:8,fontSize:"0.8rem"},children:[a.jsx(fx,{size:14,color:"#27C6B5"})," Intelligent Q&A"]})]})]}),a.jsxs("div",{className:"metro-card",style:{padding:"10px 14px",marginBottom:16,background:"#F8FAFC",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8},children:[a.jsx("div",{style:{display:"flex",alignItems:"center",gap:6},children:a.jsx("span",{style:{fontSize:"0.74rem",fontWeight:700,color:"#475569",textTransform:"uppercase",letterSpacing:"0.04em"},children:"Operational Viewpoint:"})}),a.jsx("div",{style:{display:"flex",gap:6},children:c.map(h=>{const x=h.icon,_=o===h.id;return a.jsxs("button",{onClick:()=>l(h.id),style:{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",borderRadius:6,fontSize:"0.74rem",fontWeight:700,cursor:"pointer",border:_?"1px solid #101C35":"1px solid #CBD5E1",background:_?"#101C35":"#FFFFFF",color:_?"#FFFFFF":"#334155",transition:"all 0.15s ease"},children:[a.jsx(x,{size:13,color:_?"#27C6B5":"#64748B"}),a.jsx("span",{children:h.id})]},h.id)})})]}),a.jsxs("div",{className:"metro-card",style:{padding:"14px 18px",marginBottom:18,borderLeft:"4px solid #27C6B5",background:"#FFFFFF"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8},children:[a.jsx("div",{children:a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[a.jsxs("span",{className:"badge badge-teal",style:{fontSize:"0.68rem",padding:"2px 8px"},children:[o," Priority Console"]}),a.jsx("span",{style:{fontSize:"0.74rem",color:"#64748B"},children:(f=c.find(h=>h.id===o))==null?void 0:f.desc})]})}),a.jsx("button",{onClick:()=>t("workspace"),style:{background:"none",border:"none",color:"#0F766E",fontSize:"0.74rem",fontWeight:700,cursor:"pointer"},children:"Open Full Department Workspace →"})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:10,marginTop:10},children:[o==="Station Controller"&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Current Headway"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#101C35"},children:"180 sec (Nominal)"})]}),a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Sector 2 Speed Directive"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#D97706"},children:"60 km/h Advisory"})]}),a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Escalator ESC-CJ-03"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#166534"},children:"Operating / 1.8mm Gap"})]}),a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Bilingual PA System"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#0F766E"},children:"Malayalam & English Active"})]})]}),o==="Maintenance Engineer"&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Rolling Stock Availability"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#101C35"},children:"96.5% (22/24 Trainsets)"})]}),a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Inverter Filter Cycle Due"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#DC2626"},children:"25 Nov 2026 (Due Soon)"})]}),a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Hydraulic Tension Overhaul"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#D97706"},children:"18 Nov 2026 (Station 4)"})]}),a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Turnout Switch Tolerance"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#166534"},children:"Point P-102 Tested OK"})]})]}),o==="Safety Officer"&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"CMRS Statutory Audit"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#DC2626"},children:"15 Dec 2026 (Mandatory)"})]}),a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Zero Lost-Time Injury"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#166534"},children:"412 Consecutive Days"})]}),a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Pending Verification"}),a.jsxs("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#D97706"},children:[(n==null?void 0:n.conflicts_count)||3," Conflicts Pending"]})]}),a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Tunnel Evacuation Drill"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#0F766E"},children:"Bi-Monthly Schedule Current"})]})]}),o==="Operations Admin"&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Supported File Formats"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#101C35"},children:"PDF, DOCX, TXT, XLSX, CSV, EML"})]}),a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Ingestion Engine Health"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#166534"},children:"100% Operational"})]}),a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"OCR Engine Pipeline"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#0F766E"},children:"Integrated & Ready"})]}),a.jsxs("div",{style:{padding:"8px 12px",background:"#F8FAFC",borderRadius:6},children:[a.jsx("div",{style:{fontSize:"0.66rem",color:"#64748B"},children:"Knowledge Graph Density"}),a.jsx("div",{style:{fontSize:"1.1rem",fontWeight:800,color:"#6D28D9"},children:"Cross-Linked Nodes Active"})]})]})]})]}),a.jsxs("div",{className:"grid-4",style:{marginBottom:20,gridTemplateColumns:"repeat(5, 1fr)"},children:[a.jsxs("div",{className:"metro-card",style:{padding:"16px",borderLeft:"4px solid #101C35"},children:[a.jsx("div",{style:{fontSize:"0.74rem",color:"#64748B",fontWeight:600,marginBottom:4},children:"Documents"}),a.jsx("div",{style:{fontSize:"1.6rem",fontWeight:800,color:"#101C35"},children:(n==null?void 0:n.total_documents)||0})]}),a.jsxs("div",{className:"metro-card",style:{padding:"16px",borderLeft:"4px solid #27C6B5"},children:[a.jsx("div",{style:{fontSize:"0.74rem",color:"#64748B",fontWeight:600,marginBottom:4},children:"Processed"}),a.jsx("div",{style:{fontSize:"1.6rem",fontWeight:800,color:"#0F766E"},children:(n==null?void 0:n.processed_documents)||0})]}),a.jsxs("div",{className:"metro-card",style:{padding:"16px",borderLeft:"4px solid #B7A5F5"},children:[a.jsx("div",{style:{fontSize:"0.74rem",color:"#64748B",fontWeight:600,marginBottom:4},children:"Pending"}),a.jsx("div",{style:{fontSize:"1.6rem",fontWeight:800,color:"#6D28D9"},children:(n==null?void 0:n.pending_documents)||0})]}),a.jsxs("div",{className:"metro-card",style:{padding:"16px",borderLeft:"4px solid #EF4444"},children:[a.jsx("div",{style:{fontSize:"0.74rem",color:"#64748B",fontWeight:600,marginBottom:4},children:"Alerts"}),a.jsx("div",{style:{fontSize:"1.6rem",fontWeight:800,color:"#DC2626"},children:(n==null?void 0:n.active_alerts)||0})]}),a.jsxs("div",{className:"metro-card",style:{padding:"16px",borderLeft:"4px solid #F59E0B"},children:[a.jsx("div",{style:{fontSize:"0.74rem",color:"#64748B",fontWeight:600,marginBottom:4},children:"Conflicts"}),a.jsx("div",{style:{fontSize:"1.6rem",fontWeight:800,color:"#D97706"},children:(n==null?void 0:n.conflicts_count)||0})]})]}),a.jsxs("div",{className:"grid-4",style:{marginBottom:20},children:[a.jsxs("div",{onClick:()=>t("summarization"),className:"metro-card metro-card-interactive",style:{padding:"14px 16px",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx(Ns,{size:18,color:"#0F766E"}),a.jsx("span",{style:{fontSize:"0.85rem",fontWeight:700,color:"#101C35"},children:"AI Summarization"})]}),a.jsx(yr,{size:14,color:"#94A3B8"})]}),a.jsxs("div",{onClick:()=>t("document-memory"),className:"metro-card metro-card-interactive",style:{padding:"14px 16px",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx(hx,{size:18,color:"#6D28D9"}),a.jsx("span",{style:{fontSize:"0.85rem",fontWeight:700,color:"#101C35"},children:"Document Memory"})]}),a.jsx(yr,{size:14,color:"#94A3B8"})]}),a.jsxs("div",{onClick:()=>t("conflict-detection"),className:"metro-card metro-card-interactive",style:{padding:"14px 16px",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx(xx,{size:18,color:"#B45309"}),a.jsx("span",{style:{fontSize:"0.85rem",fontWeight:700,color:"#101C35"},children:"Conflict Detection"})]}),a.jsx(yr,{size:14,color:"#94A3B8"})]}),a.jsxs("div",{onClick:()=>t("knowledge-graph"),className:"metro-card metro-card-interactive",style:{padding:"14px 16px",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx(bw,{size:18,color:"#101C35"}),a.jsx("span",{style:{fontSize:"0.85rem",fontWeight:700,color:"#101C35"},children:"Knowledge Graph"})]}),a.jsx(yr,{size:14,color:"#94A3B8"})]})]}),a.jsxs("div",{className:"grid-2",style:{gridTemplateColumns:"1.4fr 1fr"},children:[a.jsxs("div",{className:"metro-card",style:{padding:18},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[a.jsx("h3",{style:{fontSize:"0.9rem",fontWeight:700,color:"#101C35",margin:0},children:"Recent Documents"}),a.jsx("button",{onClick:()=>t("documents"),style:{background:"none",border:"none",color:"#27C6B5",fontSize:"0.75rem",fontWeight:700,cursor:"pointer"},children:"View All →"})]}),a.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",textAlign:"left",fontSize:"0.8rem"},children:[a.jsx("thead",{children:a.jsxs("tr",{style:{borderBottom:"1px solid #E2E8F0",color:"#64748B"},children:[a.jsx("th",{style:{padding:"6px 4px",fontWeight:600},children:"Title"}),a.jsx("th",{style:{padding:"6px 4px",fontWeight:600},children:"Dept"}),a.jsx("th",{style:{padding:"6px 4px",fontWeight:600,textAlign:"right"},children:"Action"})]})}),a.jsx("tbody",{children:(p=n==null?void 0:n.recent_uploads)==null?void 0:p.slice(0,4).map(h=>a.jsxs("tr",{style:{borderBottom:"1px solid #F1F5F9"},children:[a.jsx("td",{style:{padding:"8px 4px",fontWeight:600,color:"#1E293B",maxWidth:220,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:h.title}),a.jsx("td",{style:{padding:"8px 4px"},children:a.jsx("span",{className:"badge badge-teal",style:{fontSize:"0.65rem",padding:"1px 6px"},children:h.department})}),a.jsx("td",{style:{padding:"8px 4px",textAlign:"right"},children:a.jsx("button",{onClick:()=>t("summarization",h.id),style:{background:"rgba(39, 198, 181, 0.12)",color:"#0F766E",border:"none",padding:"3px 8px",borderRadius:4,fontWeight:700,fontSize:"0.7rem",cursor:"pointer"},children:"Summary"})})]},h.id))})]})]}),a.jsxs("div",{className:"metro-card",style:{padding:18},children:[a.jsx("h3",{style:{fontSize:"0.9rem",fontWeight:700,color:"#101C35",marginBottom:12,margin:0},children:"Department Share"}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:(n==null?void 0:n.department_distribution)&&Object.entries(n.department_distribution).map(([h,x])=>{const _=Math.round(x/(n.total_documents||1)*100);return a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"0.74rem",fontWeight:600,marginBottom:2},children:[a.jsx("span",{style:{color:"#334155"},children:h}),a.jsxs("span",{style:{color:"#64748B"},children:[x," (",_,"%)"]})]}),a.jsx("div",{style:{width:"100%",height:5,borderRadius:3,background:"#F1F5F9",overflow:"hidden"},children:a.jsx("div",{style:{width:`${_}%`,height:"100%",background:h==="Operations"?"#27C6B5":h==="Engineering"?"#B7A5F5":"#101C35",borderRadius:3}})})]},h)})})]})]})]})}function Xw({onNavigate:t}){var Re;const[e,n]=q.useState([]),[i,r]=q.useState(!0),[s,o]=q.useState(""),[l,c]=q.useState("All"),[u,f]=q.useState("All"),[p,h]=q.useState("All"),[x,_]=q.useState("All"),[M,g]=q.useState("All"),[d,y]=q.useState(!1),[m,S]=q.useState([]),[P,A]=q.useState("Operations"),[C,b]=q.useState("Auto"),[B,v]=q.useState("1.0"),[E,k]=q.useState(!1),[F,W]=q.useState(""),[K,H]=q.useState(null),[z,D]=q.useState(null),Y=q.useRef(null);q.useEffect(()=>{ee()},[l,u,p,x,M,s]);const ee=async()=>{try{r(!0);const Q=await rt.getDocuments({department:l,category:u,file_type:p,language:x,status:M,search:s});n(Q.documents||[])}catch(Q){console.error("Failed to load documents:",Q)}finally{r(!1)}},oe=Q=>{const Se=Array.from(Q.target.files||[]);Se.length>0&&(S(_e=>[..._e,...Se]),W(""))},Ee=Q=>{S(Se=>Se.filter((_e,L)=>L!==Q))},Oe=async Q=>{if(Q.preventDefault(),m.length===0){W("Please select at least one document to upload.");return}k(!0),W(""),H(null);const Se=new FormData;m.forEach(_e=>{Se.append("files",_e)}),Se.append("department",P),C!=="Auto"&&Se.append("category",C),Se.append("version",B);try{const _e=await rt.uploadDocumentsBatch(Se);H(_e),S([]),ee()}catch(_e){W(_e.message||"Batch upload failed")}finally{k(!1)}},$=async(Q,Se)=>{if(window.confirm(`Are you sure you want to permanently delete "${Se}"?`))try{await rt.deleteDocument(Q),ee()}catch(_e){alert("Failed to delete: "+_e.message)}},ie=async Q=>{try{const Se=await rt.getDocument(Q);D(Se)}catch(Se){alert("Error fetching document: "+Se.message)}},le=Q=>{switch((Q||"").toLowerCase().replace(".","")){case"pdf":return a.jsx("span",{className:"badge",style:{background:"#FEE2E2",color:"#B91C1C"},children:"PDF"});case"docx":case"doc":return a.jsx("span",{className:"badge",style:{background:"#DBEAFE",color:"#1D4ED8"},children:"DOCX"});case"xlsx":case"xls":return a.jsxs("span",{className:"badge",style:{background:"#DCFCE7",color:"#15803D"},children:[a.jsx(Cw,{size:10,style:{marginRight:2}})," XLSX"]});case"csv":return a.jsx("span",{className:"badge",style:{background:"#CCFBF1",color:"#0F766E"},children:"CSV"});case"eml":return a.jsxs("span",{className:"badge",style:{background:"#F3E8FF",color:"#7E22CE"},children:[a.jsx(eh,{size:10,style:{marginRight:2}})," EML"]});default:return a.jsx("span",{className:"badge",style:{background:"#F1F5F9",color:"#475569"},children:"TXT"})}},de=Q=>Q==="ml"?a.jsx("span",{className:"badge",style:{background:"#FEF3C7",color:"#B45309"},children:"Malayalam (ML)"}):Q==="mixed"?a.jsx("span",{className:"badge",style:{background:"#E0E7FF",color:"#4338CA"},children:"Bilingual"}):a.jsx("span",{className:"badge",style:{background:"#F8FAFC",color:"#475569",border:"1px solid #E2E8F0"},children:"English (EN)"}),Ie=(Q,Se)=>{switch(Q){case"processed":return a.jsxs("span",{className:"badge",style:{background:"#DCFCE7",color:"#166534"},children:[a.jsx(Sw,{size:10,style:{marginRight:3}})," Processed"]});case"ocr_required":return a.jsxs("span",{className:"badge",style:{background:"#FEF3C7",color:"#92400E"},title:Se,children:[a.jsx(Za,{size:10,style:{marginRight:3}})," OCR Required"]});case"failed":return a.jsxs("span",{className:"badge",style:{background:"#FEE2E2",color:"#991B1B"},title:Se,children:[a.jsx(as,{size:10,style:{marginRight:3}})," Failed"]});default:return a.jsx("span",{className:"badge",style:{background:"#F1F5F9",color:"#64748B"},children:"Processing..."})}};return a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,flexWrap:"wrap",gap:10},children:[a.jsxs("div",{children:[a.jsx("h1",{style:{fontSize:"1.35rem",fontWeight:800,color:"#101C35",margin:0},children:"Document Management"}),a.jsx("p",{style:{margin:"3px 0 0 0",fontSize:"0.75rem",color:"#64748B"},children:"Multi-format repository supporting PDF, DOCX, TXT, XLSX, CSV & EML with bilingual NLP"})]}),a.jsxs("button",{onClick:()=>{y(!0),H(null),S([]),W("")},className:"btn btn-primary",style:{padding:"8px 16px",borderRadius:8,fontSize:"0.8rem",display:"flex",alignItems:"center",gap:6},children:[a.jsx(Hd,{size:14})," Upload Documents"]})]}),a.jsx("div",{className:"metro-card",style:{padding:"14px 16px",marginBottom:16},children:a.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"},children:[a.jsxs("div",{style:{position:"relative",flex:1,minWidth:200},children:[a.jsx(Go,{size:14,color:"#94A3B8",style:{position:"absolute",left:12,top:11}}),a.jsx("input",{type:"text",placeholder:"Search by title, filename or content...",value:s,onChange:Q=>o(Q.target.value),className:"metro-input",style:{paddingLeft:34,fontSize:"0.82rem"}})]}),a.jsxs("select",{value:l,onChange:Q=>c(Q.target.value),className:"metro-input metro-select",style:{width:140,fontSize:"0.78rem"},children:[a.jsx("option",{value:"All",children:"All Departments"}),a.jsx("option",{value:"Operations",children:"Operations"}),a.jsx("option",{value:"Engineering",children:"Engineering"}),a.jsx("option",{value:"Safety & Security",children:"Safety & Security"}),a.jsx("option",{value:"HR & Finance",children:"HR & Finance"}),a.jsx("option",{value:"Management",children:"Management"})]}),a.jsxs("select",{value:u,onChange:Q=>f(Q.target.value),className:"metro-input metro-select",style:{width:155,fontSize:"0.78rem"},children:[a.jsx("option",{value:"All",children:"All Categories"}),a.jsx("option",{value:"SOP",children:"SOP"}),a.jsx("option",{value:"Incident Report",children:"Incident Report"}),a.jsx("option",{value:"Maintenance Report",children:"Maintenance Report"}),a.jsx("option",{value:"Shift Handover",children:"Shift Handover"}),a.jsx("option",{value:"Email",children:"Email"}),a.jsx("option",{value:"Safety Notice",children:"Safety Notice"})]}),a.jsxs("select",{value:p,onChange:Q=>h(Q.target.value),className:"metro-input metro-select",style:{width:120,fontSize:"0.78rem"},children:[a.jsx("option",{value:"All",children:"All Formats"}),a.jsx("option",{value:"pdf",children:"PDF"}),a.jsx("option",{value:"docx",children:"DOCX"}),a.jsx("option",{value:"xlsx",children:"XLSX"}),a.jsx("option",{value:"csv",children:"CSV"}),a.jsx("option",{value:"eml",children:"EML"}),a.jsx("option",{value:"txt",children:"TXT"})]}),a.jsxs("select",{value:x,onChange:Q=>_(Q.target.value),className:"metro-input metro-select",style:{width:120,fontSize:"0.78rem"},children:[a.jsx("option",{value:"All",children:"All Languages"}),a.jsx("option",{value:"en",children:"English (EN)"}),a.jsx("option",{value:"ml",children:"Malayalam (ML)"}),a.jsx("option",{value:"mixed",children:"Bilingual"})]}),a.jsxs("select",{value:M,onChange:Q=>g(Q.target.value),className:"metro-input metro-select",style:{width:130,fontSize:"0.78rem"},children:[a.jsx("option",{value:"All",children:"All Statuses"}),a.jsx("option",{value:"processed",children:"Processed"}),a.jsx("option",{value:"ocr_required",children:"OCR Required"}),a.jsx("option",{value:"failed",children:"Failed"})]})]})}),a.jsx("div",{className:"metro-card",style:{padding:0,overflow:"hidden"},children:i?a.jsx("div",{style:{padding:"40px 0",textAlign:"center",color:"#64748B",fontSize:"0.85rem"},children:"Loading document repository..."}):e.length===0?a.jsx("div",{style:{padding:"40px 0",textAlign:"center",color:"#64748B",fontSize:"0.85rem"},children:"No documents found matching your filter criteria."}):a.jsx("div",{style:{overflowX:"auto"},children:a.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",textAlign:"left",fontSize:"0.8rem"},children:[a.jsx("thead",{children:a.jsxs("tr",{style:{background:"#F8FAFC",borderBottom:"1px solid #E2E8F0",color:"#64748B"},children:[a.jsx("th",{style:{padding:"10px 14px",fontWeight:600},children:"Document Title & Name"}),a.jsx("th",{style:{padding:"10px 10px",fontWeight:600},children:"Format"}),a.jsx("th",{style:{padding:"10px 10px",fontWeight:600},children:"Category"}),a.jsx("th",{style:{padding:"10px 10px",fontWeight:600},children:"Language"}),a.jsx("th",{style:{padding:"10px 10px",fontWeight:600},children:"Department"}),a.jsx("th",{style:{padding:"10px 10px",fontWeight:600},children:"Date"}),a.jsx("th",{style:{padding:"10px 10px",fontWeight:600},children:"Status"}),a.jsx("th",{style:{padding:"10px 14px",fontWeight:600,textAlign:"right"},children:"Actions"})]})}),a.jsx("tbody",{children:e.map(Q=>a.jsxs("tr",{style:{borderBottom:"1px solid #F1F5F9"},onMouseEnter:Se=>Se.currentTarget.style.backgroundColor="#F8FAFC",onMouseLeave:Se=>Se.currentTarget.style.backgroundColor="transparent",children:[a.jsx("td",{style:{padding:"10px 14px",fontWeight:600,color:"#101C35"},children:a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[a.jsx(Ns,{size:16,color:"#0F766E"}),a.jsxs("div",{children:[a.jsx("div",{children:Q.title}),a.jsxs("div",{style:{fontSize:"0.7rem",color:"#94A3B8",fontWeight:400},children:[Q.filename," • ",Q.page_count," ",Q.page_count===1?"page":"pages"," • ",(Q.file_size/1024).toFixed(1)," KB"]})]})]})}),a.jsx("td",{style:{padding:"10px 10px"},children:le(Q.file_type)}),a.jsx("td",{style:{padding:"10px 10px",color:"#334155"},children:Q.category}),a.jsx("td",{style:{padding:"10px 10px"},children:de(Q.language)}),a.jsx("td",{style:{padding:"10px 10px"},children:a.jsx("span",{className:"badge badge-teal",style:{fontSize:"0.68rem",padding:"2px 8px"},children:Q.department})}),a.jsx("td",{style:{padding:"10px 10px",color:"#64748B",whiteSpace:"nowrap"},children:Q.upload_date?Q.upload_date.substring(0,10):"Recent"}),a.jsx("td",{style:{padding:"10px 10px"},children:Ie(Q.status,Q.error_message)}),a.jsx("td",{style:{padding:"10px 14px",textAlign:"right"},children:a.jsxs("div",{style:{display:"inline-flex",gap:4},children:[a.jsx("button",{onClick:()=>ie(Q.id),className:"btn btn-outline",style:{padding:"5px 8px",fontSize:"0.72rem"},title:"Inspect Extracted Text & Metadata",children:a.jsx(Tw,{size:13})}),Q.status==="processed"&&a.jsxs("button",{onClick:()=>t("summarization",Q.id),className:"btn btn-primary",style:{padding:"5px 10px",fontSize:"0.72rem"},title:"Generate AI Summary",children:[a.jsx(Rr,{size:13})," Summary"]}),a.jsx("a",{href:rt.downloadDocumentUrl(Q.id),target:"_blank",rel:"noreferrer",className:"btn btn-outline",style:{padding:"5px 8px",fontSize:"0.72rem",textDecoration:"none"},title:"Download Original File",children:a.jsx(ww,{size:13})}),a.jsx("button",{onClick:()=>$(Q.id,Q.title),className:"btn btn-danger",style:{padding:"5px 8px"},title:"Delete Document",children:a.jsx(Ex,{size:13})})]})})]},Q.id))})]})})}),d&&a.jsx("div",{className:"modal-backdrop",children:a.jsxs("div",{className:"modal-content",style:{padding:22,maxWidth:620,maxHeight:"90vh",overflowY:"auto"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("div",{children:[a.jsx("h2",{style:{fontSize:"1.15rem",fontWeight:800,color:"#101C35",margin:0},children:"Upload Documents"}),a.jsx("div",{style:{fontSize:"0.74rem",color:"#64748B"},children:"Select one or multiple files (.pdf, .docx, .txt, .xlsx, .csv, .eml)"})]}),a.jsx("button",{onClick:()=>y(!1),style:{background:"none",border:"none",cursor:"pointer",color:"#64748B"},children:a.jsx(as,{size:18})})]}),F&&a.jsxs("div",{style:{padding:"10px 14px",borderRadius:6,background:"#FEE2E2",color:"#991B1B",fontSize:"0.78rem",marginBottom:12,display:"flex",alignItems:"center",gap:6},children:[a.jsx(Za,{size:15})," ",F]}),K&&a.jsxs("div",{style:{marginBottom:16,background:"#F8FAFC",border:"1px solid #E2E8F0",borderRadius:8,padding:12},children:[a.jsxs("div",{style:{fontSize:"0.85rem",fontWeight:700,color:"#101C35",marginBottom:8},children:["Upload Summary: ",K.processed_count," processed, ",K.duplicate_count," duplicates skipped, ",K.failed_count," failed"]}),a.jsx("div",{style:{maxHeight:180,overflowY:"auto"},children:K.results.map((Q,Se)=>a.jsxs("div",{style:{fontSize:"0.75rem",padding:"6px 8px",borderRadius:6,marginBottom:4,display:"flex",justifyContent:"space-between",alignItems:"center",background:Q.status==="processed"?"#DCFCE7":Q.status==="duplicate"?"#FEF3C7":"#FEE2E2",color:Q.status==="processed"?"#166534":Q.status==="duplicate"?"#92400E":"#991B1B"},children:[a.jsx("span",{style:{fontWeight:600},children:Q.filename}),a.jsxs("span",{children:[Q.status==="processed"&&"✓ Successfully Processed",Q.status==="duplicate"&&"⚠ Duplicate Skipped",Q.status==="ocr_required"&&"⚠ OCR Required",Q.status==="failed"&&`✕ ${Q.error||"Failed"}`]})]},Se))})]}),a.jsxs("form",{onSubmit:Oe,children:[a.jsxs("div",{onClick:()=>{var Q;return(Q=Y.current)==null?void 0:Q.click()},style:{border:"2px dashed #CBD5E1",borderRadius:10,padding:"24px 16px",textAlign:"center",cursor:"pointer",backgroundColor:"#F8FAFC",marginBottom:14,transition:"border-color 0.2s"},onMouseEnter:Q=>Q.currentTarget.style.borderColor="#27C6B5",onMouseLeave:Q=>Q.currentTarget.style.borderColor="#CBD5E1",children:[a.jsx("input",{type:"file",multiple:!0,ref:Y,style:{display:"none"},accept:".pdf,.docx,.doc,.txt,.xlsx,.xls,.csv,.eml",onChange:oe}),a.jsx(Hd,{size:28,color:"#0F766E",style:{margin:"0 auto 8px auto"}}),a.jsx("div",{style:{fontSize:"0.85rem",fontWeight:600,color:"#101C35"},children:"Click to browse or drop documents here"}),a.jsx("div",{style:{fontSize:"0.72rem",color:"#64748B",marginTop:4},children:"Supports PDF, DOCX, TXT, Excel (XLSX), CSV, and Emails (EML)"})]}),m.length>0&&a.jsxs("div",{style:{marginBottom:14},children:[a.jsxs("div",{style:{fontSize:"0.76rem",fontWeight:700,color:"#475569",marginBottom:6},children:["Files to Upload (",m.length,"):"]}),a.jsx("div",{style:{maxHeight:130,overflowY:"auto",border:"1px solid #E2E8F0",borderRadius:6,padding:6,background:"#FFF"},children:m.map((Q,Se)=>a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.75rem",padding:"4px 6px",borderBottom:Se<m.length-1?"1px solid #F1F5F9":"none"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[le(Q.name.split(".").pop()),a.jsx("span",{style:{fontWeight:500,color:"#1E293B"},children:Q.name}),a.jsxs("span",{style:{color:"#94A3B8",fontSize:"0.7rem"},children:["(",(Q.size/1024).toFixed(1)," KB)"]})]}),a.jsx("button",{type:"button",onClick:()=>Ee(Se),style:{background:"none",border:"none",color:"#EF4444",cursor:"pointer",padding:2},title:"Remove",children:a.jsx(as,{size:14})})]},Se))})]}),a.jsxs("div",{className:"grid-3",style:{marginBottom:16,gap:10},children:[a.jsxs("div",{children:[a.jsx("label",{style:{display:"block",fontSize:"0.72rem",fontWeight:600,color:"#475569",marginBottom:4},children:"Department"}),a.jsxs("select",{value:P,onChange:Q=>A(Q.target.value),className:"metro-input metro-select",style:{fontSize:"0.78rem"},children:[a.jsx("option",{value:"Operations",children:"Operations"}),a.jsx("option",{value:"Engineering",children:"Engineering"}),a.jsx("option",{value:"Safety & Security",children:"Safety & Security"}),a.jsx("option",{value:"HR & Finance",children:"HR & Finance"}),a.jsx("option",{value:"Management",children:"Management"})]})]}),a.jsxs("div",{children:[a.jsx("label",{style:{display:"block",fontSize:"0.72rem",fontWeight:600,color:"#475569",marginBottom:4},children:"Category"}),a.jsxs("select",{value:C,onChange:Q=>b(Q.target.value),className:"metro-input metro-select",style:{fontSize:"0.78rem"},children:[a.jsx("option",{value:"Auto",children:"Auto-Detect (Recommended)"}),a.jsx("option",{value:"SOP",children:"SOP"}),a.jsx("option",{value:"Incident Report",children:"Incident Report"}),a.jsx("option",{value:"Maintenance Report",children:"Maintenance Report"}),a.jsx("option",{value:"Shift Handover",children:"Shift Handover"}),a.jsx("option",{value:"Email",children:"Email"}),a.jsx("option",{value:"Safety Notice",children:"Safety Notice"})]})]}),a.jsxs("div",{children:[a.jsx("label",{style:{display:"block",fontSize:"0.72rem",fontWeight:600,color:"#475569",marginBottom:4},children:"Version Tag"}),a.jsx("input",{type:"text",value:B,onChange:Q=>v(Q.target.value),className:"metro-input",style:{fontSize:"0.78rem"}})]})]}),a.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:[a.jsx("button",{type:"button",onClick:()=>y(!1),className:"btn btn-outline",style:{padding:"7px 14px",fontSize:"0.8rem"},children:"Close"}),a.jsx("button",{type:"submit",disabled:E||m.length===0,className:"btn btn-primary",style:{padding:"7px 16px",fontSize:"0.8rem"},children:E?`Processing ${m.length} file(s)...`:`Upload ${m.length>0?m.length:""} Document(s)`})]})]})]})}),z&&a.jsx("div",{className:"modal-backdrop",children:a.jsxs("div",{className:"modal-content",style:{maxWidth:740,padding:22,maxHeight:"88vh",display:"flex",flexDirection:"column"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:4},children:[le(z.document.file_type),a.jsx("h2",{style:{fontSize:"1.15rem",fontWeight:800,color:"#101C35",margin:0},children:z.document.title})]}),a.jsxs("div",{style:{fontSize:"0.74rem",color:"#64748B",display:"flex",gap:8,flexWrap:"wrap"},children:[a.jsxs("span",{children:[a.jsx("strong",{children:"Filename:"})," ",z.document.filename]}),a.jsx("span",{children:"•"}),a.jsxs("span",{children:[a.jsx("strong",{children:"Dept:"})," ",z.document.department]}),a.jsx("span",{children:"•"}),a.jsxs("span",{children:[a.jsx("strong",{children:"Category:"})," ",z.document.category]}),a.jsx("span",{children:"•"}),a.jsxs("span",{children:[a.jsx("strong",{children:"Language:"})," ",z.document.language==="ml"?"Malayalam (ML)":z.document.language==="mixed"?"Bilingual":"English (EN)"]}),a.jsx("span",{children:"•"}),a.jsxs("span",{children:[a.jsx("strong",{children:"Status:"})," ",z.document.status]})]})]}),a.jsx("button",{onClick:()=>D(null),style:{background:"none",border:"none",cursor:"pointer",color:"#64748B"},children:a.jsx(as,{size:18})})]}),z.document.error_message&&a.jsxs("div",{style:{padding:"8px 12px",background:"#FEF3C7",color:"#92400E",borderRadius:6,fontSize:"0.75rem",marginBottom:12,display:"flex",alignItems:"center",gap:6},children:[a.jsx(Za,{size:14})," ",z.document.error_message]}),a.jsxs("div",{style:{flex:1,overflowY:"auto",background:"#F8FAFC",padding:12,borderRadius:8,border:"1px solid #E2E8F0"},children:[a.jsxs("div",{style:{fontSize:"0.75rem",fontWeight:700,color:"#475569",marginBottom:8,display:"flex",justifyContent:"space-between"},children:[a.jsxs("span",{children:["Extracted Chunks (",((Re=z.chunks)==null?void 0:Re.length)||0,")"]}),a.jsxs("span",{children:["Total Words: ",z.document.word_count||0]})]}),z.chunks&&z.chunks.length>0?z.chunks.map((Q,Se)=>a.jsxs("div",{style:{background:"#FFFFFF",padding:10,borderRadius:6,marginBottom:8,fontSize:"0.78rem",color:"#334155",border:"1px solid #E2E8F0"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",color:"#0F766E",fontWeight:600,fontSize:"0.72rem",marginBottom:4},children:[a.jsxs("span",{children:["Page ",Q.page_number," • ",Q.section_title]}),a.jsxs("span",{children:["Chunk #",Q.chunk_index]})]}),a.jsx("div",{style:{whiteSpace:"pre-wrap",lineHeight:1.45},children:Q.text_content})]},Se)):a.jsx("div",{style:{padding:20,textAlign:"center",color:"#64748B",fontSize:"0.8rem"},children:z.document.raw_text?a.jsx("div",{style:{whiteSpace:"pre-wrap",textAlign:"left"},children:z.document.raw_text}):"No extractable text found in this document."})]}),a.jsxs("div",{style:{marginTop:14,display:"flex",justifyContent:"flex-end",gap:8},children:[z.document.status==="processed"&&a.jsxs("button",{onClick:()=>{D(null),t("summarization",z.document.id)},className:"btn btn-primary",style:{padding:"6px 14px",fontSize:"0.8rem"},children:[a.jsx(Rr,{size:13})," View AI Summary"]}),a.jsx("button",{onClick:()=>D(null),className:"btn btn-outline",style:{padding:"6px 14px",fontSize:"0.8rem"},children:"Close"})]})]})})]})}function qw({initialDocId:t}){const[e,n]=q.useState([]),[i,r]=q.useState(t||""),[s,o]=q.useState(null),[l,c]=q.useState(!1),[u,f]=q.useState("overview"),[p,h]=q.useState("safety"),[x,_]=q.useState(!1);q.useEffect(()=>{M()},[]),q.useEffect(()=>{i&&g(i)},[i]);const M=async()=>{var y;try{const m=await rt.getDocuments();n(m.documents||[]),!i&&((y=m.documents)==null?void 0:y.length)>0&&r(m.documents[0].id)}catch(m){console.error(m)}},g=async y=>{try{c(!0);const m=await rt.getSummary(y);o(m)}catch(m){console.error(m),o(null)}finally{c(!1)}},d=()=>{if(!s)return;const y=`METRO AI SUMMARY: ${s.document.title}

SHORT SUMMARY:
${s.summary.short_summary}

KEY POINTS:
${s.summary.key_points.map(m=>`• ${m}`).join(`
`)}`;navigator.clipboard.writeText(y),_(!0),setTimeout(()=>_(!1),2e3)};return a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20},children:[a.jsxs("div",{children:[a.jsx("h1",{style:{fontSize:"1.35rem",fontWeight:800,color:"#101C35",margin:0},children:"AI Document Summarization"}),a.jsx("p",{style:{color:"#64748B",fontSize:"0.82rem",marginTop:4,margin:0},children:"Extractive executive summaries, key points, and department-specific perspectives."})]}),s&&a.jsxs("button",{onClick:d,className:"btn btn-outline",style:{padding:"8px 14px",fontSize:"0.78rem"},children:[x?a.jsx(yw,{size:14,color:"#10B981"}):a.jsx(gx,{size:14}),x?"Copied":"Copy"]})]}),a.jsx("div",{className:"metro-card",style:{marginBottom:20,padding:"14px 20px"},children:a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"},children:[a.jsx("span",{style:{fontSize:"0.82rem",fontWeight:700,color:"#101C35"},children:"Select Document:"}),a.jsx("div",{style:{flex:1,minWidth:280},children:a.jsx("select",{value:i,onChange:y=>r(Number(y.target.value)),className:"metro-input metro-select",style:{fontSize:"0.82rem",fontWeight:600},children:e.map(y=>a.jsxs("option",{value:y.id,children:["[",y.department,"] ",y.title," (v",y.version,")"]},y.id))})}),s&&a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsx("span",{className:"badge badge-teal",style:{fontSize:"0.7rem"},children:s.document.department}),a.jsx("span",{className:"badge badge-lavender",style:{fontSize:"0.7rem"},children:s.document.category})]})]})}),l?a.jsx("div",{style:{padding:"60px 0",textAlign:"center",color:"#27C6B5",fontWeight:600},children:"Generating operational summary..."}):s?a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{display:"flex",gap:6,borderBottom:"1px solid #E2E8F0",marginBottom:20},children:[a.jsx("button",{onClick:()=>f("overview"),style:{background:"none",border:"none",borderBottom:u==="overview"?"3px solid #27C6B5":"3px solid transparent",padding:"8px 16px",fontWeight:700,fontSize:"0.82rem",color:u==="overview"?"#101C35":"#64748B",cursor:"pointer"},children:"Executive Summary & Key Points"}),a.jsx("button",{onClick:()=>f("detailed"),style:{background:"none",border:"none",borderBottom:u==="detailed"?"3px solid #27C6B5":"3px solid transparent",padding:"8px 16px",fontWeight:700,fontSize:"0.82rem",color:u==="detailed"?"#101C35":"#64748B",cursor:"pointer"},children:"Detailed Breakdown"}),a.jsx("button",{onClick:()=>f("department"),style:{background:"none",border:"none",borderBottom:u==="department"?"3px solid #27C6B5":"3px solid transparent",padding:"8px 16px",fontWeight:700,fontSize:"0.82rem",color:u==="department"?"#101C35":"#64748B",cursor:"pointer"},children:"Department Lenses"}),a.jsx("button",{onClick:()=>f("actions"),style:{background:"none",border:"none",borderBottom:u==="actions"?"3px solid #27C6B5":"3px solid transparent",padding:"8px 16px",fontWeight:700,fontSize:"0.82rem",color:u==="actions"?"#101C35":"#64748B",cursor:"pointer"},children:"Actions & Deadlines"})]}),u==="overview"&&a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:18},children:[a.jsxs("div",{className:"metro-card",style:{borderLeft:"4px solid #27C6B5",padding:20},children:[a.jsxs("div",{style:{fontSize:"0.78rem",fontWeight:800,color:"#0F766E",textTransform:"uppercase",marginBottom:8,display:"flex",alignItems:"center",gap:6},children:[a.jsx(Rr,{size:15})," Summary Overview"]}),a.jsx("p",{style:{fontSize:"0.88rem",color:"#1E293B",lineHeight:1.7,margin:0},children:s.summary.short_summary}),a.jsxs("div",{style:{marginTop:14,paddingTop:12,borderTop:"1px solid #F1F5F9",display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[a.jsx("span",{style:{fontSize:"0.72rem",color:"#64748B",fontWeight:600},children:"Keywords:"}),s.summary.keywords.map((y,m)=>a.jsxs("span",{className:"badge badge-teal",style:{fontSize:"0.68rem",padding:"2px 8px"},children:["#",y]},m))]})]}),a.jsxs("div",{className:"metro-card",style:{padding:20},children:[a.jsx("h3",{style:{fontSize:"0.92rem",fontWeight:700,color:"#101C35",marginBottom:12},children:"Key Points"}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:s.summary.key_points.map((y,m)=>a.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10},children:[a.jsx("div",{style:{width:20,height:20,minWidth:20,borderRadius:"50%",background:"rgba(39, 198, 181, 0.18)",color:"#0F766E",fontWeight:800,fontSize:"0.7rem",display:"flex",alignItems:"center",justifyContent:"center",marginTop:2},children:m+1}),a.jsx("div",{style:{fontSize:"0.82rem",color:"#334155",lineHeight:1.5},children:y})]},m))})]})]}),u==="detailed"&&a.jsx("div",{className:"metro-card",style:{padding:20},children:a.jsx("div",{style:{whiteSpace:"pre-wrap",fontSize:"0.85rem",color:"#334155",lineHeight:1.8},children:s.summary.detailed_summary})}),u==="department"&&a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsxs("button",{onClick:()=>h("safety"),className:`btn ${p==="safety"?"btn-primary":"btn-outline"}`,style:{padding:"6px 14px",fontSize:"0.76rem"},children:[a.jsx(Wo,{size:13})," Safety"]}),a.jsxs("button",{onClick:()=>h("engineering"),className:`btn ${p==="engineering"?"btn-primary":"btn-outline"}`,style:{padding:"6px 14px",fontSize:"0.76rem"},children:[a.jsx($l,{size:13})," Engineering"]}),a.jsxs("button",{onClick:()=>h("operations"),className:`btn ${p==="operations"?"btn-primary":"btn-outline"}`,style:{padding:"6px 14px",fontSize:"0.76rem"},children:[a.jsx(bl,{size:13})," Operations"]}),a.jsxs("button",{onClick:()=>h("management"),className:`btn ${p==="management"?"btn-primary":"btn-outline"}`,style:{padding:"6px 14px",fontSize:"0.76rem"},children:[a.jsx(px,{size:13})," Management"]})]}),a.jsxs("div",{className:"metro-card",style:{borderLeft:"4px solid #B7A5F5",padding:20},children:[a.jsxs("div",{style:{fontSize:"0.76rem",fontWeight:800,color:"#6D28D9",textTransform:"uppercase",marginBottom:8},children:[p," Perspective"]}),a.jsxs("p",{style:{fontSize:"0.88rem",color:"#1E293B",lineHeight:1.7,margin:0},children:[p==="safety"&&s.summary.dept_safety_summary,p==="engineering"&&s.summary.dept_engineering_summary,p==="operations"&&s.summary.dept_operations_summary,p==="management"&&s.summary.dept_management_summary]})]})]}),u==="actions"&&a.jsxs("div",{className:"grid-2",style:{gap:16},children:[a.jsxs("div",{className:"metro-card",style:{padding:20},children:[a.jsx("h3",{style:{fontSize:"0.92rem",fontWeight:700,color:"#101C35",marginBottom:12},children:"Action Items"}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:s.summary.action_items.map((y,m)=>a.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:8,background:"#F8FAFC",padding:10,borderRadius:6},children:[a.jsx("input",{type:"checkbox",style:{marginTop:3}}),a.jsx("span",{style:{fontSize:"0.8rem",color:"#334155"},children:y})]},m))})]}),a.jsxs("div",{className:"metro-card",style:{padding:20},children:[a.jsx("h3",{style:{fontSize:"0.92rem",fontWeight:700,color:"#101C35",marginBottom:12},children:"Important Dates & Cycles"}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:s.summary.important_dates.map((y,m)=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,background:"#FAF5FF",padding:10,borderRadius:6},children:[a.jsx(mx,{size:14,color:"#7C3AED"}),a.jsx("span",{style:{fontSize:"0.8rem",fontWeight:600,color:"#5B21B6"},children:y})]},m))})]})]})]}):a.jsx("div",{style:{padding:"60px 0",textAlign:"center",color:"#64748B"},children:"Select a document to view summary."})]})}function Yw({initialQuestion:t}){const[e,n]=q.useState([]),[i,r]=q.useState(t||""),[s,o]=q.useState(!1),[l,c]=q.useState("en"),[u,f]=q.useState([]),[p,h]=q.useState(""),x=q.useRef(null);q.useEffect(()=>{M(),_()},[]),q.useEffect(()=>{var m;(m=x.current)==null||m.scrollIntoView({behavior:"smooth"})},[e,s]);const _=async()=>{try{const m=await rt.getDocuments();f(m.documents||[])}catch(m){console.error(m)}},M=async()=>{var m;try{const S=await rt.getChatHistory();if(((m=S.history)==null?void 0:m.length)>0){const P=[];S.history.forEach(A=>{P.push({sender:"user",text:A.question,timestamp:A.timestamp}),P.push({sender:"ai",text:A.answer,references:A.references||[],timestamp:A.timestamp,language:A.language||"en"})}),n(P)}else n([{sender:"ai",text:"Hello. Ask any question about metro SOPs, equipment tolerances, or emergency protocols.",references:[],language:"en"}])}catch(S){console.error(S)}},g=async m=>{const S=(m||i).trim();if(!S||s)return;const P={sender:"user",text:S,timestamp:new Date().toLocaleTimeString()};n(A=>[...A,P]),r(""),o(!0);try{const A=await rt.askAI(S,l,p?Number(p):null),C={sender:"ai",text:A.answer,references:A.references||[],confidence:A.confidence,language:A.language,timestamp:new Date().toLocaleTimeString()};n(b=>[...b,C])}catch(A){n(C=>[...C,{sender:"ai",text:"Error: "+A.message,references:[],language:"en"}])}finally{o(!1)}},d=async()=>{window.confirm("Clear chat history?")&&(await rt.clearChatHistory(),n([{sender:"ai",text:"History cleared. How can I help you?",references:[],language:"en"}]))},y=[{label:"Escalator Comb Clearance",q:"What is the clearance for escalator comb plates?",lang:"en"},{label:"CBTC Degraded Mode",q:"What is the speed limit in CBTC degraded mode?",lang:"en"},{label:"Tunnel Evacuation",q:"What is the tunnel evacuation protocol?",lang:"en"},{label:"എസ്കലേറ്റർ സുരക്ഷ",q:"എസ്കലേറ്റർ സുരക്ഷാ നിർദ്ദേശങ്ങൾ എന്തൊക്കെയാണ്?",lang:"ml"}];return a.jsxs("div",{className:"page-container",style:{display:"flex",flexDirection:"column",height:"calc(100vh - 68px)"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[a.jsx("h1",{style:{fontSize:"1.35rem",fontWeight:800,color:"#101C35",margin:0},children:"Ask AI"}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[a.jsxs("select",{value:p,onChange:m=>h(m.target.value),className:"metro-input metro-select",style:{width:180,fontSize:"0.78rem"},children:[a.jsx("option",{value:"",children:"All Documents"}),u.map(m=>a.jsxs("option",{value:m.id,children:[m.title.substring(0,24),"..."]},m.id))]}),a.jsxs("div",{style:{display:"flex",background:"#FFFFFF",border:"1px solid #E2E8F0",borderRadius:6,padding:2},children:[a.jsx("button",{onClick:()=>c("en"),style:{background:l==="en"?"#27C6B5":"transparent",color:l==="en"?"#101C35":"#64748B",fontWeight:700,fontSize:"0.72rem",border:"none",padding:"4px 10px",borderRadius:4,cursor:"pointer"},children:"EN"}),a.jsx("button",{onClick:()=>c("ml"),style:{background:l==="ml"?"#B7A5F5":"transparent",color:l==="ml"?"#101C35":"#64748B",fontWeight:700,fontSize:"0.72rem",border:"none",padding:"4px 10px",borderRadius:4,cursor:"pointer"},children:"ML"})]}),a.jsx("button",{onClick:d,className:"btn btn-outline",style:{padding:"6px 10px",fontSize:"0.74rem"},title:"Clear Chat",children:a.jsx(Ex,{size:13})})]})]}),a.jsx("div",{style:{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap"},children:y.map((m,S)=>a.jsx("button",{onClick:()=>{c(m.lang),g(m.q)},style:{background:"#FFFFFF",border:"1px solid #E2E8F0",padding:"3px 10px",borderRadius:14,fontSize:"0.72rem",color:"#334155",cursor:"pointer",fontWeight:500},children:m.label},S))}),a.jsxs("div",{className:"metro-card",style:{flex:1,overflowY:"auto",padding:16,marginBottom:12,display:"flex",flexDirection:"column",gap:14,background:"#FAFAFD"},children:[e.map((m,S)=>{const P=m.sender==="user";return a.jsx("div",{style:{display:"flex",justifyContent:P?"flex-end":"flex-start",gap:8},children:a.jsxs("div",{style:{maxWidth:"80%"},children:[a.jsx("div",{style:{padding:"10px 14px",borderRadius:P?"12px 12px 2px 12px":"12px 12px 12px 2px",background:P?"#101C35":"#FFFFFF",color:P?"#FFFFFF":"#1E293B",border:P?"none":"1px solid #E2E8F0",fontSize:"0.84rem",lineHeight:1.5,whiteSpace:"pre-wrap"},children:m.text}),!P&&m.references&&m.references.length>0&&a.jsxs("div",{style:{marginTop:6,background:"rgba(39, 198, 181, 0.08)",borderRadius:6,padding:"6px 10px",fontSize:"0.72rem",color:"#0F766E"},children:[a.jsx("strong",{children:"Source:"})," ",m.references[0].document_title," (Page ",m.references[0].page_number,")"]})]})},S)}),s&&a.jsx("div",{style:{color:"#64748B",fontSize:"0.78rem",padding:"6px 0"},children:"Thinking..."}),a.jsx("div",{ref:x})]}),a.jsxs("form",{onSubmit:m=>{m.preventDefault(),g()},style:{display:"flex",gap:8},children:[a.jsx("input",{type:"text",placeholder:l==="ml"?"ചോദ്യം ഇവിടെ ചോദിക്കുക...":"Ask a question...",value:i,onChange:m=>r(m.target.value),className:"metro-input",style:{flex:1,padding:"10px 14px",borderRadius:8,fontSize:"0.84rem"}}),a.jsx("button",{type:"submit",disabled:s||!i.trim(),className:"btn btn-primary",style:{padding:"0 18px",borderRadius:8},children:a.jsx(Uw,{size:15})})]})]})}function $w({initialQuery:t="escalator",onNavigate:e}){const[n,i]=q.useState(t),[r,s]=q.useState("All"),[o,l]=q.useState([]),[c,u]=q.useState(!1),[f,p]=q.useState(!1);q.useEffect(()=>{t&&h(t)},[t]);const h=async _=>{const M=(_||n).trim();if(M){u(!0),p(!0);try{const g=await rt.search(M,r);l(g.results||[])}catch(g){console.error(g)}finally{u(!1)}}},x=["escalator shear pin failure","CBTC degraded mode speed ceiling","tunnel evacuation ventilation protocol","traction inverter summer overheating"];return a.jsxs("div",{className:"page-container",children:[a.jsx("div",{style:{marginBottom:16},children:a.jsx("h1",{style:{fontSize:"1.35rem",fontWeight:800,color:"#101C35",margin:0},children:"Smart Search"})}),a.jsxs("div",{className:"metro-card",style:{padding:"16px 20px",marginBottom:18},children:[a.jsxs("form",{onSubmit:_=>{_.preventDefault(),h()},style:{display:"flex",gap:10,marginBottom:10},children:[a.jsxs("div",{style:{position:"relative",flex:1},children:[a.jsx(Go,{size:16,color:"#94A3B8",style:{position:"absolute",left:14,top:12}}),a.jsx("input",{type:"text",placeholder:"Search documents or operational procedures...",value:n,onChange:_=>i(_.target.value),className:"metro-input",style:{padding:"10px 14px 10px 38px",fontSize:"0.85rem"}})]}),a.jsxs("select",{value:r,onChange:_=>s(_.target.value),className:"metro-input metro-select",style:{width:160,fontSize:"0.82rem"},children:[a.jsx("option",{value:"All",children:"All Departments"}),a.jsx("option",{value:"Operations",children:"Operations"}),a.jsx("option",{value:"Engineering",children:"Engineering"}),a.jsx("option",{value:"Safety & Security",children:"Safety"}),a.jsx("option",{value:"HR & Finance",children:"HR"}),a.jsx("option",{value:"Management",children:"Management"})]}),a.jsx("button",{type:"submit",disabled:c,className:"btn btn-primary",style:{padding:"0 20px",fontSize:"0.82rem"},children:c?"...":"Search"})]}),a.jsx("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"},children:x.map((_,M)=>a.jsx("button",{type:"button",onClick:()=>{i(_),h(_)},style:{background:"#F1F5F9",border:"1px solid #E2E8F0",padding:"3px 10px",borderRadius:14,fontSize:"0.72rem",color:"#334155",cursor:"pointer"},children:_},M))})]}),a.jsx("div",{children:c?a.jsx("div",{style:{padding:"40px 0",textAlign:"center",color:"#27C6B5",fontWeight:600},children:"Searching..."}):f&&o.length===0?a.jsxs("div",{className:"metro-card",style:{textAlign:"center",padding:"40px 20px",color:"#64748B"},children:['No matches found for "',n,'".']}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:o.map(_=>a.jsxs("div",{className:"metro-card",style:{padding:16,borderLeft:`4px solid ${_.relevance_score>10?"#27C6B5":"#B7A5F5"}`},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[a.jsxs("div",{children:[a.jsx("span",{className:"badge badge-teal",style:{fontSize:"0.68rem",marginRight:6},children:_.department}),a.jsx("strong",{style:{fontSize:"0.95rem",color:"#101C35"},children:_.document_title}),a.jsxs("span",{style:{fontSize:"0.72rem",color:"#64748B",marginLeft:8},children:["Page ",_.page_number]})]}),a.jsxs("div",{style:{fontSize:"0.85rem",fontWeight:800,color:"#0F766E"},children:[_.relevance_score,"% match"]})]}),a.jsxs("div",{style:{background:"#F8FAFC",padding:10,borderRadius:6,fontSize:"0.82rem",color:"#334155",marginBottom:8},children:['"',_.snippet,'"']}),a.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:[a.jsxs("button",{onClick:()=>e("summarization",_.document_id),className:"btn btn-primary",style:{padding:"4px 10px",fontSize:"0.72rem"},children:[a.jsx(Rr,{size:12})," Summary"]}),a.jsxs("button",{onClick:()=>e("documents"),className:"btn btn-outline",style:{padding:"4px 10px",fontSize:"0.72rem"},children:["Document ",a.jsx(yr,{size:12})]})]})]},_.chunk_id))})})]})}const au={Department:"#101C35",Document:"#27C6B5",Equipment:"#B7A5F5",Incident:"#F59E0B"};function Kw({onNavigate:t}){const e=q.useRef(null),[n,i]=q.useState({nodes:[],links:[]}),[r,s]=q.useState(!0),[o,l]=q.useState(null),c=q.useRef([]),u=q.useRef([]),f=q.useRef(null),p=q.useRef({isDragging:!1,node:null});q.useEffect(()=>(h(),()=>{f.current&&cancelAnimationFrame(f.current)}),[]);const h=async()=>{try{s(!0);const m=await rt.getKnowledgeGraph();i(m),x(m)}catch(m){console.error(m)}finally{s(!1)}},x=m=>{const A=m.nodes.map((b,B)=>{const v=B/m.nodes.length*2*Math.PI,E=b.group==="Department"?70:b.group==="Equipment"?170:240;return{...b,x:400+Math.cos(v)*E+(Math.random()-.5)*30,y:250+Math.sin(v)*E+(Math.random()-.5)*30,vx:0,vy:0,radius:b.group==="Department"?24:b.group==="Equipment"?20:16}});c.current=A,u.current=m.links;const C=A.find(b=>b.group==="Equipment");C&&l(C),_()},_=()=>{const m=e.current;if(!m)return;const S=m.getContext("2d"),P=()=>{const A=c.current,C=u.current,b=m.width,B=m.height;C.forEach(v=>{const E=A.find(F=>F.id===v.source),k=A.find(F=>F.id===v.target);if(E&&k){const F=k.x-E.x,W=k.y-E.y,K=Math.sqrt(F*F+W*W)||1,H=(K-130)*.003,z=F/K*H,D=W/K*H;(!p.current.isDragging||p.current.node!==E)&&(E.vx+=z,E.vy+=D),(!p.current.isDragging||p.current.node!==k)&&(k.vx-=z,k.vy-=D)}});for(let v=0;v<A.length;v++)for(let E=v+1;E<A.length;E++){const k=A[v],F=A[E],W=F.x-k.x,K=F.y-k.y,H=Math.sqrt(W*W+K*K)||1;if(H<200){const z=(200-H)*.04,D=W/H*z,Y=K/H*z;k.vx-=D,k.vy-=Y,F.vx+=D,F.vy+=Y}}A.forEach(v=>{(!p.current.isDragging||p.current.node!==v)&&(v.vx+=(b/2-v.x)*8e-4,v.vy+=(B/2-v.y)*8e-4,v.vx*=.88,v.vy*=.88,v.x+=v.vx,v.y+=v.vy,v.x=Math.max(v.radius+10,Math.min(b-v.radius-10,v.x)),v.y=Math.max(v.radius+10,Math.min(B-v.radius-10,v.y)))}),S.clearRect(0,0,b,B),C.forEach(v=>{const E=A.find(F=>F.id===v.source),k=A.find(F=>F.id===v.target);if(E&&k){const F=o&&(o.id===E.id||o.id===k.id);S.beginPath(),S.moveTo(E.x,E.y),S.lineTo(k.x,k.y),S.strokeStyle=F?"#27C6B5":"#CBD5E1",S.lineWidth=F?2.2:1,S.stroke()}}),A.forEach(v=>{const E=o&&o.id===v.id,k=au[v.group]||"#101C35";S.beginPath(),S.arc(v.x,v.y,v.radius,0,2*Math.PI),S.fillStyle=k,S.fill(),S.lineWidth=E?3:1.5,S.strokeStyle=E?"#27C6B5":"#FFFFFF",S.stroke(),S.fillStyle="#101C35",S.font=E?"bold 11px Plus Jakarta Sans":"10px Plus Jakarta Sans",S.textAlign="center",S.fillText(v.label,v.x,v.y+v.radius+12)}),f.current=requestAnimationFrame(P)};f.current=requestAnimationFrame(P)},M=m=>{const S=e.current;if(!S)return;const P=S.getBoundingClientRect(),A=m.clientX-P.left,C=m.clientY-P.top,b=c.current.find(B=>{const v=B.x-A,E=B.y-C;return Math.sqrt(v*v+E*E)<=B.radius+6});b&&(p.current={isDragging:!0,node:b},l(b))},g=m=>{if(!p.current.isDragging||!p.current.node)return;const P=e.current.getBoundingClientRect();p.current.node.x=m.clientX-P.left,p.current.node.y=m.clientY-P.top,p.current.node.vx=0,p.current.node.vy=0},d=()=>{p.current={isDragging:!1,node:null}},y=o?u.current.filter(m=>m.source===o.id||m.target===o.id):[];return a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16},children:[a.jsx("h1",{style:{fontSize:"1.35rem",fontWeight:800,color:"#101C35",margin:0},children:"Knowledge Graph"}),a.jsx("div",{style:{display:"flex",gap:10,background:"#FFFFFF",padding:"6px 12px",borderRadius:8,border:"1px solid #E2E8F0"},children:Object.entries(au).map(([m,S])=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontSize:"0.72rem",fontWeight:600,color:"#334155"},children:[a.jsx("div",{style:{width:8,height:8,borderRadius:"50%",background:S}}),m]},m))})]}),a.jsxs("div",{className:"grid-2",style:{gridTemplateColumns:"1.8fr 1fr"},children:[a.jsx("div",{className:"metro-card",style:{padding:8},children:a.jsx("canvas",{ref:e,width:800,height:500,onMouseDown:M,onMouseMove:g,onMouseUp:d,style:{width:"100%",height:"500px",background:"#F8FAFC",borderRadius:10,cursor:"grab"}})}),a.jsx("div",{className:"metro-card",style:{padding:18},children:o?a.jsxs("div",{children:[a.jsx("span",{className:"badge",style:{background:au[o.group],color:"#FFFFFF",fontSize:"0.68rem",marginBottom:8},children:o.group}),a.jsx("h3",{style:{fontSize:"1.15rem",fontWeight:800,color:"#101C35",margin:"6px 0"},children:o.label}),a.jsx("p",{style:{fontSize:"0.8rem",color:"#475569",marginBottom:14},children:o.details}),a.jsxs("div",{style:{borderTop:"1px solid #E2E8F0",paddingTop:12,marginBottom:14},children:[a.jsxs("div",{style:{fontSize:"0.74rem",fontWeight:700,color:"#101C35",marginBottom:8},children:["Connections (",y.length,"):"]}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:y.map((m,S)=>{const P=m.source===o.id?m.target:m.source,A=c.current.find(C=>C.id===P);return a.jsxs("div",{onClick:()=>A&&l(A),style:{background:"#F8FAFC",padding:"6px 10px",borderRadius:6,cursor:"pointer",fontSize:"0.76rem",color:"#1E293B",display:"flex",justifyContent:"space-between"},children:[a.jsx("span",{style:{fontWeight:600},children:(A==null?void 0:A.label)||P}),a.jsx("span",{style:{color:"#0F766E",fontSize:"0.68rem",fontWeight:700},children:m.label})]},S)})})]}),a.jsxs("button",{onClick:()=>t("search",o.label),className:"btn btn-primary",style:{width:"100%",fontSize:"0.78rem",padding:"8px"},children:[a.jsx(Rr,{size:13})," Search Related Records"]})]}):a.jsx("div",{style:{textAlign:"center",padding:"80px 20px",color:"#64748B",fontSize:"0.85rem"},children:"Click any node to inspect relationships."})})]})]})}function Zw({onNavigate:t}){const[e,n]=q.useState([]),[i,r]=q.useState(""),[s,o]=q.useState(!0);q.useEffect(()=>{l()},[]);const l=async(f="")=>{try{o(!0);const p=await rt.getDocumentMemory(f);n(p.memories||[])}catch(p){console.error(p)}finally{o(!1)}},c=f=>{f.preventDefault(),l(i)},u=["Escalator","CBTC","Inverter"];return a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{marginBottom:20},children:[a.jsx("h1",{style:{fontSize:"1.35rem",fontWeight:800,color:"#101C35",margin:0},children:"Intelligent Document Memory"}),a.jsx("p",{style:{color:"#64748B",fontSize:"0.82rem",marginTop:4,margin:0},children:"Connects historical incidents with verified root causes, engineering solutions, and governing SOPs."})]}),a.jsxs("div",{className:"metro-card",style:{padding:"16px 20px",marginBottom:20},children:[a.jsxs("form",{onSubmit:c,style:{display:"flex",gap:10,marginBottom:10},children:[a.jsxs("div",{style:{position:"relative",flex:1},children:[a.jsx(Go,{size:16,color:"#94A3B8",style:{position:"absolute",left:14,top:12}}),a.jsx("input",{type:"text",placeholder:"Search previous incidents (e.g. 'escalator failure', 'inverter overheating')...",value:i,onChange:f=>r(f.target.value),className:"metro-input",style:{paddingLeft:38,fontSize:"0.85rem"}})]}),a.jsx("button",{type:"submit",className:"btn btn-primary",style:{padding:"0 20px",fontSize:"0.82rem"},children:"Search Memory"})]}),a.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[a.jsx("span",{style:{fontSize:"0.72rem",color:"#64748B",fontWeight:600},children:"Quick Filter:"}),u.map(f=>a.jsx("button",{onClick:()=>{r(f),l(f)},style:{background:"#F1F5F9",border:"1px solid #E2E8F0",padding:"3px 10px",borderRadius:16,fontSize:"0.72rem",color:"#334155",cursor:"pointer",fontWeight:600},children:f},f))]})]}),s?a.jsx("div",{style:{padding:"60px 0",textAlign:"center",color:"#6D28D9",fontWeight:600},children:"Loading document memory..."}):e.length===0?a.jsxs("div",{className:"metro-card",style:{textAlign:"center",padding:"50px 20px",color:"#64748B"},children:['No memory cases found for "',i,'".']}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:18},children:e.map(f=>{var p;return a.jsxs("div",{className:"metro-card",style:{borderLeft:"4px solid #B7A5F5",padding:20},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:2},children:[a.jsx("span",{className:"badge badge-lavender",style:{fontSize:"0.7rem"},children:"Incident Memory"}),a.jsx("span",{style:{fontSize:"0.72rem",color:"#64748B"},children:f.incident_date})]}),a.jsx("h3",{style:{fontSize:"1.1rem",fontWeight:800,color:"#101C35",margin:0},children:f.incident_title}),a.jsxs("div",{style:{fontSize:"0.78rem",color:"#0F766E",fontWeight:600},children:["Asset: ",f.equipment_involved]})]}),a.jsx("button",{onClick:()=>t("ask-ai",`Explain the solution for ${f.incident_title}`),className:"btn btn-outline",style:{padding:"6px 12px",fontSize:"0.74rem"},children:"Ask AI →"})]}),a.jsxs("div",{className:"grid-2",style:{gap:12,marginBottom:12},children:[a.jsxs("div",{style:{background:"#FFF1F2",padding:12,borderRadius:8,border:"1px solid #FFE4E6"},children:[a.jsxs("div",{style:{fontSize:"0.72rem",fontWeight:700,color:"#BE123C",marginBottom:4,display:"flex",alignItems:"center",gap:4},children:[a.jsx(Za,{size:13})," Root Cause:"]}),a.jsx("p",{style:{fontSize:"0.8rem",color:"#881337",margin:0},children:f.root_cause})]}),a.jsxs("div",{style:{background:"#F0FDF4",padding:12,borderRadius:8,border:"1px solid #DCFCE7"},children:[a.jsxs("div",{style:{fontSize:"0.72rem",fontWeight:700,color:"#15803D",marginBottom:4,display:"flex",alignItems:"center",gap:4},children:[a.jsx($l,{size:13})," Resolution:"]}),a.jsx("p",{style:{fontSize:"0.8rem",color:"#14532D",margin:0},children:f.resolution})]})]}),a.jsxs("div",{style:{background:"#FAF5FF",padding:"10px 14px",borderRadius:8,border:"1px solid #E9D5FF",marginBottom:12},children:[a.jsxs("div",{style:{fontSize:"0.72rem",fontWeight:700,color:"#6D28D9",marginBottom:2,display:"flex",alignItems:"center",gap:4},children:[a.jsx(_x,{size:13})," Operational Insight:"]}),a.jsx("p",{style:{fontSize:"0.82rem",color:"#4C1D95",margin:0},children:f.operational_insight})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:"0.72rem",color:"#64748B",fontWeight:600},children:"Governing Docs:"}),(p=f.related_docs)==null?void 0:p.map(h=>a.jsxs("button",{onClick:()=>t("summarization",h.id),style:{background:"#FFFFFF",border:"1px solid #CBD5E1",borderRadius:6,padding:"4px 10px",cursor:"pointer",display:"flex",alignItems:"center",gap:6,fontSize:"0.74rem",color:"#101C35"},children:[a.jsx(Ns,{size:12,color:"#0F766E"}),a.jsx("span",{children:h.title})]},h.id))]})]},f.id)})})]})}function Qw({onNavigate:t}){const[e,n]=q.useState([]),[i,r]=q.useState(!0),[s,o]=q.useState(null);q.useEffect(()=>{l()},[]);const l=async()=>{try{r(!0);const u=await rt.getConflicts();n(u.conflicts||[])}catch(u){console.error("Failed to load conflicts:",u)}finally{r(!1)}},c=async(u,f)=>{try{o(u),await rt.verifyConflict(u,f),await l()}catch(p){alert("Error updating conflict status: "+p.message)}finally{o(null)}};return a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20},children:[a.jsxs("div",{children:[a.jsx("h1",{style:{fontSize:"1.35rem",fontWeight:800,color:"#101C35",margin:0},children:"Document Conflict Detection"}),a.jsx("p",{style:{color:"#64748B",fontSize:"0.82rem",marginTop:4,margin:0},children:"Cross-checks operational rules and flags version or instruction discrepancies."})]}),a.jsx("span",{className:"badge badge-warning",style:{fontSize:"0.74rem"},children:"Human Verification Active"})]}),i?a.jsx("div",{style:{padding:"60px 0",textAlign:"center",color:"#D97706",fontWeight:600},children:"Scanning documents for conflicts..."}):e.length===0?a.jsx("div",{className:"metro-card",style:{textAlign:"center",padding:"50px 20px",color:"#64748B"},children:"No document conflicts detected."}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:18},children:e.map(u=>{var p,h;const f=u.status==="pending_human_verification";return a.jsxs("div",{className:"metro-card",style:{borderLeft:`4px solid ${f?"#EF4444":"#10B981"}`,padding:20},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[a.jsx("span",{className:"badge badge-danger",style:{fontSize:"0.7rem"},children:u.conflict_type}),a.jsx("h3",{style:{fontSize:"1.05rem",fontWeight:700,color:"#101C35",margin:0},children:u.title})]}),a.jsx("div",{children:f?a.jsxs("button",{onClick:()=>c(u.id,"verified"),disabled:s===u.id,className:"btn btn-primary",style:{padding:"6px 14px",fontSize:"0.76rem"},children:[a.jsx(wx,{size:14})," Verify & Accept v",u.doc2_version]}):a.jsxs("span",{style:{fontSize:"0.78rem",color:"#059669",fontWeight:700,display:"flex",alignItems:"center",gap:4},children:[a.jsx($i,{size:15})," Verified"]})})]}),a.jsx("div",{style:{fontSize:"0.82rem",color:"#475569",marginBottom:14},children:u.conflict_description}),a.jsxs("div",{className:"grid-2",style:{gap:14},children:[a.jsxs("div",{style:{background:"#FFF1F2",padding:12,borderRadius:8,border:"1px solid #FFE4E6"},children:[a.jsxs("div",{style:{fontSize:"0.72rem",fontWeight:700,color:"#BE123C",marginBottom:4},children:["Document 1 (v",u.doc1_version,") — ",(p=u.doc1)==null?void 0:p.title]}),a.jsxs("div",{style:{fontSize:"0.8rem",color:"#881337",fontStyle:"italic"},children:['"',u.doc1_text,'"']})]}),a.jsxs("div",{style:{background:"#F0FDF4",padding:12,borderRadius:8,border:"1px solid #DCFCE7"},children:[a.jsxs("div",{style:{fontSize:"0.72rem",fontWeight:700,color:"#15803D",marginBottom:4},children:["Document 2 (v",u.doc2_version,") — ",(h=u.doc2)==null?void 0:h.title]}),a.jsxs("div",{style:{fontSize:"0.8rem",color:"#14532D",fontStyle:"italic"},children:['"',u.doc2_text,'"']})]})]})]},u.id)})})]})}function Jw({onNavigate:t}){const[e,n]=q.useState([]),[i,r]=q.useState(!0);q.useEffect(()=>{s()},[]);const s=async()=>{try{r(!0);const o=await rt.getHiddenKnowledge();n(o.discoveries||[])}catch(o){console.error(o)}finally{r(!1)}};return a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{marginBottom:20},children:[a.jsx("h1",{style:{fontSize:"1.35rem",fontWeight:800,color:"#101C35",margin:0},children:"Hidden Knowledge Discovery"}),a.jsx("p",{style:{color:"#64748B",fontSize:"0.82rem",marginTop:4,margin:0},children:"Identifies recurring failure patterns across stations and recommends preventive actions."})]}),i?a.jsx("div",{style:{padding:"60px 0",textAlign:"center",color:"#27C6B5",fontWeight:600},children:"Analyzing recurring patterns..."}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:18},children:e.map(o=>{var l;return a.jsxs("div",{className:"metro-card",style:{borderLeft:"4px solid #27C6B5",padding:20},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:4},children:[a.jsxs("span",{className:"badge badge-teal",style:{fontSize:"0.68rem"},children:[a.jsx(Iw,{size:11})," ",o.recurrence_count," Recurrences"]}),a.jsxs("span",{className:"badge",style:{background:o.risk_level==="High"?"#FEF2F2":"#FFFBEB",color:o.risk_level==="High"?"#DC2626":"#B45309",fontSize:"0.68rem"},children:[o.risk_level," Risk"]})]}),a.jsx("h3",{style:{fontSize:"1.1rem",fontWeight:800,color:"#101C35",margin:0},children:o.pattern_title}),a.jsxs("div",{style:{fontSize:"0.78rem",color:"#0F766E",fontWeight:600},children:["Equipment: ",o.equipment]})]}),a.jsxs("button",{onClick:()=>t("ask-ai",`How do we prevent ${o.pattern_title}?`),className:"btn btn-outline",style:{padding:"6px 12px",fontSize:"0.74rem"},children:[a.jsx(Rr,{size:13,color:"#27C6B5"})," AI Analysis"]})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:12},children:[a.jsx("span",{style:{fontSize:"0.72rem",color:"#64748B",fontWeight:600},children:"Locations:"}),(l=o.stations_involved)==null?void 0:l.map((c,u)=>a.jsx("span",{className:"badge badge-neutral",style:{fontSize:"0.68rem"},children:c},u))]}),a.jsxs("div",{style:{background:"#F8FAFC",padding:12,borderRadius:8,marginBottom:10,fontSize:"0.82rem",color:"#334155"},children:[a.jsx("strong",{children:"Finding:"})," ",o.discovery_insight]}),a.jsxs("div",{style:{background:"#ECFDF5",padding:12,borderRadius:8,marginBottom:12,border:"1px solid #A7F3D0"},children:[a.jsxs("div",{style:{fontSize:"0.74rem",fontWeight:700,color:"#065F46",marginBottom:2,display:"flex",alignItems:"center",gap:4},children:[a.jsx(Bw,{size:14})," Preventive Action:"]}),a.jsx("p",{style:{fontSize:"0.82rem",color:"#064E3B",margin:0},children:o.recommended_prevention})]}),o.supporting_docs&&o.supporting_docs.length>0&&a.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[a.jsx("span",{style:{fontSize:"0.72rem",color:"#64748B",fontWeight:600},children:"Reports:"}),o.supporting_docs.map(c=>a.jsxs("button",{onClick:()=>t("summarization",c.id),style:{background:"#FFFFFF",border:"1px solid #CBD5E1",borderRadius:6,padding:"3px 8px",fontSize:"0.72rem",color:"#101C35",cursor:"pointer",display:"flex",alignItems:"center",gap:4},children:[a.jsx(Ns,{size:11,color:"#0F766E"}),a.jsx("span",{children:c.title})]},c.id))]})]},o.id)})})]})}function eT({onNavigate:t}){const[e,n]=q.useState([]),[i,r]=q.useState(!0),[s,o]=q.useState("All"),[l,c]=q.useState("All");q.useEffect(()=>{u()},[s,l]);const u=async()=>{try{r(!0);const p=await rt.getAlerts(s,l);n(p.alerts||[])}catch(p){console.error(p)}finally{r(!1)}},f=async p=>{try{await rt.acknowledgeAlert(p),u()}catch(h){alert("Error: "+h.message)}};return a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16},children:[a.jsx("h1",{style:{fontSize:"1.35rem",fontWeight:800,color:"#101C35",margin:0},children:"Compliance & Alerts"}),a.jsxs("div",{style:{display:"flex",gap:10},children:[a.jsxs("select",{value:s,onChange:p=>o(p.target.value),className:"metro-input metro-select",style:{width:140,fontSize:"0.78rem"},children:[a.jsx("option",{value:"All",children:"All Depts"}),a.jsx("option",{value:"Operations",children:"Operations"}),a.jsx("option",{value:"Engineering",children:"Engineering"}),a.jsx("option",{value:"Safety & Security",children:"Safety"}),a.jsx("option",{value:"Management",children:"Management"})]}),a.jsxs("select",{value:l,onChange:p=>c(p.target.value),className:"metro-input metro-select",style:{width:130,fontSize:"0.78rem"},children:[a.jsx("option",{value:"All",children:"All Severities"}),a.jsx("option",{value:"Critical",children:"Critical"}),a.jsx("option",{value:"High",children:"High"}),a.jsx("option",{value:"Medium",children:"Medium"})]})]})]}),i?a.jsx("div",{style:{padding:"40px 0",textAlign:"center",color:"#EF4444",fontSize:"0.85rem"},children:"Loading alerts..."}):e.length===0?a.jsx("div",{className:"metro-card",style:{textAlign:"center",padding:"40px 20px",color:"#64748B"},children:"No active alerts."}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:e.map(p=>{const h=p.is_read===1,x=p.severity==="Critical";return a.jsxs("div",{className:"metro-card",style:{padding:"14px 18px",borderLeft:`4px solid ${h?"#CBD5E1":x?"#EF4444":"#F59E0B"}`,display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:4},children:[a.jsx("span",{className:"badge badge-danger",style:{fontSize:"0.65rem"},children:p.severity}),a.jsx("span",{className:"badge badge-teal",style:{fontSize:"0.65rem"},children:p.department}),a.jsxs("span",{style:{fontSize:"0.72rem",color:"#64748B",display:"inline-flex",alignItems:"center",gap:3},children:[a.jsx(mx,{size:12})," Due: ",p.due_date]})]}),a.jsx("strong",{style:{fontSize:"0.92rem",color:"#101C35"},children:p.title})]}),a.jsxs("div",{style:{display:"flex",gap:6},children:[p.related_doc_id&&a.jsx("button",{onClick:()=>t("summarization",p.related_doc_id),className:"btn btn-outline",style:{padding:"5px 10px",fontSize:"0.72rem"},children:"View SOP"}),h?a.jsx("span",{style:{fontSize:"0.72rem",color:"#10B981",fontWeight:700},children:"Done"}):a.jsxs("button",{onClick:()=>f(p.id),className:"btn btn-primary",style:{padding:"5px 12px",fontSize:"0.72rem"},children:[a.jsx($i,{size:13})," Acknowledge"]})]})]},p.id)})})]})}function tT({onNavigate:t,user:e}){var C,b,B,v,E,k,F,W,K,H;const[n,i]=q.useState((e==null?void 0:e.department)||"Operations"),[r,s]=q.useState(null),[o,l]=q.useState(!0),[c,u]=q.useState(!1),[f,p]=q.useState(null),[h,x]=q.useState(!1),[_,M]=q.useState(!1),[g,d]=q.useState({}),y=[{id:"Operations",label:"Operations",icon:bl},{id:"Engineering",label:"Engineering",icon:$l},{id:"Safety & Security",label:"Safety",icon:Wo},{id:"Management",label:"Management",icon:Jf},{id:"HR & Finance",label:"HR",icon:jw}];q.useEffect(()=>{m(n)},[n]);const m=async z=>{try{l(!0);const D=await rt.getDepartmentWorkspace(z);s(D)}catch(D){console.error(D)}finally{l(!1)}},S=async()=>{var z,D;try{x(!0);const Y=await rt.generateShiftHandover({shift_name:`${n} Shift Handover (${new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})})`,department:n,outgoing_officer:(e==null?void 0:e.full_name)||"Outgoing Controller",incoming_officer:"Relief Supervisor",station_sector:"Metro Mainline Corridor (Sector 1 & 2)"});p(Y);const ee={};(D=(z=Y.structured)==null?void 0:z.checklist)==null||D.forEach((oe,Ee)=>{ee[Ee]=oe.done}),d(ee),u(!0)}catch(Y){alert("Error generating shift handover: "+Y.message)}finally{x(!1)}},P=()=>{f!=null&&f.briefing_markdown&&(navigator.clipboard.writeText(f.briefing_markdown),M(!0),setTimeout(()=>M(!1),2500))},A=z=>{d(D=>({...D,[z]:!D[z]}))};return a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16},children:[a.jsxs("div",{children:[a.jsx("h1",{style:{fontSize:"1.35rem",fontWeight:800,color:"#101C35",margin:0},children:"Department Workspace"}),a.jsxs("span",{style:{fontSize:"0.78rem",color:"#64748B"},children:[n," Operational Portal & Dynamic Knowledge Base"]})]}),a.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center"},children:[a.jsxs("button",{onClick:S,disabled:h,className:"btn btn-primary",style:{display:"flex",alignItems:"center",gap:6,padding:"7px 14px",borderRadius:8,fontSize:"0.78rem",fontWeight:700,background:"#101C35",borderColor:"#101C35"},children:[a.jsx(xm,{size:14,color:"#27C6B5"}),a.jsx("span",{children:h?"Synthesizing...":"Generate Shift Handover"})]}),a.jsx("div",{style:{display:"flex",gap:4},children:y.map(z=>{const D=z.icon,Y=n===z.id;return a.jsxs("button",{onClick:()=>i(z.id),style:{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",borderRadius:8,background:Y?"#101C35":"#FFFFFF",color:Y?"#FFFFFF":"#334155",border:Y?"1px solid #101C35":"1px solid #E2E8F0",cursor:"pointer",fontWeight:700,fontSize:"0.78rem"},children:[a.jsx(D,{size:14,color:Y?"#27C6B5":"#64748B"}),a.jsx("span",{children:z.label})]},z.id)})})]})]}),o?a.jsx("div",{style:{padding:"50px 0",textAlign:"center",color:"#27C6B5",fontSize:"0.85rem"},children:"Loading workspace..."}):r?a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"grid-4",style:{marginBottom:16},children:[a.jsxs("div",{className:"metro-card",style:{padding:"14px 18px",borderLeft:"4px solid #27C6B5"},children:[a.jsx("div",{style:{fontSize:"0.72rem",color:"#64748B",fontWeight:600},children:"Active Documents"}),a.jsx("div",{style:{fontSize:"1.5rem",fontWeight:800,color:"#101C35"},children:r.metrics.active_documents})]}),a.jsxs("div",{className:"metro-card",style:{padding:"14px 18px",borderLeft:"4px solid #EF4444"},children:[a.jsx("div",{style:{fontSize:"0.72rem",color:"#64748B",fontWeight:600},children:"Pending Actions"}),a.jsx("div",{style:{fontSize:"1.5rem",fontWeight:800,color:"#DC2626"},children:r.metrics.pending_actions})]}),a.jsxs("div",{className:"metro-card",style:{padding:"14px 18px",borderLeft:"4px solid #10B981"},children:[a.jsx("div",{style:{fontSize:"0.72rem",color:"#64748B",fontWeight:600},children:"Compliance Score"}),a.jsx("div",{style:{fontSize:"1.5rem",fontWeight:800,color:"#059669"},children:r.metrics.compliance_score})]}),a.jsxs("div",{className:"metro-card",style:{padding:"14px 18px",borderLeft:"4px solid #B7A5F5"},children:[a.jsx("div",{style:{fontSize:"0.72rem",color:"#64748B",fontWeight:600},children:"Safety Audit"}),a.jsx("div",{style:{fontSize:"1.2rem",fontWeight:800,color:"#6D28D9",marginTop:3},children:r.metrics.safety_audit_status})]})]}),a.jsxs("div",{className:"grid-2",style:{gridTemplateColumns:"1.4fr 1fr"},children:[a.jsxs("div",{className:"metro-card",style:{padding:18},children:[a.jsxs("h3",{style:{fontSize:"0.9rem",fontWeight:700,color:"#101C35",marginBottom:12},children:["Documents (",((C=r.documents)==null?void 0:C.length)||0,")"]}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:(b=r.documents)==null?void 0:b.map(z=>a.jsxs("div",{style:{padding:10,background:"#F8FAFC",borderRadius:6,display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:"0.82rem",fontWeight:700,color:"#101C35"},children:z.title}),a.jsxs("div",{style:{fontSize:"0.7rem",color:"#64748B"},children:[z.category," • v",z.version]})]}),a.jsxs("button",{onClick:()=>t("summarization",z.id),className:"btn btn-outline",style:{padding:"4px 10px",fontSize:"0.72rem"},children:[a.jsx(Rr,{size:12,color:"#27C6B5"})," Summary"]})]},z.id))})]}),a.jsxs("div",{className:"metro-card",style:{padding:18},children:[a.jsxs("h3",{style:{fontSize:"0.9rem",fontWeight:700,color:"#101C35",marginBottom:12},children:["Alerts (",((B=r.alerts)==null?void 0:B.length)||0,")"]}),((v=r.alerts)==null?void 0:v.length)===0?a.jsx("div",{style:{fontSize:"0.8rem",color:"#64748B",textAlign:"center",padding:"20px 0"},children:"No active alerts."}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:(E=r.alerts)==null?void 0:E.map(z=>a.jsxs("div",{style:{padding:10,borderRadius:6,background:z.severity==="Critical"?"#FEF2F2":"#FFFBEB",fontSize:"0.78rem"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:2},children:[a.jsx("span",{className:"badge badge-danger",style:{fontSize:"0.62rem"},children:z.severity}),a.jsx("span",{style:{fontSize:"0.68rem",color:"#991B1B"},children:z.due_date})]}),a.jsx("strong",{style:{color:"#101C35"},children:z.title})]},z.id))})]})]})]}):a.jsx("div",{className:"metro-card",style:{textAlign:"center",padding:"40px 20px",color:"#64748B"},children:"No workspace data."}),c&&f&&a.jsx("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,backgroundColor:"rgba(16, 28, 53, 0.65)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},children:a.jsxs("div",{className:"metro-card",style:{width:"100%",maxWidth:820,maxHeight:"90vh",display:"flex",flexDirection:"column",padding:0,overflow:"hidden",boxShadow:"0 25px 50px -12px rgba(0, 0, 0, 0.25)"},children:[a.jsxs("div",{style:{padding:"16px 20px",borderBottom:"1px solid #E2E8F0",display:"flex",justifyContent:"space-between",alignItems:"center",background:"#F8FAFC"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx(xm,{size:22,color:"#27C6B5"}),a.jsxs("div",{children:[a.jsx("h3",{style:{fontSize:"1rem",fontWeight:800,color:"#101C35",margin:0},children:"Smart Shift Handover Briefing Dossier"}),a.jsxs("span",{style:{fontSize:"0.72rem",color:"#64748B"},children:[f.shift_title," • Generated ",f.generated_at]})]})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[a.jsxs("button",{onClick:P,className:"btn btn-outline",style:{padding:"6px 12px",fontSize:"0.75rem",display:"flex",alignItems:"center",gap:6},children:[a.jsx(gx,{size:13}),a.jsx("span",{children:_?"Copied!":"Copy Dossier"})]}),a.jsx("button",{onClick:()=>window.print(),className:"btn btn-outline",style:{padding:"6px 10px",fontSize:"0.75rem",display:"flex",alignItems:"center"},title:"Print Briefing",children:a.jsx(Fw,{size:13})}),a.jsx("button",{onClick:()=>u(!1),style:{background:"none",border:"none",cursor:"pointer",color:"#64748B",padding:4},children:a.jsx(as,{size:20})})]})]}),a.jsxs("div",{style:{padding:"20px",overflowY:"auto",display:"flex",flexDirection:"column",gap:18},children:[a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:10},children:[a.jsxs("div",{style:{padding:12,background:"#F1F5F9",borderRadius:8},children:[a.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",fontWeight:600},children:"Active Alerts"}),a.jsx("div",{style:{fontSize:"1.25rem",fontWeight:800,color:"#DC2626"},children:((k=f.structured)==null?void 0:k.active_alerts_count)||0})]}),a.jsxs("div",{style:{padding:12,background:"#F1F5F9",borderRadius:8},children:[a.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",fontWeight:600},children:"Corridor Status"}),a.jsx("div",{style:{fontSize:"0.9rem",fontWeight:800,color:"#0F766E",marginTop:4},children:"Revenue / Advisory"})]}),a.jsxs("div",{style:{padding:12,background:"#F1F5F9",borderRadius:8},children:[a.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",fontWeight:600},children:"Outgoing Lead"}),a.jsx("div",{style:{fontSize:"0.82rem",fontWeight:700,color:"#101C35",marginTop:4},children:f.outgoing_officer})]}),a.jsxs("div",{style:{padding:12,background:"#F1F5F9",borderRadius:8},children:[a.jsx("div",{style:{fontSize:"0.68rem",color:"#64748B",fontWeight:600},children:"Incoming Lead"}),a.jsx("div",{style:{fontSize:"0.82rem",fontWeight:700,color:"#101C35",marginTop:4},children:f.incoming_officer})]})]}),a.jsxs("div",{children:[a.jsxs("h4",{style:{fontSize:"0.85rem",fontWeight:700,color:"#101C35",marginBottom:8,display:"flex",alignItems:"center",gap:6},children:[a.jsx(bl,{size:15,color:"#27C6B5"})," Infrastructure & Critical Asset Status"]}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:(W=(F=f.structured)==null?void 0:F.equipment_status)==null?void 0:W.map((z,D)=>a.jsxs("div",{style:{padding:10,borderRadius:6,border:"1px solid #E2E8F0",background:"#FAFAFA"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4},children:[a.jsx("span",{style:{fontSize:"0.78rem",fontWeight:700,color:"#101C35"},children:z.asset}),a.jsx("span",{style:{fontSize:"0.65rem",padding:"1px 6px",borderRadius:4,background:z.status.includes("Caution")?"#FEF3C7":"#DCFCE7",color:z.status.includes("Caution")?"#92400E":"#166534",fontWeight:700},children:z.status})]}),a.jsx("p",{style:{margin:0,fontSize:"0.72rem",color:"#475569",lineHeight:1.4},children:z.detail})]},D))})]}),a.jsxs("div",{children:[a.jsxs("h4",{style:{fontSize:"0.85rem",fontWeight:700,color:"#101C35",marginBottom:8,display:"flex",alignItems:"center",gap:6},children:[a.jsx($i,{size:15,color:"#10B981"})," Mandatory Incoming Shift Checklist"]}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:(H=(K=f.structured)==null?void 0:K.checklist)==null?void 0:H.map((z,D)=>a.jsxs("div",{onClick:()=>A(D),style:{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",borderRadius:6,background:g[D]?"#F0FDF4":"#F8FAFC",border:g[D]?"1px solid #BBF7D0":"1px solid #E2E8F0",cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:!!g[D],onChange:()=>{},style:{cursor:"pointer"}}),a.jsx("span",{style:{fontSize:"0.76rem",color:g[D]?"#166534":"#1E293B",textDecoration:g[D]?"line-through":"none",fontWeight:g[D]?500:600,flex:1},children:z.task}),a.jsx("span",{style:{fontSize:"0.62rem",fontWeight:700,padding:"1px 6px",borderRadius:4,background:z.priority==="Critical"?"#FEE2E2":"#E2E8F0",color:z.priority==="Critical"?"#991B1B":"#475569"},children:z.priority})]},D))})]}),a.jsxs("div",{children:[a.jsxs("h4",{style:{fontSize:"0.85rem",fontWeight:700,color:"#101C35",marginBottom:6,display:"flex",alignItems:"center",gap:6},children:[a.jsx(Ns,{size:15,color:"#64748B"})," Complete Official Dossier Document"]}),a.jsx("pre",{style:{margin:0,padding:12,background:"#0F172A",color:"#E2E8F0",borderRadius:6,fontSize:"0.72rem",fontFamily:"monospace",whiteSpace:"pre-wrap",maxHeight:180,overflowY:"auto"},children:f.briefing_markdown})]})]}),a.jsx("div",{style:{padding:"12px 20px",borderTop:"1px solid #E2E8F0",display:"flex",justifyContent:"flex-end",background:"#F8FAFC"},children:a.jsx("button",{onClick:()=>u(!1),className:"btn btn-primary",style:{padding:"6px 16px",fontSize:"0.78rem"},children:"Close & Acknowledge Handover"})})]})})]})}function nT({user:t,onUpdateUser:e,onLogout:n}){const[i,r]=q.useState((t==null?void 0:t.full_name)||""),[s,o]=q.useState((t==null?void 0:t.department)||"Operations"),[l,c]=q.useState((t==null?void 0:t.language_pref)||"en"),[u,f]=q.useState(""),[p,h]=q.useState(""),[x,_]=q.useState(""),[M,g]=q.useState(!1),[d,y]=q.useState(!1),[m,S]=q.useState(""),[P,A]=q.useState(""),[C,b]=q.useState(""),[B,v]=q.useState(""),E=async F=>{F.preventDefault(),g(!0),S(""),A("");try{const W=await rt.updateProfile({full_name:i,department:s,language_pref:l});e(W.user),S("Profile updated successfully!"),setTimeout(()=>S(""),3e3)}catch(W){A(W.message||"Failed to update profile")}finally{g(!1)}},k=async F=>{if(F.preventDefault(),p!==x){v("New passwords do not match");return}if(p.length<6){v("New password must be at least 6 characters");return}y(!0),b(""),v("");try{await rt.changePassword(u,p),b("Password changed successfully!"),f(""),h(""),_(""),setTimeout(()=>b(""),3e3)}catch(W){v(W.message||"Failed to change password")}finally{y(!1)}};return a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{marginBottom:24},children:[a.jsx("h1",{style:{fontSize:"1.4rem",fontWeight:800,color:"#101C35"},children:"User Profile & Credentials"}),a.jsx("p",{style:{color:"#64748B",fontSize:"0.85rem"},children:"Manage your personal station credentials, operational department designation, and interface language preferences."})]}),a.jsxs("div",{className:"grid-2",style:{gridTemplateColumns:"1fr 1fr"},children:[a.jsxs("div",{className:"metro-card",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:20,paddingBottom:16,borderBottom:"1px solid #E2E8F0"},children:[a.jsx("div",{style:{width:52,height:52,borderRadius:"50%",background:"linear-gradient(135deg, #101C35, #27C6B5)",display:"flex",alignItems:"center",justifyContent:"center",color:"#FFFFFF",fontWeight:800,fontSize:"1.3rem"},children:i?i[0].toUpperCase():"M"}),a.jsxs("div",{children:[a.jsx("h3",{style:{fontSize:"1.1rem",fontWeight:800,color:"#101C35"},children:(t==null?void 0:t.full_name)||"Station Controller"}),a.jsxs("div",{style:{fontSize:"0.78rem",color:"#64748B"},children:[t==null?void 0:t.email," • ",a.jsx("span",{style:{color:"#0F766E",fontWeight:600},children:t==null?void 0:t.role})]})]})]}),m&&a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"10px 14px",borderRadius:8,background:"#ECFDF5",color:"#065F46",fontSize:"0.82rem",marginBottom:16},children:[a.jsx($i,{size:16})," ",m]}),P&&a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"10px 14px",borderRadius:8,background:"#FEF2F2",color:"#991B1B",fontSize:"0.82rem",marginBottom:16},children:[a.jsx(jd,{size:16})," ",P]}),a.jsxs("form",{onSubmit:E,children:[a.jsxs("div",{style:{marginBottom:16},children:[a.jsx("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:600,color:"#475569",marginBottom:6},children:"Full Name"}),a.jsxs("div",{style:{position:"relative"},children:[a.jsx(Tx,{size:16,color:"#94A3B8",style:{position:"absolute",left:12,top:12}}),a.jsx("input",{type:"text",required:!0,value:i,onChange:F=>r(F.target.value),className:"metro-input",style:{paddingLeft:38}})]})]}),a.jsxs("div",{style:{marginBottom:16},children:[a.jsx("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:600,color:"#475569",marginBottom:6},children:"Metro Enterprise Email (Read Only)"}),a.jsxs("div",{style:{position:"relative"},children:[a.jsx(eh,{size:16,color:"#94A3B8",style:{position:"absolute",left:12,top:12}}),a.jsx("input",{type:"email",disabled:!0,value:(t==null?void 0:t.email)||"",className:"metro-input",style:{paddingLeft:38,background:"#F1F5F9",color:"#64748B"}})]})]}),a.jsxs("div",{style:{marginBottom:16},children:[a.jsx("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:600,color:"#475569",marginBottom:6},children:"Department Workspace"}),a.jsxs("div",{style:{position:"relative"},children:[a.jsx(Jf,{size:16,color:"#94A3B8",style:{position:"absolute",left:12,top:12}}),a.jsxs("select",{value:s,onChange:F=>o(F.target.value),className:"metro-input metro-select",style:{paddingLeft:38},children:[a.jsx("option",{value:"Operations",children:"Operations"}),a.jsx("option",{value:"Engineering",children:"Engineering"}),a.jsx("option",{value:"Safety & Security",children:"Safety & Security"}),a.jsx("option",{value:"HR & Finance",children:"HR & Finance"}),a.jsx("option",{value:"Management",children:"Management"})]})]})]}),a.jsxs("div",{style:{marginBottom:20},children:[a.jsx("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:600,color:"#475569",marginBottom:6},children:"Language Preference"}),a.jsxs("div",{style:{position:"relative"},children:[a.jsx(vx,{size:16,color:"#94A3B8",style:{position:"absolute",left:12,top:12}}),a.jsxs("select",{value:l,onChange:F=>c(F.target.value),className:"metro-input metro-select",style:{paddingLeft:38},children:[a.jsx("option",{value:"en",children:"English (Default)"}),a.jsx("option",{value:"ml",children:"മലയാളം (Malayalam AI Support)"})]})]})]}),a.jsxs("button",{type:"submit",disabled:M,className:"btn btn-primary",style:{width:"100%",borderRadius:8},children:[a.jsx(Nw,{size:16})," ",M?"Updating Profile...":"Save Profile Changes"]})]})]}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsxs("div",{className:"metro-card",children:[a.jsx("h3",{style:{fontSize:"1.05rem",fontWeight:700,color:"#101C35",marginBottom:14},children:"Update Security Password"}),C&&a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"10px 14px",borderRadius:8,background:"#ECFDF5",color:"#065F46",fontSize:"0.82rem",marginBottom:16},children:[a.jsx($i,{size:16})," ",C]}),B&&a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"10px 14px",borderRadius:8,background:"#FEF2F2",color:"#991B1B",fontSize:"0.82rem",marginBottom:16},children:[a.jsx(jd,{size:16})," ",B]}),a.jsxs("form",{onSubmit:k,children:[a.jsxs("div",{style:{marginBottom:14},children:[a.jsx("label",{style:{display:"block",fontSize:"0.78rem",fontWeight:600,color:"#475569",marginBottom:6},children:"Current Password"}),a.jsx("input",{type:"password",required:!0,placeholder:"••••••••",value:u,onChange:F=>f(F.target.value),className:"metro-input"})]}),a.jsxs("div",{style:{marginBottom:14},children:[a.jsx("label",{style:{display:"block",fontSize:"0.78rem",fontWeight:600,color:"#475569",marginBottom:6},children:"New Password"}),a.jsx("input",{type:"password",required:!0,placeholder:"••••••••",value:p,onChange:F=>h(F.target.value),className:"metro-input"})]}),a.jsxs("div",{style:{marginBottom:18},children:[a.jsx("label",{style:{display:"block",fontSize:"0.78rem",fontWeight:600,color:"#475569",marginBottom:6},children:"Confirm New Password"}),a.jsx("input",{type:"password",required:!0,placeholder:"••••••••",value:x,onChange:F=>_(F.target.value),className:"metro-input"})]}),a.jsxs("button",{type:"submit",disabled:d,className:"btn btn-secondary",style:{width:"100%",borderRadius:8},children:[a.jsx(yx,{size:16})," ",d?"Updating Password...":"Update Password"]})]})]}),a.jsxs("div",{className:"metro-card",style:{borderLeft:"4px solid #EF4444"},children:[a.jsx("h4",{style:{fontSize:"0.95rem",fontWeight:700,color:"#101C35",marginBottom:6},children:"End Session"}),a.jsx("p",{style:{fontSize:"0.8rem",color:"#64748B",marginBottom:14},children:"Safely log out of your current station console session."}),a.jsxs("button",{onClick:n,className:"btn btn-danger",style:{width:"100%",borderRadius:8},children:[a.jsx(Sx,{size:16})," Logout from MetroAI"]})]})]})]})]})}function iT(){const[t,e]=q.useState("grounded-rag"),[n,i]=q.useState("250"),[r,s]=q.useState(!0),[o,l]=q.useState(!0),[c,u]=q.useState(!0),[f,p]=q.useState(!1),h=x=>{x.preventDefault(),p(!0),setTimeout(()=>p(!1),2500)};return a.jsxs("div",{className:"page-container",children:[a.jsxs("div",{style:{marginBottom:24},children:[a.jsx("h1",{style:{fontSize:"1.4rem",fontWeight:800,color:"#101C35"},children:"System & AI Engine Settings"}),a.jsx("p",{style:{color:"#64748B",fontSize:"0.85rem"},children:"Configure document vectorization parameters, RAG inference boundaries, and operational notification rules."})]}),f&&a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"12px 18px",borderRadius:8,background:"#ECFDF5",color:"#065F46",fontSize:"0.85rem",marginBottom:20},children:[a.jsx($i,{size:18})," Configuration parameters updated successfully!"]}),a.jsxs("form",{onSubmit:h,style:{display:"flex",flexDirection:"column",gap:24},children:[a.jsxs("div",{className:"metro-card",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:16},children:[a.jsx("div",{style:{width:36,height:36,borderRadius:8,background:"rgba(39, 198, 181, 0.15)",display:"flex",alignItems:"center",justifyContent:"center"},children:a.jsx(Mw,{size:18,color:"#0F766E"})}),a.jsxs("div",{children:[a.jsx("h3",{style:{fontSize:"1.05rem",fontWeight:700,color:"#101C35"},children:"AI Model & Ingestion Pipeline"}),a.jsx("div",{style:{fontSize:"0.75rem",color:"#64748B"},children:"Tune vector search and neural summarization engines"})]})]}),a.jsxs("div",{className:"grid-2",style:{gap:20},children:[a.jsxs("div",{children:[a.jsx("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:600,color:"#475569",marginBottom:6},children:"Summarization Mode"}),a.jsxs("select",{value:t,onChange:x=>e(x.target.value),className:"metro-input metro-select",children:[a.jsx("option",{value:"grounded-rag",children:"Grounded Hybrid (Extractive + Department Lenses)"}),a.jsx("option",{value:"strict-compliance",children:"Strict Regulatory Compliance (Zero Hallucination)"}),a.jsx("option",{value:"executive-brief",children:"Executive Condensed Briefs"})]})]}),a.jsxs("div",{children:[a.jsx("label",{style:{display:"block",fontSize:"0.8rem",fontWeight:600,color:"#475569",marginBottom:6},children:"Target Chunk Size (Words per Section)"}),a.jsxs("select",{value:n,onChange:x=>i(x.target.value),className:"metro-input metro-select",children:[a.jsx("option",{value:"150",children:"150 words (High Granularity)"}),a.jsx("option",{value:"250",children:"250 words (Optimal Standard)"}),a.jsx("option",{value:"400",children:"400 words (Broad Context)"})]})]})]}),a.jsxs("div",{style:{marginTop:18,display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:10,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:r,onChange:x=>s(x.target.checked)}),a.jsx("span",{style:{fontSize:"0.84rem",color:"#334155"},children:"Enable OCR Text Extraction fallback for scanned engineering schematics & PDF notices"})]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:10,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:o,onChange:x=>l(x.target.checked)}),a.jsx("span",{style:{fontSize:"0.84rem",color:"#334155"},children:"Automatically execute Document Conflict & Version check upon new file upload"})]})]})]}),a.jsxs("div",{className:"metro-card",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:16},children:[a.jsx("div",{style:{width:36,height:36,borderRadius:8,background:"rgba(183, 165, 245, 0.2)",display:"flex",alignItems:"center",justifyContent:"center"},children:a.jsx(Ew,{size:18,color:"#6D28D9"})}),a.jsxs("div",{children:[a.jsx("h3",{style:{fontSize:"1.05rem",fontWeight:700,color:"#101C35"},children:"Database & Knowledge Indices"}),a.jsx("div",{style:{fontSize:"0.75rem",color:"#64748B"},children:"SQLite embedded storage & full-text vector index health"})]})]}),a.jsxs("div",{className:"grid-3",style:{gap:16},children:[a.jsxs("div",{style:{background:"#F8FAFC",padding:14,borderRadius:8,border:"1px solid #E2E8F0"},children:[a.jsx("div",{style:{fontSize:"0.72rem",color:"#64748B",fontWeight:600},children:"Database Engine"}),a.jsx("div",{style:{fontSize:"1rem",fontWeight:800,color:"#101C35",marginTop:4},children:"SQLite 3 (WAL Mode)"}),a.jsxs("div",{style:{fontSize:"0.72rem",color:"#10B981",marginTop:4,display:"flex",alignItems:"center",gap:4},children:[a.jsx($i,{size:12})," Connected & Healthy"]})]}),a.jsxs("div",{style:{background:"#F8FAFC",padding:14,borderRadius:8,border:"1px solid #E2E8F0"},children:[a.jsx("div",{style:{fontSize:"0.72rem",color:"#64748B",fontWeight:600},children:"Vector Similarity Index"}),a.jsx("div",{style:{fontSize:"1rem",fontWeight:800,color:"#0F766E",marginTop:4},children:"TF-IDF + Cosine"}),a.jsx("div",{style:{fontSize:"0.72rem",color:"#64748B",marginTop:4},children:"Sub-10ms query latency"})]}),a.jsxs("div",{style:{background:"#F8FAFC",padding:14,borderRadius:8,border:"1px solid #E2E8F0"},children:[a.jsx("div",{style:{fontSize:"0.72rem",color:"#64748B",fontWeight:600},children:"Storage Repository"}),a.jsx("div",{style:{fontSize:"1rem",fontWeight:800,color:"#6D28D9",marginTop:4},children:"Local Disk Storage"}),a.jsx("div",{style:{fontSize:"0.72rem",color:"#64748B",marginTop:4},children:"backend/uploads & DB"})]})]})]}),a.jsxs("div",{className:"metro-card",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:16},children:[a.jsx("div",{style:{width:36,height:36,borderRadius:8,background:"rgba(239, 68, 68, 0.1)",display:"flex",alignItems:"center",justifyContent:"center"},children:a.jsx(dx,{size:18,color:"#DC2626"})}),a.jsxs("div",{children:[a.jsx("h3",{style:{fontSize:"1.05rem",fontWeight:700,color:"#101C35"},children:"Operational Notifications & Alerts"}),a.jsx("div",{style:{fontSize:"0.75rem",color:"#64748B"},children:"Configure dispatch of critical compliance deadlines"})]})]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:10,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:c,onChange:x=>u(x.target.checked)}),a.jsx("span",{style:{fontSize:"0.84rem",color:"#334155"},children:"Send critical statutory audit alerts (CMRS inspections, safety drills) to station dispatch console"})]})]}),a.jsx("div",{children:a.jsx("button",{type:"submit",className:"btn btn-primary",style:{padding:"12px 32px",borderRadius:8},children:"Save Platform Settings"})})]})]})}function rT(){const[t,e]=q.useState(s_()),[n,i]=q.useState("dashboard"),[r,s]=q.useState(!1),[o,l]=q.useState(null),[c,u]=q.useState(5),[f,p]=q.useState("en");q.useEffect(()=>{t&&h()},[t]);const h=async()=>{var S;try{const A=((S=(await rt.getAlerts()).alerts)==null?void 0:S.filter(C=>C.is_read===0).length)||0;u(A)}catch(P){console.error(P)}},x=S=>{e(S),i("dashboard")},_=()=>{rt.logout(),e(null),s(!1)},M=(S,P=null)=>{i(S),l(P)},g=S=>{i("search"),l(S)},d=()=>{p(f==="en"?"ml":"en")},y=()=>{s(S=>!S)};if(!t)return a.jsx(Hw,{onLoginSuccess:x});const m=Vd.find(S=>S.id===n)||Vd[0];return a.jsxs("div",{className:"app-container",style:{position:"relative",width:"100vw",minHeight:"100vh"},children:[a.jsx(Vw,{isOpen:r,onClose:()=>s(!1),activePage:n,setActivePage:S=>M(S),user:t,onLogout:_}),a.jsxs("div",{className:"main-content",style:{width:"100%"},children:[a.jsx(Gw,{activePage:n,pageTitle:m.label,user:t,onSearch:g,alertsCount:c,currentLang:f,onToggleLang:d,onOpenAlerts:()=>M("compliance-alerts"),onToggleSidebar:y}),n==="dashboard"&&a.jsx(Ww,{onNavigate:M,user:t}),n==="documents"&&a.jsx(Xw,{onNavigate:M}),n==="summarization"&&a.jsx(qw,{initialDocId:o}),n==="ask-ai"&&a.jsx(Yw,{initialQuestion:typeof o=="string"?o:""}),n==="search"&&a.jsx($w,{initialQuery:typeof o=="string"?o:"escalator",onNavigate:M}),n==="knowledge-graph"&&a.jsx(Kw,{onNavigate:M}),n==="document-memory"&&a.jsx(Zw,{onNavigate:M}),n==="conflict-detection"&&a.jsx(Qw,{onNavigate:M}),n==="hidden-knowledge"&&a.jsx(Jw,{onNavigate:M}),n==="compliance-alerts"&&a.jsx(eT,{onNavigate:M}),n==="department-workspace"&&a.jsx(tT,{onNavigate:M,user:t}),n==="user-profile"&&a.jsx(nT,{user:t,onUpdateUser:e,onLogout:_}),n==="settings"&&a.jsx(iT,{})]})]})}lu.createRoot(document.getElementById("root")).render(a.jsx(Xx.StrictMode,{children:a.jsx(rT,{})}));
