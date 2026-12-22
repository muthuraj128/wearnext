(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var Ch={exports:{}},yl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tx;function Cb(){if(Tx)return yl;Tx=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var m in l)m!=="key"&&(f[m]=l[m])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:f}}return yl.Fragment=t,yl.jsx=i,yl.jsxs=i,yl}var Ax;function Nb(){return Ax||(Ax=1,Ch.exports=Cb()),Ch.exports}var T=Nb(),Nh={exports:{}},ft={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wx;function Db(){if(wx)return ft;wx=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),b=Symbol.iterator;function E(D){return D===null||typeof D!="object"?null:(D=b&&D[b]||D["@@iterator"],typeof D=="function"?D:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,M={};function U(D,ie,ve){this.props=D,this.context=ie,this.refs=M,this.updater=ve||C}U.prototype.isReactComponent={},U.prototype.setState=function(D,ie){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,ie,"setState")},U.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function I(){}I.prototype=U.prototype;function F(D,ie,ve){this.props=D,this.context=ie,this.refs=M,this.updater=ve||C}var B=F.prototype=new I;B.constructor=F,S(B,U.prototype),B.isPureReactComponent=!0;var O=Array.isArray;function y(){}var N={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function H(D,ie,ve){var be=ve.ref;return{$$typeof:o,type:D,key:ie,ref:be!==void 0?be:null,props:ve}}function q(D,ie){return H(D.type,ie,D.props)}function J(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function L(D){var ie={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(ve){return ie[ve]})}var V=/\/+/g;function Z(D,ie){return typeof D=="object"&&D!==null&&D.key!=null?L(""+D.key):ie.toString(36)}function Y(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(y,y):(D.status="pending",D.then(function(ie){D.status==="pending"&&(D.status="fulfilled",D.value=ie)},function(ie){D.status==="pending"&&(D.status="rejected",D.reason=ie)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function k(D,ie,ve,be,Me){var Ge=typeof D;(Ge==="undefined"||Ge==="boolean")&&(D=null);var at=!1;if(D===null)at=!0;else switch(Ge){case"bigint":case"string":case"number":at=!0;break;case"object":switch(D.$$typeof){case o:case t:at=!0;break;case _:return at=D._init,k(at(D._payload),ie,ve,be,Me)}}if(at)return Me=Me(D),at=be===""?"."+Z(D,0):be,O(Me)?(ve="",at!=null&&(ve=at.replace(V,"$&/")+"/"),k(Me,ie,ve,"",function(Dt){return Dt})):Me!=null&&(J(Me)&&(Me=q(Me,ve+(Me.key==null||D&&D.key===Me.key?"":(""+Me.key).replace(V,"$&/")+"/")+at)),ie.push(Me)),1;at=0;var Se=be===""?".":be+":";if(O(D))for(var Ve=0;Ve<D.length;Ve++)be=D[Ve],Ge=Se+Z(be,Ve),at+=k(be,ie,ve,Ge,Me);else if(Ve=E(D),typeof Ve=="function")for(D=Ve.call(D),Ve=0;!(be=D.next()).done;)be=be.value,Ge=Se+Z(be,Ve++),at+=k(be,ie,ve,Ge,Me);else if(Ge==="object"){if(typeof D.then=="function")return k(Y(D),ie,ve,be,Me);throw ie=String(D),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.")}return at}function ee(D,ie,ve){if(D==null)return D;var be=[],Me=0;return k(D,be,"","",function(Ge){return ie.call(ve,Ge,Me++)}),be}function $(D){if(D._status===-1){var ie=D._result,ve=ie();ve.then(function(be){(D._status===0||D._status===-1)&&(D._status=1,D._result=be,ve.status===void 0&&(ve.status="fulfilled",ve.value=be))},function(be){(D._status===0||D._status===-1)&&(D._status=2,D._result=be,ve.status===void 0&&(ve.status="rejected",ve.reason=be))}),D._status===-1&&(D._status=0,D._result=ve)}if(D._status===1)return D._result.default;throw D._result}var re=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ie=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(ie))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function Ae(D){var ie=N.T,ve={};ve.types=ie!==null?ie.types:null,N.T=ve;try{var be=D(),Me=N.S;Me!==null&&Me(ve,be),typeof be=="object"&&be!==null&&typeof be.then=="function"&&be.then(y,re)}catch(Ge){re(Ge)}finally{ie!==null&&ve.types!==null&&(ie.types=ve.types),N.T=ie}}function Fe(D){var ie=N.T;if(ie!==null){var ve=ie.types;ve===null?ie.types=[D]:ve.indexOf(D)===-1&&ve.push(D)}else Ae(Fe.bind(null,D))}var it={map:ee,forEach:function(D,ie,ve){ee(D,function(){ie.apply(this,arguments)},ve)},count:function(D){var ie=0;return ee(D,function(){ie++}),ie},toArray:function(D){return ee(D,function(ie){return ie})||[]},only:function(D){if(!J(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return ft.Activity=g,ft.Children=it,ft.Component=U,ft.Fragment=i,ft.Profiler=l,ft.PureComponent=F,ft.StrictMode=s,ft.Suspense=h,ft.ViewTransition=v,ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,ft.__COMPILER_RUNTIME={__proto__:null,c:function(D){return N.H.useMemoCache(D)}},ft.addTransitionType=Fe,ft.cache=function(D){return function(){return D.apply(null,arguments)}},ft.cacheSignal=function(){return null},ft.cloneElement=function(D,ie,ve){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var be=S({},D.props),Me=D.key;if(ie!=null)for(Ge in ie.key!==void 0&&(Me=""+ie.key),ie)!W.call(ie,Ge)||Ge==="key"||Ge==="__self"||Ge==="__source"||Ge==="ref"&&ie.ref===void 0||(be[Ge]=ie[Ge]);var Ge=arguments.length-2;if(Ge===1)be.children=ve;else if(1<Ge){for(var at=Array(Ge),Se=0;Se<Ge;Se++)at[Se]=arguments[Se+2];be.children=at}return H(D.type,Me,be)},ft.createContext=function(D){return D={$$typeof:d,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},ft.createElement=function(D,ie,ve){var be,Me={},Ge=null;if(ie!=null)for(be in ie.key!==void 0&&(Ge=""+ie.key),ie)W.call(ie,be)&&be!=="key"&&be!=="__self"&&be!=="__source"&&(Me[be]=ie[be]);var at=arguments.length-2;if(at===1)Me.children=ve;else if(1<at){for(var Se=Array(at),Ve=0;Ve<at;Ve++)Se[Ve]=arguments[Ve+2];Me.children=Se}if(D&&D.defaultProps)for(be in at=D.defaultProps,at)Me[be]===void 0&&(Me[be]=at[be]);return H(D,Ge,Me)},ft.createRef=function(){return{current:null}},ft.forwardRef=function(D){return{$$typeof:m,render:D}},ft.isValidElement=J,ft.lazy=function(D){return{$$typeof:_,_payload:{_status:-1,_result:D},_init:$}},ft.memo=function(D,ie){return{$$typeof:p,type:D,compare:ie===void 0?null:ie}},ft.startTransition=Ae,ft.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},ft.use=function(D){return N.H.use(D)},ft.useActionState=function(D,ie,ve){return N.H.useActionState(D,ie,ve)},ft.useCallback=function(D,ie){return N.H.useCallback(D,ie)},ft.useContext=function(D){return N.H.useContext(D)},ft.useDebugValue=function(){},ft.useDeferredValue=function(D,ie){return N.H.useDeferredValue(D,ie)},ft.useEffect=function(D,ie){return N.H.useEffect(D,ie)},ft.useEffectEvent=function(D){return N.H.useEffectEvent(D)},ft.useId=function(){return N.H.useId()},ft.useImperativeHandle=function(D,ie,ve){return N.H.useImperativeHandle(D,ie,ve)},ft.useInsertionEffect=function(D,ie){return N.H.useInsertionEffect(D,ie)},ft.useLayoutEffect=function(D,ie){return N.H.useLayoutEffect(D,ie)},ft.useMemo=function(D,ie){return N.H.useMemo(D,ie)},ft.useOptimistic=function(D,ie){return N.H.useOptimistic(D,ie)},ft.useReducer=function(D,ie,ve){return N.H.useReducer(D,ie,ve)},ft.useRef=function(D){return N.H.useRef(D)},ft.useState=function(D){return N.H.useState(D)},ft.useSyncExternalStore=function(D,ie,ve){return N.H.useSyncExternalStore(D,ie,ve)},ft.useTransition=function(){return N.H.useTransition()},ft.version="19.3.1",ft}var Rx;function $p(){return Rx||(Rx=1,Nh.exports=Db()),Nh.exports}var tt=$p(),Dh={exports:{}},Sl={},Lh={exports:{}},Uh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cx;function Lb(){return Cx||(Cx=1,(function(o){function t(Y,k){var ee=Y.length;Y.push(k);e:for(;0<ee;){var $=ee-1>>>1,re=Y[$];if(0<l(re,k))Y[$]=k,Y[ee]=re,ee=$;else break e}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var k=Y[0],ee=Y.pop();if(ee!==k){Y[0]=ee;e:for(var $=0,re=Y.length,Ae=re>>>1;$<Ae;){var Fe=2*($+1)-1,it=Y[Fe],D=Fe+1,ie=Y[D];if(0>l(it,ee))D<re&&0>l(ie,it)?(Y[$]=ie,Y[D]=ee,$=D):(Y[$]=it,Y[Fe]=ee,$=Fe);else if(D<re&&0>l(ie,ee))Y[$]=ie,Y[D]=ee,$=D;else break e}}return k}function l(Y,k){var ee=Y.sortIndex-k.sortIndex;return ee!==0?ee:Y.id-k.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,m=d.now();o.unstable_now=function(){return d.now()-m}}var h=[],p=[],_=1,g=null,v=3,b=!1,E=!1,C=!1,S=!1,M=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function F(Y){for(var k=i(p);k!==null;){if(k.callback===null)s(p);else if(k.startTime<=Y)s(p),k.sortIndex=k.expirationTime,t(h,k);else break;k=i(p)}}function B(Y){if(C=!1,F(Y),!E)if(i(h)!==null)E=!0,O||(O=!0,J());else{var k=i(p);k!==null&&Z(B,k.startTime-Y)}}var O=!1,y=-1,N=5,W=-1;function H(){return S?!0:!(o.unstable_now()-W<N)}function q(){if(S=!1,O){var Y=o.unstable_now();W=Y;var k=!0;try{e:{E=!1,C&&(C=!1,U(y),y=-1),b=!0;var ee=v;try{t:{for(F(Y),g=i(h);g!==null&&!(g.expirationTime>Y&&H());){var $=g.callback;if(typeof $=="function"){g.callback=null,v=g.priorityLevel;var re=$(g.expirationTime<=Y);if(Y=o.unstable_now(),typeof re=="function"){g.callback=re,F(Y),k=!0;break t}g===i(h)&&s(h),F(Y)}else s(h);g=i(h)}if(g!==null)k=!0;else{var Ae=i(p);Ae!==null&&Z(B,Ae.startTime-Y),k=!1}}break e}finally{g=null,v=ee,b=!1}k=void 0}}finally{k?J():O=!1}}}var J;if(typeof I=="function")J=function(){I(q)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,V=L.port2;L.port1.onmessage=q,J=function(){V.postMessage(null)}}else J=function(){M(q,0)};function Z(Y,k){y=M(function(){Y(o.unstable_now())},k)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(Y){switch(v){case 1:case 2:case 3:var k=3;break;default:k=v}var ee=v;v=k;try{return Y()}finally{v=ee}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(Y,k){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var ee=v;v=Y;try{return k()}finally{v=ee}},o.unstable_scheduleCallback=function(Y,k,ee){var $=o.unstable_now();switch(typeof ee=="object"&&ee!==null?(ee=ee.delay,ee=typeof ee=="number"&&0<ee?$+ee:$):ee=$,Y){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=ee+re,Y={id:_++,callback:k,priorityLevel:Y,startTime:ee,expirationTime:re,sortIndex:-1},ee>$?(Y.sortIndex=ee,t(p,Y),i(h)===null&&Y===i(p)&&(C?(U(y),y=-1):C=!0,Z(B,ee-$))):(Y.sortIndex=re,t(h,Y),E||b||(E=!0,O||(O=!0,J()))),Y},o.unstable_shouldYield=H,o.unstable_wrapCallback=function(Y){var k=v;return function(){var ee=v;v=k;try{return Y.apply(this,arguments)}finally{v=ee}}}})(Uh)),Uh}var Nx;function Ub(){return Nx||(Nx=1,Lh.exports=Lb()),Lh.exports}var Oh={exports:{}},Gn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dx;function Ob(){if(Dx)return Gn;Dx=1;var o=$p();function t(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function m(_,g,v){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:b===d?d:""+b,children:_,containerInfo:g,implementation:v}}var h=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Gn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Gn.browser=function(_){return{$$typeof:f,_reason:_}},Gn.createPortal=function(_,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return m(_,g,null,v)},Gn.flushSync=function(_){var g=h.T,v=s.p;try{if(h.T=null,s.p=2,_)return _()}finally{h.T=g,s.p=v,s.d.f()}},Gn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},Gn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Gn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var v=g.as,b=p(v,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,C=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:b,integrity:E,fetchPriority:C}):v==="script"&&s.d.X(_,{crossOrigin:b,integrity:E,fetchPriority:C,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Gn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=p(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},Gn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,b=p(v,g.crossOrigin);s.d.L(_,v,{crossOrigin:b,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Gn.preloadModule=function(_,g){if(typeof _=="string")if(g){var v=p(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},Gn.requestFormReset=function(_){s.d.r(_)},Gn.unstable_batchedUpdates=function(_,g){return _(g)},Gn.useFormState=function(_,g,v){return h.H.useFormState(_,g,v)},Gn.useFormStatus=function(){return h.H.useHostTransitionStatus()},Gn.version="19.3.1",Gn}var Lx;function Fb(){if(Lx)return Oh.exports;Lx=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Oh.exports=Ob(),Oh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ux;function Pb(){if(Ux)return Sl;Ux=1;var o=Ub(),t=$p(),i=Fb();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(f(e)!==e)throw Error(s(188))}function p(e){var n=e.alternate;if(!n){if(n=f(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return h(c),e;if(u===r)return h(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var x=!1,A=c.child;A;){if(A===a){x=!0,a=c,r=u;break}if(A===r){x=!0,r=c,a=u;break}A=A.sibling}if(!x){for(A=u.child;A;){if(A===a){x=!0,a=u,r=c;break}if(A===r){x=!0,r=u,a=c;break}A=A.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,r,c,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,c,u)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,r,c,u))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function b(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function E(e){var n=[null,null],a=v(e);return a===null||C(n,e,a.child,{foundSelf:!1}),n}function C(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(e,n,a.child,r))return!0;a=a.sibling}return!1}function S(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,U=null;function I(e,n,a){return e===a?!0:e===n?(M=e,!0):!1}function F(e,n,a){return e===a?(U=e,!1):e===n?(U!==null&&(M=e),!0):!1}function B(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function O(e,n,a){for(var r=0,c=e;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)e=a(e),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var y=Object.assign,N=Symbol.for("react.element"),W=Symbol.for("react.transitional.element"),H=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),L=Symbol.for("react.profiler"),V=Symbol.for("react.consumer"),Z=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),ee=Symbol.for("react.suspense_list"),$=Symbol.for("react.memo"),re=Symbol.for("react.lazy"),Ae=Symbol.for("react.activity"),Fe=Symbol.for("react.legacy_hidden"),it=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),ie=Symbol.for("react.recoverable"),ve=Symbol.iterator;function be(e){return e===null||typeof e!="object"?null:(e=ve&&e[ve]||e["@@iterator"],typeof e=="function"?e:null)}var Me=Symbol.for("react.client.reference");function Ge(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Me?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case q:return"Fragment";case L:return"Profiler";case J:return"StrictMode";case k:return"Suspense";case ee:return"SuspenseList";case Ae:return"Activity";case D:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case H:return"Portal";case Z:return e.displayName||"Context";case V:return(e._context.displayName||"Context")+".Consumer";case Y:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $:return n=e.displayName||null,n!==null?n:Ge(e.type)||"Memo";case re:n=e._payload,e=e._init;try{return Ge(e(n))}catch{}}return null}var at=Array.isArray,Se=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ve=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Dt={pending:!1,data:null,method:null,action:null},yt=[],rn=-1;function Ot(e){return{current:e}}function zt(e){0>rn||(e.current=yt[rn],yt[rn]=null,rn--)}function st(e,n){rn++,yt[rn]=e.current,e.current=n}var hn=Ot(null),ln=Ot(null),pn=Ot(null),Un=Ot(null);function On(e,n){switch(st(pn,n),st(ln,e),st(hn,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?O_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=O_(n),e=F_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}zt(hn),st(hn,e)}function K(){zt(hn),zt(ln),zt(pn)}function Vn(e){var n=e.memoizedState;n!==null&&(Qr._currentValue=n.memoizedState,st(Un,e)),n=hn.current;var a=F_(n,e.type);n!==a&&(st(ln,e),st(hn,a))}function Vt(e){ln.current===e&&(zt(hn),zt(ln)),Un.current===e&&(zt(Un),Qr._currentValue=Dt)}var Yt,Le;function Zt(e){if(Yt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Yt=n&&n[1]||"",Le=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yt+e+Le}var nt=!1;function lt(e,n){if(!e||nt)return"";nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var xe=function(){throw Error()};if(Object.defineProperty(xe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xe,[])}catch(Ie){var Q=Ie}Reflect.construct(e,[],xe)}else{try{xe.call()}catch(Ie){Q=Ie}xe=!1;try{var ce=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xe=!0,new e}finally{xe&&(ce!==void 0?Object.defineProperty(e.prototype,"props",ce):delete e.prototype.props)}}}else{try{throw Error()}catch(Ie){Q=Ie}(xe=e())&&typeof xe.catch=="function"&&xe.catch(function(){})}}catch(Ie){if(Ie&&Q&&typeof Ie.stack=="string")return[Ie.stack,Q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),x=u[0],A=u[1];if(x&&A){var z=x.split(`
`),ne=A.split(`
`);for(c=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;c<ne.length&&!ne[c].includes("DetermineComponentFrameRoot");)c++;if(r===z.length||c===ne.length)for(r=z.length-1,c=ne.length-1;1<=r&&0<=c&&z[r]!==ne[c];)c--;for(;1<=r&&0<=c;r--,c--)if(z[r]!==ne[c]){if(r!==1||c!==1)do if(r--,c--,0>c||z[r]!==ne[c]){var fe=`
`+z[r].replace(" at new "," at ");return e.displayName&&fe.includes("<anonymous>")&&(fe=fe.replace("<anonymous>",e.displayName)),fe}while(1<=r&&0<=c);break}}}finally{nt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Zt(a):""}function P(e,n){switch(e.tag){case 26:case 27:case 5:return Zt(e.type);case 16:return Zt("Lazy");case 13:return e.child!==n&&n!==null?Zt("Suspense Fallback"):Zt("Suspense");case 19:return Zt("SuspenseList");case 0:case 15:return lt(e.type,!1);case 11:return lt(e.type.render,!1);case 1:return lt(e.type,!0);case 31:return Zt("Activity");case 30:return Zt("ViewTransition");default:return""}}function w(e){try{var n="",a=null;do n+=P(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var oe=Object.prototype.hasOwnProperty,Ee=o.unstable_scheduleCallback,_e=o.unstable_cancelCallback,Ce=o.unstable_shouldYield,Ue=o.unstable_requestPaint,he=o.unstable_now,me=o.unstable_getCurrentPriorityLevel,Ne=o.unstable_ImmediatePriority,je=o.unstable_UserBlockingPriority,G=o.unstable_NormalPriority,pe=o.unstable_LowPriority,Te=o.unstable_IdlePriority,we=o.log,Pe=o.unstable_setDisableYieldValue,Oe=null,Ze=null;function ye(e){if(typeof we=="function"&&Pe(e),Ze&&typeof Ze.setStrictMode=="function")try{Ze.setStrictMode(Oe,e)}catch{}}var $e=Math.clz32?Math.clz32:mt,Ke=Math.log,He=Math.LN2;function mt(e){return e>>>=0,e===0?32:31-(Ke(e)/He|0)|0}var nn=256,kn=262144,Ls=4194304;function Pi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ur(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,u=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var A=r&134217727;return A!==0?(r=A&~u,r!==0?c=Pi(r):(x&=A,x!==0?c=Pi(x):a||(a=A&~e,a!==0&&(c=Pi(a))))):(A=r&~u,A!==0?c=Pi(A):x!==0?c=Pi(x):a||(a=r&~e,a!==0&&(c=Pi(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Xa(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function wo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-$e(a),c=1<<r;n|=e[r],a&=~c}return n}function va(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fr(){var e=Ls;return Ls<<=1,(Ls&62914560)===0&&(Ls=4194304),e}function dr(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function ja(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function hr(e,n,a,r,c,u){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var A=e.entanglements,z=e.expirationTimes,ne=e.hiddenUpdates;for(a=x&~a;0<a;){var fe=31-$e(a),xe=1<<fe;A[fe]=0,z[fe]=-1;var Q=ne[fe];if(Q!==null)for(ne[fe]=null,fe=0;fe<Q.length;fe++){var ce=Q[fe];ce!==null&&(ce.lane&=-536870913)}a&=~xe}r!==0&&Ro(e,r,0),u!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=u&~(x&~n))}function Ro(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-$e(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Co(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-$e(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function qa(e,n){var a=n&-n;return a=(a&42)!==0?1:No(a),(a&(e.suspendedLanes|n))!==0?0:a}function No(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function pr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Do(){var e=Ve.p;return e!==0?e:(e=window.event,e===void 0?32:xx(e.type))}function kl(e,n){var a=Ve.p;try{return Ve.p=e,n()}finally{Ve.p=a}}var Bi=Math.random().toString(36).slice(2),En="__reactFiber$"+Bi,Fn="__reactProps$"+Bi,R="__reactContainer$"+Bi,j="__reactEvents$"+Bi,de="__reactListeners$"+Bi,le="__reactHandles$"+Bi,ue="__reactResources$"+Bi,Re="__reactMarker$"+Bi,We="__reactLoad$"+Bi;function De(e){delete e[En],delete e[Fn],delete e[de],delete e[le]}function Be(e){var n;if(n=e[En])return n;for(var a=e.parentNode;a;){if(n=a[R]||a[En]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=J_(e);e!==null;){if(a=e[En])return a;e=J_(e)}return n}e=a,a=e.parentNode}return null}function Qe(e){if(e=e[En]||e[R]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function et(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function ht(e){var n=e[ue];return n||(n=e[ue]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ze(e){e[Re]=!0}function xt(e){e[We]=void 0}var an=new Set,kt={};function Ct(e,n){cn(e,n),cn(e+"Capture",n)}function cn(e,n){for(kt[e]=n,e=0;e<n.length;e++)an.add(n[e])}var qe=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},Lt={};function ya(e){return oe.call(Lt,e)?!0:oe.call(Cn,e)?!1:qe.test(e)?Lt[e]=!0:(Cn[e]=!0,!1)}var ct=!1;function Us(){var e=ct;return ct=!1,e}function fi(e,n,a){if(ya(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Ti(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function pt(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function Ft(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function $n(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Qt(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,u.call(this,x)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function un(e){if(!e._valueTracker){var n=$n(e)?"checked":"value";e._valueTracker=Qt(e,n,""+e[n])}}function di(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=$n(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var Wl=/[\n"\\]/g;function Ai(e){return e.replace(Wl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function rf(e,n,a,r,c,u,x,A){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Ft(n)):e.value!==""+Ft(n)&&(e.value=""+Ft(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?x==="number"&&e.value==n?of(e,Ft(e.value)):of(e,Ft(n)):a!=null?of(e,Ft(a)):r!=null&&e.removeAttribute("value"),c==null&&u!=null&&(e.defaultChecked=!!u),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+Ft(A):e.removeAttribute("name")}function bm(e,n,a,r,c,u,x,A){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){un(e);return}a=a!=null?""+Ft(a):"",n=n!=null?""+Ft(n):a,A||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=A?e.checked:!!r,e.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),un(e)}function of(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function mr(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+Ft(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function Em(e,n,a){if(n!=null&&(n=""+Ft(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Ft(a):""}function Tm(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(at(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Ft(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),un(e)}function gr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Qy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Am(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||Qy.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function wm(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",ct=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Am(e,c,r),ct=!0)}else for(var u in n)n.hasOwnProperty(u)&&Am(e,u,n[u])}function lf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$y=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Xl(e){return $y.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ji(){}var cf=null;function uf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _r=null,xr=null;function Rm(e){var n=Qe(e);if(n&&(e=n.stateNode)){var a=e[Fn]||null;e:switch(e=n.stateNode,n.type){case"input":if(rf(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ai(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[Fn]||null;if(!c)throw Error(s(90));rf(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&di(r)}break e;case"textarea":Em(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&mr(e,!!a.multiple,n,!1)}}}var ff=!1;function Cm(e,n,a){if(ff)return e(n,a);ff=!0;try{var r=e(n);return r}finally{if(ff=!1,(_r!==null||xr!==null)&&(Xc(),_r&&(n=_r,e=xr,xr=_r=null,Rm(n),e)))for(n=0;n<e.length;n++)Rm(e[n])}}function Lo(e,n){var a=e.stateNode;if(a===null)return null;var r=a[Fn]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Sa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),df=!1;if(Sa)try{var Uo={};Object.defineProperty(Uo,"passive",{get:function(){df=!0}}),window.addEventListener("test",Uo,Uo),window.removeEventListener("test",Uo,Uo)}catch{df=!1}var Ya=null,hf=null,jl=null;function Nm(){if(jl)return jl;var e,n=hf,a=n.length,r,c="value"in Ya?Ya.value:Ya.textContent,u=c.length;for(e=0;e<a&&n[e]===c[e];e++);var x=a-e;for(r=1;r<=x&&n[a-r]===c[u-r];r++);return jl=c.slice(e,1<r?1-r:void 0)}function ql(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Yl(){return!0}function Dm(){return!1}function Yn(e){function n(a,r,c,u,x){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=x,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(a=e[A],this[A]=a?a(u):u[A]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Yl:Dm,this.isPropagationStopped=Dm,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Yl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Yl)},persist:function(){},isPersistent:Yl}),n}var Za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zl=Yn(Za),Oo=y({},Za,{view:0,detail:0}),eS=Yn(Oo),pf,mf,Fo,Kl=y({},Oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_f,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Fo&&(Fo&&e.type==="mousemove"?(pf=e.screenX-Fo.screenX,mf=e.screenY-Fo.screenY):mf=pf=0,Fo=e),pf)},movementY:function(e){return"movementY"in e?e.movementY:mf}}),Lm=Yn(Kl),tS=y({},Kl,{dataTransfer:0}),nS=Yn(tS),iS=y({},Oo,{relatedTarget:0}),gf=Yn(iS),aS=y({},Za,{animationName:0,elapsedTime:0,pseudoElement:0}),sS=Yn(aS),rS=y({},Za,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),oS=Yn(rS),lS=y({},Za,{data:0}),Um=Yn(lS),cS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},uS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function dS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=fS[e])?!!n[e]:!1}function _f(){return dS}var hS=y({},Oo,{key:function(e){if(e.key){var n=cS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=ql(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?uS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_f,charCode:function(e){return e.type==="keypress"?ql(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ql(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),pS=Yn(hS),mS=y({},Kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Om=Yn(mS),gS=y({},Za,{submitter:0}),_S=Yn(gS),xS=y({},Oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_f}),vS=Yn(xS),yS=y({},Za,{propertyName:0,elapsedTime:0,pseudoElement:0}),SS=Yn(yS),MS=y({},Kl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),bS=Yn(MS),ES=y({},Za,{newState:0,oldState:0,source:0}),TS=Yn(ES),AS=[9,13,27,32],xf=Sa&&"CompositionEvent"in window,Po=null;Sa&&"documentMode"in document&&(Po=document.documentMode);var wS=Sa&&"TextEvent"in window&&!Po,Fm=Sa&&(!xf||Po&&8<Po&&11>=Po),Pm=" ",Bm=!1;function Im(e,n){switch(e){case"keyup":return AS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var vr=!1;function RS(e,n){switch(e){case"compositionend":return zm(n);case"keypress":return n.which!==32?null:(Bm=!0,Pm);case"textInput":return e=n.data,e===Pm&&Bm?null:e;default:return null}}function CS(e,n){if(vr)return e==="compositionend"||!xf&&Im(e,n)?(e=Nm(),jl=hf=Ya=null,vr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Fm&&n.locale!=="ko"?null:n.data;default:return null}}var NS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!NS[e.type]:n==="textarea"}function Gm(e,n,a,r){_r?xr?xr.push(r):xr=[r]:_r=r,n=Qc(n,"onChange"),0<n.length&&(a=new Zl("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Bo=null,Io=null;function DS(e){R_(e,0)}function Ql(e){var n=et(e);if(di(n))return e}function Vm(e,n){if(e==="change")return n}var km=!1;if(Sa){var vf;if(Sa){var yf="oninput"in document;if(!yf){var Wm=document.createElement("div");Wm.setAttribute("oninput","return;"),yf=typeof Wm.oninput=="function"}vf=yf}else vf=!1;km=vf&&(!document.documentMode||9<document.documentMode)}function Xm(){Bo&&(Bo.detachEvent("onpropertychange",jm),Io=Bo=null)}function jm(e){if(e.propertyName==="value"&&Ql(Io)){var n=[];Gm(n,Io,e,uf(e)),Cm(DS,n)}}function LS(e,n,a){e==="focusin"?(Xm(),Bo=n,Io=a,Bo.attachEvent("onpropertychange",jm)):e==="focusout"&&Xm()}function US(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ql(Io)}function OS(e,n){if(e==="click")return Ql(n)}function FS(e,n){if(e==="input"||e==="change")return Ql(n)}function PS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var hi=typeof Object.is=="function"?Object.is:PS;function zo(e,n){if(hi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!oe.call(n,c)||!hi(e[c],n[c]))return!1}return!0}function Sf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function qm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ym(e,n){var a=qm(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=qm(a)}}function Zm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Zm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Km(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Sf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Sf(e.document)}return n}function Mf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var BS=Sa&&"documentMode"in document&&11>=document.documentMode,yr=null,bf=null,Ho=null,Ef=!1;function Qm(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ef||yr==null||yr!==Sf(r)||(r=yr,"selectionStart"in r&&Mf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ho&&zo(Ho,r)||(Ho=r,r=Qc(bf,"onSelect"),0<r.length&&(n=new Zl("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=yr)))}function Os(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Sr={animationend:Os("Animation","AnimationEnd"),animationiteration:Os("Animation","AnimationIteration"),animationstart:Os("Animation","AnimationStart"),transitionrun:Os("Transition","TransitionRun"),transitionstart:Os("Transition","TransitionStart"),transitioncancel:Os("Transition","TransitionCancel"),transitionend:Os("Transition","TransitionEnd")},Tf={},Jm={};Sa&&(Jm=document.createElement("div").style,"AnimationEvent"in window||(delete Sr.animationend.animation,delete Sr.animationiteration.animation,delete Sr.animationstart.animation),"TransitionEvent"in window||delete Sr.transitionend.transition);function Fs(e){if(Tf[e])return Tf[e];if(!Sr[e])return e;var n=Sr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Jm)return Tf[e]=n[a];return e}var $m=Fs("animationend"),e0=Fs("animationiteration"),t0=Fs("animationstart"),IS=Fs("transitionrun"),zS=Fs("transitionstart"),HS=Fs("transitioncancel"),n0=Fs("transitionend"),i0=new Map,Af="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Af.push("scrollEnd");function Ii(e,n){i0.set(e,n),Ct(n,[e])}var GS=0;function Ma(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Vi.identifierPrefix;var a=GS++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function a0(e){if(e==null||typeof e=="string")return e;var n=null,a=Gr;if(a!==null)for(var r=0;r<a.length;r++){var c=e[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function ba(e,n){return e=a0(e),n=a0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Jl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},wi=[],Mr=0,wf=0;function $l(){for(var e=Mr,n=wf=Mr=0;n<e;){var a=wi[n];wi[n++]=null;var r=wi[n];wi[n++]=null;var c=wi[n];wi[n++]=null;var u=wi[n];if(wi[n++]=null,r!==null&&c!==null){var x=r.pending;x===null?c.next=c:(c.next=x.next,x.next=c),r.pending=c}u!==0&&s0(a,c,u)}}function ec(e,n,a,r){wi[Mr++]=e,wi[Mr++]=n,wi[Mr++]=a,wi[Mr++]=r,wf|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Rf(e,n,a,r){return ec(e,n,a,r),tc(e)}function Ps(e,n){return ec(e,null,null,n),tc(e)}function s0(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=e.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(c=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,c&&n!==null&&(c=31-$e(a),e=u.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function tc(e){if(50<ll)throw ll=0,Wc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var br={};function VS(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(e,n,a,r){return new VS(e,n,a,r)}function Cf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ea(e,n){var a=e.alternate;return a===null?(a=ei(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function r0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function nc(e,n,a,r,c,u){var x=0;if(r=e,typeof r=="function")Cf(r)&&(x=1);else if(typeof r=="string")x=gb(e,a,hn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case Ae:return e=ei(31,a,n,c),e.elementType=Ae,e.lanes=u,e;case q:return Bs(a.children,c,u,n);case J:x=8,c|=24;break;case L:return e=ei(12,a,n,c|2),e.elementType=L,e.lanes=u,e;case k:return e=ei(13,a,n,c),e.elementType=k,e.lanes=u,e;case ee:return e=ei(19,a,n,c),e.elementType=ee,e.lanes=u,e;case Fe:case D:return e=c|32,e=ei(30,a,n,e),e.elementType=D,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case Z:x=10;break e;case V:x=9;break e;case Y:x=11;break e;case $:x=14;break e;case re:x=16,r=null;break e}x=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=ei(x,a,n,c),n.elementType=e,n.type=r,n.lanes=u,n}function Bs(e,n,a,r){return e=ei(7,e,r,n),e.lanes=a,e}function Nf(e,n,a){return e=ei(6,e,null,n),e.lanes=a,e}function o0(e){var n=ei(18,null,null,0);return n.stateNode=e,n}function Df(e,n,a){return n=ei(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var l0=new WeakMap;function Ri(e,n){if(typeof e=="object"&&e!==null){var a=l0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:w(n)},l0.set(e,n),n)}return{value:e,source:n,stack:w(n)}}var Er=[],Tr=0,ic=null,Go=0,Ci=[],Ni=0,Ka=null,$i=1,ea="";function Ta(e,n){Er[Tr++]=Go,Er[Tr++]=ic,ic=e,Go=n}function c0(e,n,a){Ci[Ni++]=$i,Ci[Ni++]=ea,Ci[Ni++]=Ka,Ka=e;var r=$i;e=ea;var c=32-$e(r)-1;r&=~(1<<c),a+=1;var u=32-$e(n)+c;if(30<u){var x=c-c%5;u=(r&(1<<x)-1).toString(32),r>>=x,c-=x,$i=1<<32-$e(n)+c|a<<c|r,ea=u+e}else $i=1<<u|a<<c|r,ea=e}function ac(e){e.return!==null&&(Ta(e,1),c0(e,1,0))}function Lf(e){for(;e===ic;)ic=Er[--Tr],Er[Tr]=null,Go=Er[--Tr],Er[Tr]=null;for(;e===Ka;)Ka=Ci[--Ni],Ci[Ni]=null,ea=Ci[--Ni],Ci[Ni]=null,$i=Ci[--Ni],Ci[Ni]=null}function u0(e,n){Ci[Ni++]=$i,Ci[Ni++]=ea,Ci[Ni++]=Ka,$i=n.id,ea=n.overflow,Ka=e}var Nn=null,$t=null,bt=!1,Qa=null,Di=!1,Uf=Error(s(519));function Ja(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vo(Ri(n,e)),Uf}function f0(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[En]=e,n[Fn]=r,a){case"dialog":Tt("cancel",n),Tt("close",n);break;case"iframe":case"object":case"embed":Tt("load",n);break;case"video":case"audio":for(a=0;a<ul.length;a++)Tt(ul[a],n);break;case"source":Tt("error",n);break;case"img":case"image":case"link":Tt("error",n),Tt("load",n);break;case"details":Tt("toggle",n);break;case"input":Tt("invalid",n),bm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Tt("invalid",n);break;case"textarea":Tt("invalid",n),Tm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||L_(n.textContent,a)?(r.popover!=null&&(Tt("beforetoggle",n),Tt("toggle",n)),r.onScroll!=null&&Tt("scroll",n),r.onScrollEnd!=null&&Tt("scrollend",n),r.onClick!=null&&(n.onclick=Ji),n=!0):n=!1,n||Ja(e,!0)}function sc(e){for(Nn=e.return;Nn;)switch(Nn.tag){case 5:case 31:case 13:Di=!1;return;case 27:case 3:Di=!0;return;default:Nn=Nn.return}}function Ar(e){if(e!==Nn)return!1;if(!bt)return sc(e),bt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||ch(e.type,e.memoizedProps)),a=!a),a&&$t&&Ja(e),sc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));$t=Q_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));$t=Q_(e)}else n===27?(n=$t,ps(e.type)?(e=xh,xh=null,$t=e):$t=n):$t=Nn?Ui(e.stateNode.nextSibling):null;return!0}function Is(){$t=Nn=null,bt=!1}function Of(){var e=Qa;return e!==null&&(ii===null?ii=e:ii.push.apply(ii,e),Qa=null),e}function Vo(e){Qa===null?Qa=[e]:Qa.push(e)}var Ff=Ot(null),zs=null,Aa=null;function $a(e,n,a){st(Ff,n._currentValue),n._currentValue=a}function wa(e){e._currentValue=Ff.current,zt(Ff)}function rc(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Pf(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var u=c.dependencies;if(u!==null){var x=c.child;u=u.firstContext;e:for(;u!==null;){var A=u;u=c;for(var z=0;z<n.length;z++)if(A.context===n[z]){u.lanes|=a,A=u.alternate,A!==null&&(A.lanes|=a),rc(u.return,a,e),r||(x=null);break e}u=A.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,u=x.alternate,u!==null&&(u.lanes|=a),rc(x,a,e),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),rc(c.return,a,e),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===e){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Hs(e,n,a,r){e=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var A=c.type;hi(c.pendingProps.value,x.value)||(e!==null?e.push(A):e=[A])}}else if(c===Un.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Qr):e=[Qr])}c=c.return}return e!==null&&Pf(n,e,a,r),n.flags|=262144,e!==null}function oc(e){for(e=e.firstContext;e!==null;){if(!hi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Gs(e){zs=e,Aa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pn(e){return d0(zs,e)}function lc(e,n){return zs===null&&Gs(e),d0(e,n)}function d0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Aa===null){if(e===null)throw Error(s(308));Aa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Aa=Aa.next=n;return a}var kS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},WS=o.unstable_scheduleCallback,XS=o.unstable_NormalPriority,vn={$$typeof:Z,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Bf(){return{controller:new kS,data:new Map,refCount:0}}function ko(e){e.refCount--,e.refCount===0&&WS(XS,function(){e.controller.abort()})}function h0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Wo=null;function jS(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Xo=null,If=0,Vs=0,wr=null;function qS(e,n){if(Xo===null){var a=Xo=[];If=0,Vs=eh(),wr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return If++,n.then(p0,p0),n}function p0(){if(--If===0&&(Wo=null,Xo!==null)){wr!==null&&(wr.status="fulfilled");var e=Xo;Xo=null,Vs=0,wr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function YS(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var m0=Se.S;Se.S=function(e,n){if(o_=he(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&qS(e,n),Wo!==null)for(var a=Xr;a!==null;)h0(a,Wo),a=a.next;if(a=e.types,a!==null){for(var r=Xr;r!==null;)h0(r,a),r=r.next;if(Vs!==0){r=Wo,r===null&&(r=Wo=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}m0!==null&&m0(e,n)};var ks=Ot(null);function zf(){var e=ks.current;return e!==null?e:Jt.pooledCache}function cc(e,n){n===null?st(ks,ks.current):st(ks,n.pool)}function g0(){var e=zf();return e===null?null:{parent:vn._currentValue,pool:e}}var Rr=Error(s(460)),Hf=Error(s(474)),uc=Error(s(542)),fc={then:function(){}};function _0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function x0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Ji,Ji),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,y0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Ji,Ji);else{if(e=Jt,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,y0(e),e}throw Xs=n,Rr}}function Ws(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Xs=a,Rr):a}}var Xs=null;function v0(){if(Xs===null)throw Error(s(459));var e=Xs;return Xs=null,e}function y0(e){if(e===Rr||e===uc)throw Error(s(483))}var Cr=null,jo=0;function dc(e){var n=jo;return jo+=1,Cr===null&&(Cr=[]),x0(Cr,e,n)}function es(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function hc(e,n){throw n.$$typeof===N?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function S0(e){function n(te,X){if(e){var se=te.deletions;se===null?(te.deletions=[X],te.flags|=16):se.push(X)}}function a(te,X){if(!e)return null;for(;X!==null;)n(te,X),X=X.sibling;return null}function r(te){for(var X=new Map;te!==null;)te.key===null?X.set(te.index,te):X.set(te.key,te),te=te.sibling;return X}function c(te,X){return te=Ea(te,X),te.index=0,te.sibling=null,te}function u(te,X,se){return te.index=se,e?(se=te.alternate,se!==null?(se=se.index,se<X?(te.flags|=2,X):se):(te.flags|=134217730,X)):(te.flags|=1048576,X)}function x(te){return e&&te.alternate===null&&(te.flags|=134217730),te}function A(te,X,se,ge){return X===null||X.tag!==6?(X=Nf(se,te.mode,ge),X.return=te,X):(X=c(X,se),X.return=te,X)}function z(te,X,se,ge){var Xe=se.type;return Xe===q?(te=fe(te,X,se.props.children,ge,se.key),es(te,se),te):X!==null&&(X.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===re&&Ws(Xe)===X.type)?(X=c(X,se.props),es(X,se),X.return=te,X):(X=nc(se.type,se.key,se.props,null,te.mode,ge),es(X,se),X.return=te,X)}function ne(te,X,se,ge){return X===null||X.tag!==4||X.stateNode.containerInfo!==se.containerInfo||X.stateNode.implementation!==se.implementation?(X=Df(se,te.mode,ge),X.return=te,X):(X=c(X,se.children||[]),X.return=te,X)}function fe(te,X,se,ge,Xe){return X===null||X.tag!==7?(X=Bs(se,te.mode,ge,Xe),X.return=te,X):(X=c(X,se),X.return=te,X)}function xe(te,X,se){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Nf(""+X,te.mode,se),X.return=te,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case W:return se=nc(X.type,X.key,X.props,null,te.mode,se),es(se,X),se.return=te,se;case H:return X=Df(X,te.mode,se),X.return=te,X;case re:return X=Ws(X),xe(te,X,se)}if(at(X)||be(X))return X=Bs(X,te.mode,se,null),X.return=te,X;if(typeof X.then=="function")return xe(te,dc(X),se);if(X.$$typeof===Z)return xe(te,lc(te,X),se);hc(te,X)}return null}function Q(te,X,se,ge){var Xe=X!==null?X.key:null;if(typeof se=="string"&&se!==""||typeof se=="number"||typeof se=="bigint")return Xe!==null?null:A(te,X,""+se,ge);if(typeof se=="object"&&se!==null){switch(se.$$typeof){case W:return se.key===Xe?z(te,X,se,ge):null;case H:return se.key===Xe?ne(te,X,se,ge):null;case re:return se=Ws(se),Q(te,X,se,ge)}if(at(se)||be(se))return Xe!==null?null:fe(te,X,se,ge,null);if(typeof se.then=="function")return Q(te,X,dc(se),ge);if(se.$$typeof===Z)return Q(te,X,lc(te,se),ge);hc(te,se)}return null}function ce(te,X,se,ge,Xe){if(typeof ge=="string"&&ge!==""||typeof ge=="number"||typeof ge=="bigint")return te=te.get(se)||null,A(X,te,""+ge,Xe);if(typeof ge=="object"&&ge!==null){switch(ge.$$typeof){case W:return te=te.get(ge.key===null?se:ge.key)||null,z(X,te,ge,Xe);case H:return te=te.get(ge.key===null?se:ge.key)||null,ne(X,te,ge,Xe);case re:return ge=Ws(ge),ce(te,X,se,ge,Xe)}if(at(ge)||be(ge))return te=te.get(se)||null,fe(X,te,ge,Xe,null);if(typeof ge.then=="function")return ce(te,X,se,dc(ge),Xe);if(ge.$$typeof===Z)return ce(te,X,se,lc(X,ge),Xe);hc(X,ge)}return null}function Ie(te,X,se,ge){for(var Xe=null,wt=null,Je=X,rt=X=0,Mn=null;Je!==null&&rt<se.length;rt++){Je.index>rt?(Mn=Je,Je=null):Mn=Je.sibling;var Ut=Q(te,Je,se[rt],ge);if(Ut===null){Je===null&&(Je=Mn);break}e&&Je&&Ut.alternate===null&&n(te,Je),X=u(Ut,X,rt),wt===null?Xe=Ut:wt.sibling=Ut,wt=Ut,Je=Mn}if(rt===se.length)return a(te,Je),bt&&Ta(te,rt),Xe;if(Je===null){for(;rt<se.length;rt++)Je=xe(te,se[rt],ge),Je!==null&&(X=u(Je,X,rt),wt===null?Xe=Je:wt.sibling=Je,wt=Je);return bt&&Ta(te,rt),Xe}for(Je=r(Je);rt<se.length;rt++)Mn=ce(Je,te,rt,se[rt],ge),Mn!==null&&(e&&(Ut=Mn.alternate,Ut!==null&&Je.delete(Ut.key===null?rt:Ut.key)),X=u(Mn,X,rt),wt===null?Xe=Mn:wt.sibling=Mn,wt=Mn);return e&&Je.forEach(function(vs){return n(te,vs)}),bt&&Ta(te,rt),Xe}function Ye(te,X,se,ge){if(se==null)throw Error(s(151));for(var Xe=null,wt=null,Je=X,rt=X=0,Mn=null,Ut=se.next();Je!==null&&!Ut.done;rt++,Ut=se.next()){Je.index>rt?(Mn=Je,Je=null):Mn=Je.sibling;var vs=Q(te,Je,Ut.value,ge);if(vs===null){Je===null&&(Je=Mn);break}e&&Je&&vs.alternate===null&&n(te,Je),X=u(vs,X,rt),wt===null?Xe=vs:wt.sibling=vs,wt=vs,Je=Mn}if(Ut.done)return a(te,Je),bt&&Ta(te,rt),Xe;if(Je===null){for(;!Ut.done;rt++,Ut=se.next())Ut=xe(te,Ut.value,ge),Ut!==null&&(X=u(Ut,X,rt),wt===null?Xe=Ut:wt.sibling=Ut,wt=Ut);return bt&&Ta(te,rt),Xe}for(Je=r(Je);!Ut.done;rt++,Ut=se.next())Ut=ce(Je,te,rt,Ut.value,ge),Ut!==null&&(e&&(Mn=Ut.alternate,Mn!==null&&Je.delete(Mn.key===null?rt:Mn.key)),X=u(Ut,X,rt),wt===null?Xe=Ut:wt.sibling=Ut,wt=Ut);return e&&Je.forEach(function(Rb){return n(te,Rb)}),bt&&Ta(te,rt),Xe}function _t(te,X,se,ge){if(typeof se=="object"&&se!==null&&se.type===q&&se.key===null&&se.props.ref===void 0&&(se=se.props.children),typeof se=="object"&&se!==null){switch(se.$$typeof){case W:e:{for(var Xe=se.key;X!==null;){if(X.key===Xe){if(Xe=se.type,Xe===q){if(X.tag===7){a(te,X.sibling),ge=c(X,se.props.children),es(ge,se),ge.return=te,te=ge;break e}}else if(X.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===re&&Ws(Xe)===X.type){a(te,X.sibling),ge=c(X,se.props),es(ge,se),ge.return=te,te=ge;break e}a(te,X);break}else n(te,X);X=X.sibling}se.type===q?(ge=Bs(se.props.children,te.mode,ge,se.key),es(ge,se),ge.return=te,te=ge):(ge=nc(se.type,se.key,se.props,null,te.mode,ge),es(ge,se),ge.return=te,te=ge)}return x(te);case H:e:{for(Xe=se.key;X!==null;){if(X.key===Xe)if(X.tag===4&&X.stateNode.containerInfo===se.containerInfo&&X.stateNode.implementation===se.implementation){a(te,X.sibling),ge=c(X,se.children||[]),ge.return=te,te=ge;break e}else{a(te,X);break}else n(te,X);X=X.sibling}ge=Df(se,te.mode,ge),ge.return=te,te=ge}return x(te);case re:return se=Ws(se),_t(te,X,se,ge)}if(at(se))return Ie(te,X,se,ge);if(be(se)){if(Xe=be(se),typeof Xe!="function")throw Error(s(150));return se=Xe.call(se),Ye(te,X,se,ge)}if(typeof se.then=="function")return _t(te,X,dc(se),ge);if(se.$$typeof===Z)return _t(te,X,lc(te,se),ge);hc(te,se)}return typeof se=="string"&&se!==""||typeof se=="number"||typeof se=="bigint"?(se=""+se,X!==null&&X.tag===6?(a(te,X.sibling),ge=c(X,se),ge.return=te,te=ge):(a(te,X),ge=Nf(se,te.mode,ge),ge.return=te,te=ge),x(te)):a(te,X)}return function(te,X,se,ge){try{jo=0;var Xe=_t(te,X,se,ge);return Cr=null,Xe}catch(Je){if(Je===Rr||Je===uc)throw Je;var wt=ei(29,Je,null,te.mode);return wt.lanes=ge,wt.return=te,wt}finally{}}}var js=S0(!0),M0=S0(!1),ts=!1;function Gf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Vf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ns(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function is(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Pt&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=tc(e),s0(e,null,a),n}return ec(e,r,n,a),tc(e)}function qo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Co(e,a)}}function kf(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=x:u=u.next=x,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Wf=!1;function Yo(){if(Wf){var e=wr;if(e!==null)throw e}}function Zo(e,n,a,r){Wf=!1;var c=e.updateQueue;ts=!1;var u=c.firstBaseUpdate,x=c.lastBaseUpdate,A=c.shared.pending;if(A!==null){c.shared.pending=null;var z=A,ne=z.next;z.next=null,x===null?u=ne:x.next=ne,x=z;var fe=e.alternate;fe!==null&&(fe=fe.updateQueue,A=fe.lastBaseUpdate,A!==x&&(A===null?fe.firstBaseUpdate=ne:A.next=ne,fe.lastBaseUpdate=z))}if(u!==null){var xe=c.baseState;x=0,fe=ne=z=null,A=u;do{var Q=A.lane&-536870913,ce=Q!==A.lane;if(ce?(At&Q)===Q:(r&Q)===Q){Q!==0&&Q===Vs&&(Wf=!0),fe!==null&&(fe=fe.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var Ie=e,Ye=A;Q=n;var _t=a;switch(Ye.tag){case 1:if(Ie=Ye.payload,typeof Ie=="function"){xe=Ie.call(_t,xe,Q);break e}xe=Ie;break e;case 3:Ie.flags=Ie.flags&-65537|128;case 0:if(Ie=Ye.payload,Q=typeof Ie=="function"?Ie.call(_t,xe,Q):Ie,Q==null)break e;xe=y({},xe,Q);break e;case 2:ts=!0}}Q=A.callback,Q!==null&&(e.flags|=64,ce&&(e.flags|=8192),ce=c.callbacks,ce===null?c.callbacks=[Q]:ce.push(Q))}else ce={lane:Q,tag:A.tag,payload:A.payload,callback:A.callback,next:null},fe===null?(ne=fe=ce,z=xe):fe=fe.next=ce,x|=Q;if(A=A.next,A===null){if(A=c.shared.pending,A===null)break;ce=A,A=ce.next,ce.next=null,c.lastBaseUpdate=ce,c.shared.pending=null}}while(!0);fe===null&&(z=xe),c.baseState=z,c.firstBaseUpdate=ne,c.lastBaseUpdate=fe,u===null&&(c.shared.lanes=0),us|=x,e.lanes=x,e.memoizedState=xe}}function b0(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function E0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)b0(a[e],n)}var as=Ot(null),pc=Ot(0);function T0(e,n){e=La,st(pc,e),st(as,n),La=e|n.baseLanes}function Xf(){st(pc,La),st(as,as.current)}function jf(){La=pc.current,zt(as),zt(pc)}var Bn=Ot(null),Wn=null;function ss(e){var n=e.alternate;st(In,In.current&1),st(Bn,e),Wn===null&&(n===null||as.current!==null||n.memoizedState!==null)&&(Wn=e)}function qf(e){st(In,In.current),st(Bn,e),Wn===null&&(Wn=e)}function A0(e){e.tag===22?(st(In,In.current),st(Bn,e),Wn===null&&(Wn=e)):rs()}function rs(){st(In,In.current),st(Bn,Bn.current)}function pi(e){zt(Bn),Wn===e&&(Wn=null),zt(In)}var In=Ot(0);function Ko(e,n){st(Bn,Bn.current),st(In,n)}function Yf(e){zt(In),zt(Bn),Wn===e&&(Wn=null)}function mc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||gh(a)||_h(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ra=0,gt=null,Kt=null,yn=null,gc=!1,Nr=!1,qs=!1,_c=0,Qo=0,Dr=null,ZS=0;function mn(){throw Error(s(321))}function Zf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!hi(e[a],n[a]))return!1;return!0}function Kf(e,n,a,r,c,u){return Ra=u,gt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Se.H=e===null||e.memoizedState===null?cg:ug,qs=!1,u=a(r,c),qs=!1,Nr&&(u=R0(n,a,r,c)),w0(e),u}function w0(e){Se.H=Ec;var n=Kt!==null&&Kt.next!==null;if(Ra=0,yn=Kt=gt=null,gc=!1,Qo=0,Dr=null,n)throw Error(s(300));e===null||Sn||(e=e.dependencies,e!==null&&oc(e)&&(Sn=!0))}function R0(e,n,a,r){gt=e;var c=0;do{if(Nr&&(Dr=null),Qo=0,Nr=!1,25<=c)throw Error(s(301));if(c+=1,yn=Kt=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Se.H=iM,u=n(a,r)}while(Nr);return u}function KS(){var e=Se.H,n=e.useState()[0];return n=typeof n.then=="function"?Jo(n):n,e=e.useState()[0],(Kt!==null?Kt.memoizedState:null)!==e&&(gt.flags|=1024),n}function Qf(){var e=_c!==0;return _c=0,e}function Jf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function $f(e){if(gc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}gc=!1}Ra=0,yn=Kt=gt=null,Nr=!1,Qo=_c=0,Dr=null}function Zn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return yn===null?gt.memoizedState=yn=e:yn=yn.next=e,yn}function xn(){if(Kt===null){var e=gt.alternate;e=e!==null?e.memoizedState:null}else e=Kt.next;var n=yn===null?gt.memoizedState:yn.next;if(n!==null)yn=n,Kt=e;else{if(e===null)throw gt.alternate===null?Error(s(467)):Error(s(310));Kt=e,e={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},yn===null?gt.memoizedState=yn=e:yn=yn.next=e}return yn}function xc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Jo(e){var n=Qo;return Qo+=1,Dr===null&&(Dr=[]),e=x0(Dr,e,n),n=gt,(yn===null?n.memoizedState:yn.next)===null&&(n=n.alternate,Se.H=n===null||n.memoizedState===null?cg:ug),e}function vc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Jo(e);if(e.$$typeof===ie)return;if(e.$$typeof===Z)return Pn(e)}throw Error(s(438,String(e)))}function ed(e){var n=null,a=gt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=gt.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=xc(),gt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=it;return n.index++,a}function Ca(e,n){return typeof n=="function"?n(e):n}function yc(e){var n=xn();return td(n,Kt,e)}function td(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,u=r.pending;if(u!==null){if(c!==null){var x=c.next;c.next=u.next,u.next=x}n.baseQueue=c=u,r.pending=null}if(u=e.baseState,c===null)e.memoizedState=u;else{n=c.next;var A=x=null,z=null,ne=n,fe=!1;do{var xe=ne.lane&-536870913;if(xe!==ne.lane?(At&xe)===xe:(Ra&xe)===xe){var Q=ne.revertLane;if(Q===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),xe===Vs&&(fe=!0);else if((Ra&Q)===Q){ne=ne.next,Q===Vs&&(fe=!0);continue}else xe={lane:0,revertLane:ne.revertLane,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},z===null?(A=z=xe,x=u):z=z.next=xe,gt.lanes|=Q,us|=Q;xe=ne.action,qs&&a(u,xe),u=ne.hasEagerState?ne.eagerState:a(u,xe)}else Q={lane:xe,revertLane:ne.revertLane,gesture:ne.gesture,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},z===null?(A=z=Q,x=u):z=z.next=Q,gt.lanes|=xe,us|=xe;ne=ne.next}while(ne!==null&&ne!==n);if(z===null?x=u:z.next=A,!hi(u,e.memoizedState)&&(Sn=!0,fe&&(a=wr,a!==null)))throw a;e.memoizedState=u,e.baseState=x,e.baseQueue=z,r.lastRenderedState=u}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function nd(e){var n=xn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do u=e(u,x.action),x=x.next;while(x!==c);hi(u,n.memoizedState)||(Sn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function C0(e,n,a){var r=gt,c=xn(),u=bt;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!hi((Kt||c).memoizedState,a);if(x&&(c.memoizedState=a,Sn=!0),c=c.queue,sd(L0.bind(null,r,c,e),[e]),e=c.getSnapshot!==n||x||yn!==null&&(yn.memoizedState.tag&1)!==0,Lr(e?9:8,{destroy:void 0},D0.bind(null,r,c,a,n),null),e){if(r.flags|=2048,Jt===null)throw Error(s(349));u||(Ra&127)!==0||N0(r,n,a)}return a}function N0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=gt.updateQueue,n===null?(n=xc(),gt.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function D0(e,n,a,r){n.value=a,n.getSnapshot=r,U0(n)&&O0(e)}function L0(e,n,a){return a(function(){U0(n)&&O0(e)})}function U0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!hi(e,a)}catch{return!0}}function O0(e){var n=Ps(e,2);n!==null&&ai(n,e,2)}function id(e){var n=Zn();if(typeof e=="function"){var a=e;if(e=a(),qs){ye(!0);try{a()}finally{ye(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:e},n}function F0(e,n,a,r){return e.baseState=a,td(e,Kt,typeof r=="function"?r:Ca)}function QS(e,n,a,r,c){if(bc(e))throw Error(s(485));if(e=n.action,e!==null){var u={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){u.listeners.push(x)}};Se.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,P0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function P0(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var u=Se.T,x={};x.types=u!==null?u.types:null,Se.T=x;try{var A=a(c,r),z=Se.S;z!==null&&z(x,A),B0(e,n,A)}catch(ne){ad(e,n,ne)}finally{u!==null&&x.types!==null&&(u.types=x.types),Se.T=u}}else try{u=a(c,r),B0(e,n,u)}catch(ne){ad(e,n,ne)}}function B0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){I0(e,n,r)},function(r){return ad(e,n,r)}):I0(e,n,a)}function I0(e,n,a){n.status="fulfilled",n.value=a,z0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,P0(e,a)))}function ad(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,z0(n),n=n.next;while(n!==r)}e.action=null}function z0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function H0(e,n){return n}function G0(e,n){if(bt){var a=Jt.formState;if(a!==null){e:{var r=gt;if(bt){if($t){t:{for(var c=$t,u=Di;c.nodeType!==8;){if(!u){c=null;break t}if(c=Ui(c.nextSibling),c===null){c=null;break t}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){$t=Ui(c.nextSibling),r=c.data==="F!";break e}}Ja(r)}r=!1}r&&(n=a[0])}}return a=Zn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:H0,lastRenderedState:n},a.queue=r,a=rg.bind(null,gt,r),r.dispatch=a,r=id(!1),u=ud.bind(null,gt,!1,r.queue),r=Zn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=QS.bind(null,gt,c,u,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function V0(e){var n=xn();return k0(n,Kt,e)}function k0(e,n,a){if(n=td(e,n,H0)[0],e=yc(Ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Jo(n)}catch(x){throw x===Rr?uc:x}else r=n;n=xn();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(gt.flags|=2048,Lr(9,{destroy:void 0},JS.bind(null,c,a),null)),[r,u,e]}function JS(e,n){e.action=n}function W0(e){var n=xn(),a=Kt;if(a!==null)return k0(n,a,e);xn(),n=n.memoizedState,a=xn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Lr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=gt.updateQueue,n===null&&(n=xc(),gt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function X0(){return xn().memoizedState}function Sc(e,n,a,r){var c=Zn();gt.flags|=e,c.memoizedState=Lr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Mc(e,n,a,r){var c=xn();r=r===void 0?null:r;var u=c.memoizedState.inst;Kt!==null&&r!==null&&Zf(r,Kt.memoizedState.deps)?c.memoizedState=Lr(n,u,a,r):(gt.flags|=e,c.memoizedState=Lr(1|n,u,a,r))}function j0(e,n){Sc(8390656,8,e,n)}function sd(e,n){Mc(2048,8,e,n)}function $S(e){gt.flags|=4;var n=gt.updateQueue;if(n===null)n=xc(),gt.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function q0(e){var n=xn().memoizedState;return $S({ref:n,nextImpl:e}),function(){if((Pt&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Y0(e,n){return Mc(4,2,e,n)}function Z0(e,n){return Mc(4,4,e,n)}function K0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Q0(e,n,a){a=a!=null?a.concat([e]):null,Mc(4,4,K0.bind(null,n,e),a)}function rd(){}function J0(e,n){var a=xn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Zf(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function $0(e,n){var a=xn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Zf(n,r[1]))return r[0];if(r=e(),qs){ye(!0);try{e()}finally{ye(!1)}}return a.memoizedState=[r,n],r}function od(e,n,a){return a===void 0||(Ra&1073741824)!==0&&(At&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=c_(),gt.lanes|=e,us|=e,a)}function eg(e,n,a,r){return hi(a,n)?a:as.current!==null?(e=od(e,a,r),hi(e,n)||(Sn=!0),e):(Ra&106)===0||(Ra&1073741824)!==0&&(At&261930)===0?(Sn=!0,e.memoizedState=a):(e=c_(),gt.lanes|=e,us|=e,n)}function tg(e,n,a,r,c){var u=Ve.p;Ve.p=u!==0&&8>u?u:8;var x=Se.T,A={};A.types=x!==null?x.types:null,Se.T=A,ud(e,!1,n,a);try{var z=c(),ne=Se.S;if(ne!==null&&ne(A,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var fe=YS(z,r);$o(e,n,fe,xi(e))}else $o(e,n,r,xi(e))}catch(xe){$o(e,n,{then:function(){},status:"rejected",reason:xe},xi())}finally{Ve.p=u,x!==null&&A.types!==null&&(x.types=A.types),Se.T=x}}function eM(){}function ld(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=ng(e).queue;tg(e,c,n,Dt,a===null?eM:function(){return ig(e),a(r)})}function ng(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Dt,baseState:Dt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:Dt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function ig(e){var n=ng(e);n.next===null&&(n=e.alternate.memoizedState),$o(e,n.next.queue,{},xi())}function cd(){return Pn(Qr)}function ag(){return xn().memoizedState}function sg(){return xn().memoizedState}function tM(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=xi();e=ns(a);var r=is(n,e,a);r!==null&&(ai(r,n,a),qo(r,n,a)),n={cache:Bf()},e.payload=n;return}n=n.return}}function nM(e,n,a){var r=xi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},bc(e)?og(n,a):(a=Rf(e,n,a,r),a!==null&&(ai(a,e,r),lg(a,n,r)))}function rg(e,n,a){var r=xi();$o(e,n,a,r)}function $o(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(bc(e))og(n,c);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var x=n.lastRenderedState,A=u(x,a);if(c.hasEagerState=!0,c.eagerState=A,hi(A,x))return ec(e,n,c,0),Jt===null&&$l(),!1}catch{}finally{}if(a=Rf(e,n,c,r),a!==null)return ai(a,e,r),lg(a,n,r),!0}return!1}function ud(e,n,a,r){if(r={lane:2,revertLane:eh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},bc(e)){if(n)throw Error(s(479))}else n=Rf(e,a,r,2),n!==null&&ai(n,e,2)}function bc(e){var n=e.alternate;return e===gt||n!==null&&n===gt}function og(e,n){Nr=gc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function lg(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Co(e,a)}}var Ec={readContext:Pn,use:vc,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useLayoutEffect:mn,useInsertionEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useSyncExternalStore:mn,useId:mn,useHostTransitionStatus:mn,useFormState:mn,useActionState:mn,useOptimistic:mn,useMemoCache:mn,useCacheRefresh:mn,useEffectEvent:mn},cg={readContext:Pn,use:vc,useCallback:function(e,n){return Zn().memoizedState=[e,n===void 0?null:n],e},useContext:Pn,useEffect:j0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Sc(4194308,4,K0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Sc(4194308,4,e,n)},useInsertionEffect:function(e,n){Sc(4,2,e,n)},useMemo:function(e,n){var a=Zn();n=n===void 0?null:n;var r=e();if(qs){ye(!0);try{e()}finally{ye(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Zn();if(a!==void 0){var c=a(n);if(qs){ye(!0);try{a(n)}finally{ye(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=nM.bind(null,gt,e),[r.memoizedState,e]},useRef:function(e){var n=Zn();return e={current:e},n.memoizedState=e},useState:function(e){e=id(e);var n=e.queue,a=rg.bind(null,gt,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:rd,useDeferredValue:function(e,n){var a=Zn();return od(a,e,n)},useTransition:function(){var e=id(!1);return e=tg.bind(null,gt,e.queue,!0,!1),Zn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=gt,c=Zn();if(bt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Jt===null)throw Error(s(349));(At&127)!==0||N0(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,j0(L0.bind(null,r,u,e),[e]),r.flags|=2048,Lr(9,{destroy:void 0},D0.bind(null,r,u,a,n),null),a},useId:function(){var e=Zn(),n=Jt.identifierPrefix;if(bt){var a=ea,r=$i;a=(r&~(1<<32-$e(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=_c++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ZS++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:cd,useFormState:G0,useActionState:G0,useOptimistic:function(e){var n=Zn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ud.bind(null,gt,!0,a),a.dispatch=n,[e,n]},useMemoCache:ed,useCacheRefresh:function(){return Zn().memoizedState=tM.bind(null,gt)},useEffectEvent:function(e){var n=Zn(),a={impl:e};return n.memoizedState=a,function(){if((Pt&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},ug={readContext:Pn,use:vc,useCallback:J0,useContext:Pn,useEffect:sd,useImperativeHandle:Q0,useInsertionEffect:Y0,useLayoutEffect:Z0,useMemo:$0,useReducer:yc,useRef:X0,useState:function(){return yc(Ca)},useDebugValue:rd,useDeferredValue:function(e,n){var a=xn();return eg(a,Kt.memoizedState,e,n)},useTransition:function(){var e=yc(Ca)[0],n=xn().memoizedState;return[typeof e=="boolean"?e:Jo(e),n]},useSyncExternalStore:C0,useId:ag,useHostTransitionStatus:cd,useFormState:V0,useActionState:V0,useOptimistic:function(e,n){var a=xn();return F0(a,Kt,e,n)},useMemoCache:ed,useCacheRefresh:sg,useEffectEvent:q0},iM={readContext:Pn,use:vc,useCallback:J0,useContext:Pn,useEffect:sd,useImperativeHandle:Q0,useInsertionEffect:Y0,useLayoutEffect:Z0,useMemo:$0,useReducer:nd,useRef:X0,useState:function(){return nd(Ca)},useDebugValue:rd,useDeferredValue:function(e,n){var a=xn();return Kt===null?od(a,e,n):eg(a,Kt.memoizedState,e,n)},useTransition:function(){var e=nd(Ca)[0],n=xn().memoizedState;return[typeof e=="boolean"?e:Jo(e),n]},useSyncExternalStore:C0,useId:ag,useHostTransitionStatus:cd,useFormState:W0,useActionState:W0,useOptimistic:function(e,n){var a=xn();return Kt!==null?F0(a,Kt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:ed,useCacheRefresh:sg,useEffectEvent:q0};function fd(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:y({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var dd={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=xi(),c=ns(r);c.payload=n,a!=null&&(c.callback=a),n=is(e,c,r),n!==null&&(ai(n,e,r),qo(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=xi(),c=ns(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=is(e,c,r),n!==null&&(ai(n,e,r),qo(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=xi(),r=ns(a);r.tag=2,n!=null&&(r.callback=n),n=is(e,r,a),n!==null&&(ai(n,e,a),qo(n,e,a))}};function fg(e,n,a,r,c,u,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,u,x):n.prototype&&n.prototype.isPureReactComponent?!zo(a,r)||!zo(c,u):!0}function dg(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&dd.enqueueReplaceState(n,n.state,null)}function Ys(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=y({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function hg(e){Jl(e)}function pg(e){console.error(e)}function mg(e){Jl(e)}function Tc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function gg(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function hd(e,n,a){return a=ns(a),a.tag=3,a.payload={element:null},a.callback=function(){Tc(e,n)},a}function _g(e){return e=ns(e),e.tag=3,e}function xg(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;e.payload=function(){return c(u)},e.callback=function(){gg(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){gg(n,a,r),typeof c!="function"&&(fs===null?fs=new Set([this]):fs.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function aM(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Hs(n,a,c,!0),a=Bn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Wn===null?jc():a.alternate===null&&gn===0&&(gn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===fc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Qd(e,r,c)),!1;case 22:return a.flags|=65536,r===fc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Qd(e,r,c)),!1}throw Error(s(435,a.tag))}return Qd(e,r,c),jc(),!1}if(bt)return n=Bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Uf&&(e=Error(s(422),{cause:r}),Vo(Ri(e,a)))):(r!==Uf&&(n=Error(s(423),{cause:r}),Vo(Ri(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=Ri(r,a),c=hd(e.stateNode,r,c),kf(e,c),gn!==4&&(gn=2)),!1;var u=Error(s(520),{cause:r});if(u=Ri(u,a),ol===null?ol=[u]:ol.push(u),gn!==4&&(gn=2),n===null)return!0;r=Ri(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=hd(a.stateNode,r,e),kf(a,e),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(fs===null||!fs.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=_g(c),xg(c,e,a,r),kf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var pd=Error(s(461)),Sn=!1;function Tn(e,n,a,r){n.child=e===null?M0(n,null,a,r):js(n,e.child,a,r)}function vg(e,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var x={};for(var A in r)A!=="ref"&&(x[A]=r[A])}else x=r;return Gs(n),r=Kf(e,n,a,x,u,c),A=Qf(),e!==null&&!Sn?(Jf(e,n,c),Na(e,n,c)):(bt&&A&&ac(n),n.flags|=1,Tn(e,n,r,c),n.child)}function yg(e,n,a,r,c){if(e===null){var u=a.type;return typeof u=="function"&&!Cf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,Sg(e,n,u,r,c)):(e=nc(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,!Md(e,c)){var x=u.memoizedProps;if(a=a.compare,a=a!==null?a:zo,a(x,r)&&e.ref===n.ref)return Na(e,n,c)}return n.flags|=1,e=Ea(u,r),e.ref=n.ref,e.return=n,n.child=e}function Sg(e,n,a,r,c){if(e!==null){var u=e.memoizedProps;if(zo(u,r)&&e.ref===n.ref)if(Sn=!1,n.pendingProps=r=u,Md(e,c))(e.flags&131072)!==0&&(Sn=!0);else return n.lanes=e.lanes,Na(e,n,c)}return md(e,n,a,r,c)}function Mg(e,n,a,r){var c=r.children,u=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return bg(e,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&cc(n,u!==null?u.cachePool:null),u!==null?T0(n,u):Xf(),A0(n);else return r=n.lanes=536870912,bg(e,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(cc(n,u.cachePool),T0(n,u),rs(),n.memoizedState=null):(e!==null&&cc(n,null),Xf(),rs());return Tn(e,n,c,a),n.child}function el(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function bg(e,n,a,r,c){var u=zf();return u=u===null?null:{parent:vn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},e!==null&&cc(n,null),Xf(),A0(n),e!==null&&Hs(e,n,r,!0),n.childLanes=c,null}function Ac(e,n){return n=wc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Eg(e,n,a){return js(n,e.child,null,a),e=Ac(n,n.pendingProps),e.flags|=2,pi(n),n.memoizedState=null,e}function sM(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(bt){if(r.mode==="hidden")return e=Ac(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},el(null,e);if(qf(n),(e=$t)?(e=K_(e,Di),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ka!==null?{id:$i,overflow:ea}:null,retryLane:536870912,hydrationErrors:null},a=o0(e),a.return=n,n.child=a,Nn=n,$t=null)):e=null,e===null)throw Ja(n);return n.lanes=536870912,null}return Ac(n,r)}var u=e.memoizedState;if(u!==null){var x=u.dehydrated;if(qf(n),c)if(n.flags&256)n.flags&=-257,n=Eg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(Sn||Hs(e,n,a,!1),c=(a&e.childLanes)!==0,Sn||c){if(as.current===null){if(r=Jt,r!==null&&(x=qa(r,a),x!==0&&x!==u.retryLane))throw u.retryLane=x,Ps(e,x),ai(r,e,x),pd;jc()}n=Eg(e,n,a)}else e=u.treeContext,$t=Ui(x.nextSibling),Nn=n,bt=!0,Qa=null,Di=!1,e!==null&&u0(n,e),n=Ac(n,r),n.flags|=134221824;return n}return e=Ea(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Ur(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function md(e,n,a,r,c){return Gs(n),a=Kf(e,n,a,r,void 0,c),r=Qf(),e!==null&&!Sn?(Jf(e,n,c),Na(e,n,c)):(bt&&r&&ac(n),n.flags|=1,Tn(e,n,a,c),n.child)}function Tg(e,n,a,r,c,u){return Gs(n),n.updateQueue=null,a=R0(n,r,a,c),w0(e),r=Qf(),e!==null&&!Sn?(Jf(e,n,u),Na(e,n,u)):(bt&&r&&ac(n),n.flags|=1,Tn(e,n,a,u),n.child)}function Ag(e,n,a,r,c){if(Gs(n),n.stateNode===null){var u=br,x=a.contextType;typeof x=="object"&&x!==null&&(u=Pn(x)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=dd,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},Gf(n),x=a.contextType,u.context=typeof x=="object"&&x!==null?Pn(x):br,u.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(fd(n,a,x,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(x=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),x!==u.state&&dd.enqueueReplaceState(u,u.state,null),Zo(n,r,u,c),Yo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){u=n.stateNode;var A=n.memoizedProps,z=Ys(a,A);u.props=z;var ne=u.context,fe=a.contextType;x=br,typeof fe=="object"&&fe!==null&&(x=Pn(fe));var xe=a.getDerivedStateFromProps;fe=typeof xe=="function"||typeof u.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,fe||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(A||ne!==x)&&dg(n,u,r,x),ts=!1;var Q=n.memoizedState;u.state=Q,Zo(n,r,u,c),Yo(),ne=n.memoizedState,A||Q!==ne||ts?(typeof xe=="function"&&(fd(n,a,xe,r),ne=n.memoizedState),(z=ts||fg(n,a,z,r,Q,ne,x))?(fe||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=ne),u.props=r,u.state=ne,u.context=x,r=z):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Vf(e,n),x=n.memoizedProps,fe=Ys(a,x),u.props=fe,xe=n.pendingProps,Q=u.context,ne=a.contextType,z=br,typeof ne=="object"&&ne!==null&&(z=Pn(ne)),A=a.getDerivedStateFromProps,(ne=typeof A=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(x!==xe||Q!==z)&&dg(n,u,r,z),ts=!1,Q=n.memoizedState,u.state=Q,Zo(n,r,u,c),Yo();var ce=n.memoizedState;x!==xe||Q!==ce||ts||e!==null&&e.dependencies!==null&&oc(e.dependencies)?(typeof A=="function"&&(fd(n,a,A,r),ce=n.memoizedState),(fe=ts||fg(n,a,fe,r,Q,ce,z)||e!==null&&e.dependencies!==null&&oc(e.dependencies))?(ne||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,ce,z),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,ce,z)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ce),u.props=r,u.state=ce,u.context=z,r=fe):(typeof u.componentDidUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),r=!1)}return u=r,Ur(e,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,e!==null&&r?(n.child=js(n,e.child,null,c),n.child=js(n,null,a,c)):Tn(e,n,a,c),n.memoizedState=u.state,e=n.child):e=Na(e,n,c),e}function wg(e,n,a,r){return Is(),n.flags|=256,Tn(e,n,a,r),n.child}var gd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _d(e){return{baseLanes:e,cachePool:g0()}}function xd(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=_i),e}function Rg(e,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,x;if((x=u)||(x=e!==null&&e.memoizedState===null?!1:(In.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(bt){if(c?ss(n):rs(),(e=$t)?(e=K_(e,Di),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ka!==null?{id:$i,overflow:ea}:null,retryLane:536870912,hydrationErrors:null},a=o0(e),a.return=n,n.child=a,Nn=n,$t=null)):e=null,e===null)throw Ja(n);return _h(e)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(rs(),c=n.mode,u=wc({mode:"hidden",children:u},c),r=Bs(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=_d(a),r.childLanes=xd(e,x,a),n.memoizedState=gd,el(null,r)):(ss(n),vd(n,u))}var A=e.memoizedState;if(A!==null){var z=A.dehydrated;if(z!==null)return rM(e,n,u,x,r,z,A,a)}return c?(rs(),c=r.fallback,u=n.mode,A=e.child,z=A.sibling,r=Ea(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,z!==null?c=Ea(z,c):(c=Bs(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,el(null,r),r=n.child,c=e.child.memoizedState,c===null?c=_d(a):(u=c.cachePool,u!==null?(A=vn._currentValue,u=u.parent!==A?{parent:A,pool:A}:u):u=g0(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=xd(e,x,a),n.memoizedState=gd,el(e.child,r)):(ss(n),a=e.child,e=a.sibling,a=Ea(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function vd(e,n){return n=wc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function wc(e,n){return e=ei(22,e,null,n),e.lanes=0,e}function Rc(e,n,a){return js(n,e.child,null,a),e=vd(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function rM(e,n,a,r,c,u,x,A){if(a)return n.flags&256?(ss(n),n.flags&=-257,Rc(e,n,A)):n.memoizedState!==null?(rs(),n.child=e.child,n.flags|=128,null):(rs(),u=c.fallback,x=n.mode,c=wc({mode:"visible",children:c.children},x),u=Bs(u,x,A,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,js(n,e.child,null,A),c=n.child,c.memoizedState=_d(A),c.childLanes=xd(e,r,A),n.memoizedState=gd,el(null,c));if(ss(n),_h(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Vo({value:c,source:null,stack:null})),Rc(e,n,A)}if(Sn||Hs(e,n,A,!1),r=(A&e.childLanes)!==0,Sn||r){if(as.current!==null)return Rc(e,n,A);if(r=Jt,r!==null&&(c=qa(r,A),c!==0&&c!==x.retryLane))throw x.retryLane=c,Ps(e,c),ai(r,e,c),pd;return gh(u)||jc(),Rc(e,n,A)}return gh(u)?(n.flags|=192,n.child=e.child,null):(e=x.treeContext,$t=Ui(u.nextSibling),Nn=n,bt=!0,Qa=null,Di=!1,e!==null&&u0(n,e),n=vd(n,c.children),n.flags|=134221824,n)}function Cg(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),rc(e.return,n,a)}function Ng(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&mc(a)===null&&(n=e),e=e.sibling}return n}function Cc(e,n,a,r,c,u){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=c,x.treeForkCount=u)}function yd(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Sd(e,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var x=In.current;if(n.flags&128)return Ko(n,x),null;var A=(x&2)!==0;if(A?(x=x&1|2,n.flags|=128):x&=1,Ko(n,x),c==="backwards"&&e!==null?(yd(e),Tn(e,n,r,a),yd(e)):Tn(e,n,r,a),r=bt?Go:0,!A&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cg(e,a,n);else if(e.tag===19)Cg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=Ng(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,yd(n)),Cc(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&mc(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}Cc(n,!0,a,null,u,r);break;case"together":Cc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Ng(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Cc(n,!1,c,a,u,r)}return n.child}function Dg(e,n,a){var r=n.pendingProps;return $a(n,n.type,r.value),Tn(e,n,r.children,a),n.child}function Na(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),us|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Hs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Ea(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Ea(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Md(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&oc(e)))}function oM(e,n,a){switch(n.tag){case 3:On(n,n.stateNode.containerInfo),$a(n,vn,e.memoizedState.cache),Is();break;case 27:case 5:Vn(n);break;case 4:On(n,n.stateNode.containerInfo);break;case 10:$a(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,qf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ss(n),n.flags|=128,null;r=Hs(e,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Rg(e,n,a):(ss(n),e=Na(e,n,a),e!==null?e.sibling:null)}ss(n);break;case 19:if(n.flags&128)return Sd(e,n,a);if(c=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Hs(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Sd(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Ko(n,In.current),r)break;return null;case 22:return n.lanes=0,Mg(e,n,a,n.pendingProps);case 24:$a(n,vn,e.memoizedState.cache)}return Na(e,n,a)}function Lg(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)Sn=!0;else{if(!Md(e,a)&&(n.flags&128)===0)return Sn=!1,oM(e,n,a);Sn=(e.flags&131072)!==0}else Sn=!1,bt&&(n.flags&1048576)!==0&&c0(n,Go,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(e=Ws(n.elementType),n.type=e,typeof e=="function")Cf(e)?(r=Ys(e,r),n.tag=1,n=Ag(null,n,e,r,a)):(n.tag=0,n=md(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===Y){n.tag=11,n=vg(null,n,e,r,a);break e}else if(c===$){n.tag=14,n=yg(null,n,e,r,a);break e}else if(c===Z){n.tag=10,n.type=e,n=Dg(null,n,a);break e}}throw n=Ge(e)||e,Error(s(306,n,""))}}return n;case 0:return md(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Ys(r,n.pendingProps),Ag(e,n,r,c,a);case 3:e:{if(On(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,Vf(e,n),Zo(n,r,null,a);var x=n.memoizedState;if(r=x.cache,$a(n,vn,r),r!==u.cache&&Pf(n,[vn],a,!0),Yo(),r=x.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=wg(e,n,r,a);break e}else if(r!==c){c=Ri(Error(s(424)),n),Vo(c),n=wg(e,n,r,a);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for($t=Ui(e.firstChild),Nn=n,bt=!0,Qa=null,Di=!0,a=M0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Is(),r===c){n=Na(e,n,a);break e}Tn(e,n,r,a)}n=n.child}return n;case 26:return Ur(e,n),e===null?(a=ix(n.type,null,n.pendingProps,null))?n.memoizedState=a:bt||(n.stateNode=P_(n.type,n.pendingProps,pn.current,n)):n.memoizedState=ix(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Vn(n),e===null&&bt&&(r=n.stateNode=$_(n.type,n.pendingProps,pn.current),Nn=n,Di=!0,c=$t,ps(n.type)?(xh=c,$t=Ui(r.firstChild)):$t=c),Tn(e,n,n.pendingProps.children,a),Ur(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&bt&&((c=r=$t)&&(r=tb(r,n.type,n.pendingProps,Di),r!==null?(n.stateNode=r,Nn=n,$t=Ui(r.firstChild),Di=!1,c=!0):c=!1),c||Ja(n)),Vn(n),c=n.type,u=n.pendingProps,x=e!==null?e.memoizedProps:null,r=u.children,ch(c,u)?r=null:x!==null&&ch(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=Kf(e,n,KS,null,null,a),Qr._currentValue=c),Ur(e,n),Tn(e,n,r,a),n.child;case 6:return e===null&&bt&&((e=a=$t)&&(a=nb(a,n.pendingProps,Di),a!==null?(n.stateNode=a,Nn=n,$t=null,e=!0):e=!1),e||Ja(n)),null;case 13:return Rg(e,n,a);case 4:return On(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=js(n,null,r,a):Tn(e,n,r,a),n.child;case 11:return vg(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Ur(e,n),Tn(e,n,r,a),n.child;case 8:return Tn(e,n,n.pendingProps.children,a),n.child;case 12:return Tn(e,n,n.pendingProps.children,a),n.child;case 10:return Dg(e,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Gs(n),c=Pn(c),r=r(c),n.flags|=1,Tn(e,n,r,a),n.child;case 14:return yg(e,n,n.type,n.pendingProps,a);case 15:return Sg(e,n,n.type,n.pendingProps,a);case 19:return Sd(e,n,a);case 31:return sM(e,n,a);case 22:return Mg(e,n,a,n.pendingProps);case 24:return Gs(n),r=Pn(vn),e===null?(c=zf(),c===null&&(c=Jt,u=Bf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},Gf(n),$a(n,vn,c)):((e.lanes&a)!==0&&(Vf(e,n),Zo(n,null,null,a),Yo()),c=e.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),$a(n,vn,r)):(r=u.cache,$a(n,vn,r),r!==c.cache&&Pf(n,[vn],a,!0))),Tn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:bt&&ac(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Ur(e,n),Tn(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Da(e){e.flags|=4}function bd(e,n,a,r,c){var u;if((u=(e.mode&32)!==0)&&(u=a===null?ox(n,r):ox(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(h_())e.flags|=8192;else throw Xs=fc,Hf}else e.flags&=-16777217}function Ug(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!lx(n))if(h_())e.flags|=8192;else throw Xs=fc,Hf}function Nc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?fr():536870912,e.lanes|=n,Ir|=n)}function tl(e,n){if(!bt)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function en(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function lM(e,n,a){var r=n.pendingProps;switch(Lf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return en(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),wa(vn),K(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ar(n)?Da(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Of())),en(n),null;case 26:var c=n.type,u=n.memoizedState;return e===null?(Da(n),u!==null?(en(n),Ug(n,u)):(en(n),bd(n,c,null,r,a))):u?u!==e.memoizedState?(Da(n),en(n),Ug(n,u)):(en(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Da(n),en(n),bd(n,c,e,r,a)),null;case 27:if(Vt(n),a=pn.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Da(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),n.subtreeFlags&=-33554433,null}e=hn.current,Ar(n)?f0(n):(e=$_(c,r,a),n.stateNode=e,Da(n))}return en(n),n.subtreeFlags&=-33554433,null;case 5:if(Vt(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Da(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),n.subtreeFlags&=-33554433,null}if(u=hn.current,Ar(n))f0(n);else{var x=dl(pn.current);switch(u){case 1:u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=x.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?x.createElement(c,{is:r.is}):x.createElement(c)}}u[En]=n,u[Fn]=r;e:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)u.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break e;for(;x.sibling===null;){if(x.return===null||x.return===n)break e;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=u;e:switch(Hn(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Da(n)}}return en(n),n.subtreeFlags&=-33554433,bd(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Da(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=pn.current,Ar(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=Nn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[En]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||L_(e.nodeValue,a)),e||Ja(n,!0)}else e=dl(e).createTextNode(r),e[En]=n,n.stateNode=e}return en(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Ar(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[En]=n}else Is(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),e=!1}else a=Of(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(pi(n),n):(pi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return en(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Ar(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[En]=n}else Is(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),c=!1}else c=Of(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(pi(n),n):(pi(n),null)}return pi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Nc(n,n.updateQueue),en(n),null);case 4:return K(),e===null&&ah(n.stateNode.containerInfo),n.flags|=67108864,en(n),null;case 10:return wa(n.type),en(n),null;case 19:if(Yf(n),r=n.memoizedState,r===null)return en(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)tl(r,!1);else{if(gn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(u=mc(e),u!==null){for(n.flags|=128,tl(r,!1),e=u.updateQueue,n.updateQueue=e,Nc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)r0(a,e),a=a.sibling;return Ko(n,In.current&1|2),bt&&Ta(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&he()>Vc&&(n.flags|=128,c=!0,tl(r,!1),n.lanes=4194304)}else{if(!c)if(e=mc(u),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Nc(n,e),tl(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!bt)return en(n),null}else 2*he()-r.renderingStartTime>Vc&&a!==536870912&&(n.flags|=128,c=!0,tl(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(e=r.last,e!==null?e.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){e=r.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=he(),e.sibling=null,u=In.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||bt?Ko(n,u):(a=u,st(Bn,n),st(In,a),Wn===null&&(Wn=n)),bt&&Ta(n,r.treeForkCount),e}return en(n),null;case 22:case 23:return pi(n),jf(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),a=n.updateQueue,a!==null&&Nc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&zt(ks),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),wa(vn),en(n),null;case 25:return null;case 30:return n.flags|=33554432,en(n),null}throw Error(s(156,n.tag))}function cM(e,n){switch(Lf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return wa(vn),K(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Vt(n),null;case 31:if(n.memoizedState!==null){if(pi(n),n.alternate===null)throw Error(s(340));Is()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(pi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Is()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Yf(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return K(),null;case 10:return wa(n.type),null;case 22:case 23:return pi(n),jf(),e!==null&&zt(ks),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return wa(vn),null;case 25:return null;default:return null}}function Og(e,n){switch(Lf(n),n.tag){case 3:wa(vn),K();break;case 26:case 27:case 5:Vt(n);break;case 4:K();break;case 31:n.memoizedState!==null&&pi(n);break;case 13:pi(n);break;case 19:Yf(n);break;case 10:wa(n.type);break;case 22:case 23:pi(n),jf(),e!==null&&zt(ks);break;case 24:wa(vn)}}function nl(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var u=a.create,x=a.inst;r=u(),x.destroy=r}a=a.next}while(a!==c)}}catch(A){Xt(n,n.return,A)}}function os(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&e)===e){var x=r.inst,A=x.destroy;if(A!==void 0){x.destroy=void 0,c=n;var z=a,ne=A;try{ne()}catch(fe){Xt(c,z,fe)}}}r=r.next}while(r!==u)}}catch(fe){Xt(n,n.return,fe)}}function Fg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{E0(n,a)}catch(r){Xt(e,e.return,r)}}}function Pg(e,n,a){a.props=Ys(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Xt(e,n,r)}}function ta(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var c=e.stateNode,u=Ma(e.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=k_(u)),r=c.ref;break;case 7:if(e.stateNode===null){var x=new vi(e);g(e.child,!1,$M,x,void 0,void 0),e.stateNode=x}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(A){Xt(e,n,A)}}function zn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Xt(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Xt(e,n,c)}else a.current=null}function Dc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Z_(e.stateNode,n[a])}function Bg(e){for(var n=e.return;n!==null&&(Td(n)&&Z_(e.stateNode,n.stateNode),!Ed(n));)n=n.return}function il(e){for(var n=e.return;n!==null&&(Td(n)&&eb(e.stateNode,n.stateNode),!Ed(n));)n=n.return}function Ed(e){return e.tag===5||e.tag===3||e.tag===27}function Td(e){return e&&e.tag===7&&e.stateNode!==null}function Ad(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Xt(e,e.return,c)}}function wd(e,n,a){try{var r=e.stateNode;FM(r,e.type,a,n),r[Fn]=n}catch(c){Xt(e,e.return,c)}}function Ig(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ps(e.type)||e.tag===4}function Rd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ig(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ps(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Cd(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ji)),Dc(e,r),ct=!0;else if(c!==4&&(c===27&&(Dc(e,r),r=null,ps(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(Cd(e,n,a,r),e=e.sibling;e!==null;)Cd(e,n,a,r),e=e.sibling}function Lc(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Dc(e,r),ct=!0;else if(c!==4&&(c===27&&(Dc(e,r),r=null,ps(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Lc(e,n,a,r),e=e.sibling;e!==null;)Lc(e,n,a,r),e=e.sibling}function zg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Hn(n,r,a),n[En]=e,n[Fn]=a}catch(u){Xt(e,e.return,u)}}var Uc=!1,mi=null;function Hg(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Uc=!0)}var na=null;function Gg(){var e=na;return na=null,e}var ti=0;function Or(e,n,a,r,c){return ti=0,Vg(e.child,n,a,r,c)}function Vg(e,n,a,r,c){for(var u=!1;e!==null;){if(e.tag===5){var x=e.stateNode;if(r!==null){var A=dh(x);r.push(A),A.view&&(u=!0)}else u||dh(x).view&&(u=!0);Uc=!0,G_(x,ti===0?n:n+"_"+ti,a),ti++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||Vg(e.child,n,a,r,c)&&(u=!0));e=e.sibling}return u}function ia(e,n){for(;e!==null;)e.tag===5?V_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ia(e.child,n)),e=e.sibling}function Oc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Oc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ba(n.default,n.share),n!=="none"&&(Or(e,a,n,null,!1)||ia(e.child,!1))}e=e.sibling}}function Nd(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,c=Ma(r,a),u=ba(r.default,a.paired?r.share:r.enter);u!=="none"?Or(e,c,u,null,!1)?(Oc(e),a.paired||n||Vr(e,r.onEnter)):ia(e.child,!1):Oc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Nd(e,n),e=e.sibling;else Oc(e)}function Dd(e){if(mi!==null&&mi.size!==0){var n=mi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=ba(a.default,a.share);if(u!=="none"&&(Or(e,r,u,null,!1)?(u=e.stateNode,c.paired=u,u.paired=c,Vr(e,a.onShare)):ia(e.child,!1)),n.delete(r),n.size===0)break}}}Dd(e)}e=e.sibling}}}function Ld(e){if(e.tag===30){var n=e.memoizedProps,a=Ma(n,e.stateNode),r=mi!==null?mi.get(a):void 0,c=ba(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Or(e,a,c,null,!1)?r!==void 0?(c=e.stateNode,r.paired=c,c.paired=r,mi.delete(a),Vr(e,n.onShare)):Vr(e,n.onExit):ia(e.child,!1)),mi!==null&&Dd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ld(e),e=e.sibling;else mi!==null&&Dd(e)}function kg(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=Ma(n,e.stateNode);n=ba(n.default,n.update),e.flags&=-5,n!=="none"&&Or(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&kg(e);e=e.sibling}}function Ud(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,ia(e.child,!1))}Ud(e)}e=e.sibling}}function Fc(e){if(e.tag===30)e.stateNode.paired=null,ia(e.child,!1),Ud(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Fc(e),e=e.sibling;else Ud(e)}function Wg(e){for(e=e.child;e!==null;)e.tag===30?ia(e.child,!1):(e.subtreeFlags&33554432)!==0&&Wg(e),e=e.sibling}function Od(e,n,a,r,c,u,x){for(var A=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(u!==null&&ti<u.length){var ne=u[ti],fe=dh(z);(ne.view||fe.view)&&(A=!0);var xe;if(xe=(e.flags&4)===0)if(fe.clip)xe=!0;else{xe=ne.rect;var Q=fe.rect;xe=xe.y!==Q.y||xe.x!==Q.x||xe.height!==Q.height||xe.width!==Q.width}xe&&(e.flags|=4),fe.abs?fe=!ne.abs:(ne=ne.rect,fe=fe.rect,fe=ne.height!==fe.height||ne.width!==fe.width),fe&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&G_(z,ti===0?a:a+"_"+ti,c),A&&(e.flags&4)!==0||(na===null&&(na=[]),na.push(z,ti===0?r:r+"_"+ti,n.memoizedProps)),ti++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?e.flags|=n.flags&32:Od(e,n.child,a,r,c,u,x)&&(A=!0));n=n.sibling}return A}function Xg(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,c=Ma(a,r),u=ba(a.default,a.update),x;x=e.memoizedState,e.memoizedState=null,r=e;var A=e.child;ti=0,c=Od(r,A,c,c,u,x,!1),(e.flags&4)!==0&&c&&Vr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Xg(e);e=e.sibling}}var Dn=!1,Ht=!1,aa=!1,Fd=!1,jg=typeof WeakSet=="function"?WeakSet:Set,Ln=null,sa=!1,al=!1,Pc=!1,Pd=!1;function uM(e,n,a){if(e=e.containerInfo,oh=Jr,e=Km(e),Mf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break e}var A=0,z=-1,ne=-1,fe=0,xe=0,Q=e,ce=null;t:for(;;){for(var Ie;Q!==r||u!==0&&Q.nodeType!==3||(z=A+u),Q!==x||c!==0&&Q.nodeType!==3||(ne=A+c),Q.nodeType===3&&(A+=Q.nodeValue.length),(Ie=Q.firstChild)!==null;)ce=Q,Q=Ie;for(;;){if(Q===e)break t;if(ce===r&&++fe===u&&(z=A),ce===x&&++xe===c&&(ne=A),(Ie=Q.nextSibling)!==null)break;Q=ce,ce=Q.parentNode}Q=Ie}r=z===-1||ne===-1?null:{start:z,end:ne}}else r=null}r=r||{start:0,end:0}}else r=null;for(lh={focusedElem:e,selectionRange:r},Jr=!1,a=(a&335544064)===a,Ln=n,n=a?9270:1024;Ln!==null;){if(e=Ln,a&&(r=e.deletions,r!==null))for(u=0;u<r.length;u++)a&&Ld(r[u]);if(e.alternate===null&&(e.flags&2)!==0)a&&Hg(e),Bc(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Ld(r),Bc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Hg(e),Bc(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,Ln=r):(a&&kg(e),Bc(a))}}mi=null}function Bc(e){for(;Ln!==null;){var n=Ln,a=e,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var x=Ys(n.type,c);a=u.getSnapshotBeforeUpdate(x,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(A){Xt(n,n.return,A)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)mh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":mh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=Ma(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ba(c.default,c.update),c!=="none"&&Or(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Ln=r;break}Ln=n.return}}function qg(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ra(e,a),r&4&&nl(5,a);break;case 1:if(ra(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){Xt(a,a.return,x)}else{var c=Ys(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Xt(a,a.return,x)}}r&64&&Fg(a),r&512&&ta(a,a.return);break;case 3:if(ra(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{E0(e,n)}catch(x){Xt(a,a.return,x)}}break;case 27:n===null&&r&4&&zg(a);case 26:case 5:ra(e,a),n===null&&r&4&&Ad(a),r&512&&ta(a,a.return);break;case 12:ra(e,a);break;case 31:ra(e,a),r&4&&Qg(e,a);break;case 13:ra(e,a),r&4&&Jg(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=MM.bind(null,a),ib(e,a))));break;case 22:if(r=a.memoizedState!==null||Dn,!r){var u=n!==null&&n.memoizedState!==null||Ht;n=Dn,c=Ht,Dn=r,(Ht=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Gi(e,a,r)):ra(e,a),Dn=n,Ht=c}break;case 30:ra(e,a),r&512&&ta(a,a.return);break;case 7:r&512&&ta(a,a.return);default:ra(e,a)}}function Bd(e,n){for(e=e.child;e!==null;)Yg(e,n),e=e.sibling}function Yg(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=e.stateNode,u=e.memoizedProps.style,x=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(z){Xt(e,e.return,z)}Id(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,ct=!0}catch(z){Xt(e,e.return,z)}break;case 18:try{var A=e.stateNode;n?H_(A,!0):H_(e.stateNode,!1)}catch(z){Xt(e,e.return,z)}break;case 22:case 23:e.memoizedState===null&&Bd(e,n);break;default:Bd(e,n)}}function Id(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,r=n;switch(a.tag){case 4:Yg(a,r);break e;case 22:a.memoizedState===null&&Id(a,r);break e;default:Id(a,r)}}e=e.sibling}}function Zg(e){var n=e.alternate;n!==null&&(e.alternate=null,Zg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&De(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var on=null,ni=!1;function zi(e,n,a){for(a=a.child;a!==null;)Kg(e,n,a),a=a.sibling}function Kg(e,n,a){if(Ze&&typeof Ze.onCommitFiberUnmount=="function")try{Ze.onCommitFiberUnmount(Oe,a)}catch{}switch(a.tag){case 26:Ht||zn(a,n),zi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ht&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ht||zn(a,n),il(a);var r=on,c=ni;ps(a.type)&&(on=a.stateNode,ni=!1),zi(e,n,a),ex(a.stateNode,a.type,a.memoizedProps),on=r,ni=c;break;case 5:Ht||zn(a,n),il(a);case 6:if(a.tag===6&&il(a),r=on,c=ni,on=null,zi(e,n,a),on=r,ni=c,on!==null)if(ni)try{(on.nodeType===9?on.body:on.nodeName==="HTML"?on.ownerDocument.body:on).removeChild(a.stateNode),ct=!0}catch(u){Xt(a,n,u)}else try{on.removeChild(a.stateNode),ct=!0}catch(u){Xt(a,n,u)}break;case 18:on!==null&&(ni?(e=on,z_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),$r(e)):z_(on,a.stateNode));break;case 4:r=on,c=ni,on=a.stateNode.containerInfo,ni=!0,zi(e,n,a),on=r,ni=c;break;case 0:case 11:case 14:case 15:os(2,a,n),Ht||os(4,a,n),zi(e,n,a);break;case 1:Ht||(zn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Pg(a,n,r)),zi(e,n,a);break;case 21:zi(e,n,a);break;case 22:Ht=(r=Ht)||a.memoizedState!==null,zi(e,n,a),Ht=r;break;case 30:zn(a,n),zi(e,n,a);break;case 7:Ht||zn(a,n),zi(e,n,a);break;default:zi(e,n,a)}}function Qg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{$r(e)}catch(a){Xt(n,n.return,a)}}}function Jg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{$r(e)}catch(a){Xt(n,n.return,a)}}function fM(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new jg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new jg),n;default:throw Error(s(435,e.tag))}}function Ic(e,n){var a=fM(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=bM.bind(null,e,r);r.then(c,c)}})}function Kn(e,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],x=e,A=n,z=A;e:for(;z!==null;){switch(z.tag){case 27:if(ps(z.type)){on=z.stateNode,ni=!1;break e}break;case 5:on=z.stateNode,ni=!1;break e;case 3:case 4:on=z.stateNode.containerInfo,ni=!0;break e}z=z.return}if(on===null)throw Error(s(160));Kg(x,A,u),on=null,ni=!1,x=u.alternate,x!==null&&(x.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)$g(n,e,a),n=n.sibling}var Hi=null;function $g(e,n,a){var r=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var x=r[u];x.ref.impl=x.nextImpl}Kn(n,e,a),Qn(e),c&4&&(os(3,e,e.return),nl(3,e),os(5,e,e.return));break;case 1:Kn(n,e,a),Qn(e),c&512&&(Ht||r===null||zn(r,r.return)),c&64&&Dn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Hi,Kn(n,e,a),Qn(e),c&512&&(Ht||r===null||zn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Dn)e.stateNode=P_(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,a=e.memoizedProps,c=u.ownerDocument||u;t:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Re]||r[En]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Hn(r,n,a),r[En]=e,ze(r),n=r;break e;case"link":if(u=rx("link","href",c).get(n+(a.href||""))){for(x=0;x<u.length;x++)if(r=u[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(x,1);break t}}r=c.createElement(n),Hn(r,n,a),c.head.appendChild(r);break;case"meta":if(u=rx("meta","content",c).get(n+(a.content||""))){for(x=0;x<u.length;x++)if(r=u[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(x,1);break t}}r=c.createElement(n),Hn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[En]=e,ze(r),n=r}e.stateNode=n}else Dn||Mh(u,e.type,e.stateNode);else e.stateNode=sx(u,a,e.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Ht||n.parentNode.removeChild(n)):c.count--,a===null?Dn||Mh(u,e.type,e.stateNode):sx(u,a,e.memoizedProps)):a===null&&e.stateNode!==null&&wd(e,e.memoizedProps,r.memoizedProps);break;case 27:Kn(n,e,a),Qn(e),c&512&&(Ht||r===null||zn(r,r.return)),r!==null&&c&4&&wd(e,e.memoizedProps,r.memoizedProps);break;case 5:if(u=aa,aa=!1,Kn(n,e,a),aa=u,Qn(e),c&512&&(Ht||r===null||zn(r,r.return)),e.flags&32){n=e.stateNode;try{gr(n,""),ct=!0}catch(fe){Xt(e,e.return,fe)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,wd(e,n,r!==null?r.memoizedProps:n)),c&1024&&(Fd=!0);break;case 6:if(Kn(n,e,a),Qn(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,ct=!0}catch(fe){Xt(e,e.return,fe)}}break;case 3:if(ct=!1,$c=null,u=Hi,Hi=hl(n.containerInfo),Kn(n,e,a),Hi=u,Qn(e),c&4&&r!==null&&r.memoizedState.isDehydrated)try{$r(n.containerInfo)}catch(fe){Xt(e,e.return,fe)}Fd&&(Fd=!1,e_(e)),ct=!1;break;case 4:c=aa,aa=Dn,r=Us(),u=Hi,Hi=hl(e.stateNode.containerInfo),Kn(n,e,a),Qn(e),Hi=u,ct&&al&&(Pc=!0),ct=r,aa=c;break;case 12:Kn(n,e,a),Qn(e);break;case 31:Kn(n,e,a),Qn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ic(e,n)));break;case 13:Kn(n,e,a),Qn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Gc=he()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ic(e,n)));break;case 22:u=e.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var A=Dn,z=Ht,ne=aa;Dn=A||u,aa=ne||u,Ht=z||x,Kn(n,e,a),Ht=z,aa=ne,Dn=A,Qn(e),c&8192&&(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||x||Dn||Ht||(n=x||Ht,a=Dn,r=Ht,Dn=u||Dn,Ht=n,ls(e,2),Dn=a,Ht=r),!u&&aa||Bd(e,u)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Ic(e,a))));break;case 19:Kn(n,e,a),Qn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ic(e,n)));break;case 30:c&512&&(Ht||r===null||zn(r,r.return)),c=Us(),u=al,x=(a&335544064)===a,A=e.memoizedProps,al=x&&ba(A.default,A.update)!=="none",Kn(n,e,a),Qn(e),x&&r!==null&&ct&&(e.flags|=4),al=u,ct=c;break;case 21:break;case 7:c&512&&(Ht||r===null||zn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Kn(n,e,a),Qn(e)}}function Qn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(Ig(r)){a=r;break}r=r.return}r=null;for(var c=e.return;c!==null;){if(Td(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(Ed(c))break;c=c.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,z=Rd(e);Lc(e,z,A,x);break;case 5:var ne=a.stateNode;a.flags&32&&(gr(ne,""),a.flags&=-33);var fe=Rd(e);Lc(e,fe,ne,x);break;case 3:case 4:var xe=a.stateNode.containerInfo,Q=Rd(e);Cd(e,Q,xe,x);break;default:throw Error(s(161))}}catch(ce){Xt(e,e.return,ce)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function e_(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;e_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Jr=!0,n.reset(),Jr=!1),e=e.sibling}}function Fr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)t_(n,e),n=n.sibling;else Xg(n)}function t_(e,n){var a=e.alternate;if(a===null)Nd(e,!1);else switch(e.tag){case 3:if(Pd=sa=!1,Gg(),Fr(n,e),!sa&&!Pc){if(e=na,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var c=e[r+1];V_(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Pd=!0}na=null;break;case 5:Fr(n,e);break;case 4:r=sa,sa=!1,Fr(n,e),sa&&(Pc=!0),sa=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Nd(e,!1):Fr(n,e));break;case 30:r=sa,c=Gg(),sa=!1,Fr(n,e),sa&&(e.flags|=4);var u=e.memoizedProps,x=e.stateNode;n=Ma(u,x),x=Ma(a.memoizedProps,x);var A=ba(u.default,u.update);A==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=e.child,ti=0,n=Od(e,a,n,x,A,u,!0),ti!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Vr(e,e.memoizedProps.onUpdate),na=c):c!==null&&(c.push.apply(c,na),na=c),sa=(e.flags&32)!==0?!0:r;break;default:Fr(n,e)}}function ra(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)qg(e,n.alternate,n),n=n.sibling}function ls(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:os(4,a,a.return),ls(a,r);break;case 1:zn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Pg(a,a.return,c),ls(a,r);break;case 27:(r&2)!==0&&ex(a.stateNode,a.type,a.memoizedProps);case 5:zn(a,a.return),a.tag!==5&&a.tag!==27||il(a),ls(a,r);break;case 6:il(a);break;case 26:zn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ht||c.parentNode.removeChild(c),ls(a,r);break;case 22:a.memoizedState===null&&ls(a,r);break;case 30:zn(a,a.return),ls(a,r);break;case 7:zn(a,a.return);default:ls(a,r)}e=e.sibling}}function Gi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=e,u=n,x=u.flags,A=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Gi(c,u,a),nl(4,u);break;case 1:if(Gi(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(fe){Xt(r,r.return,fe)}if(r=u,c=r.updateQueue,c!==null){var z=r.stateNode;try{var ne=c.shared.hiddenCallbacks;if(ne!==null)for(c.shared.hiddenCallbacks=null,c=0;c<ne.length;c++)b0(ne[c],z)}catch(fe){Xt(r,r.return,fe)}}A&&x&64&&Fg(u),ta(u,u.return);break;case 27:(a&2)!==0&&zg(u);case 5:u.tag!==5&&u.tag!==27||Bg(u),Gi(c,u,a),A&&r===null&&x&4&&Ad(u),ta(u,u.return);break;case 6:Bg(u);break;case 26:z=u.stateNode,u.memoizedState!==null||z===null||Dn||Mh(hl(z.ownerDocument),u.type,z),Gi(c,u,a),A&&r===null&&x&4&&Ad(u),ta(u,u.return);break;case 12:Gi(c,u,a);break;case 31:Gi(c,u,a),A&&x&4&&Qg(c,u);break;case 13:Gi(c,u,a),A&&x&4&&Jg(c,u);break;case 22:u.memoizedState===null&&Gi(c,u,a),ta(u,u.return);break;case 30:Gi(c,u,a),ta(u,u.return);break;case 7:ta(u,u.return);default:Gi(c,u,a)}n=n.sibling}}function zd(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&ko(a))}function Hd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&ko(e))}function Li(e,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)n_(e,n,a,r),n=n.sibling;else c&&Wg(n)}function n_(e,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Fc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Li(e,n,a,r),u&2048&&nl(9,n);break;case 1:Li(e,n,a,r);break;case 3:Li(e,n,a,r),c&&Pd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&ko(u)));break;case 12:if(u&2048){Li(e,n,a,r),u=n.stateNode;try{var x=n.memoizedProps,A=x.id,z=x.onPostCommit;typeof z=="function"&&z(A,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(ne){Xt(n,n.return,ne)}}else Li(e,n,a,r);break;case 31:Li(e,n,a,r);break;case 13:Li(e,n,a,r);break;case 23:break;case 22:x=n.stateNode,A=n.alternate,n.memoizedState!==null?(c&&A!==null&&A.memoizedState===null&&Fc(A),x._visibility&2?Li(e,n,a,r):sl(e,n)):(c&&A!==null&&A.memoizedState!==null&&Fc(n),x._visibility&2?Li(e,n,a,r):(x._visibility|=2,Pr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&zd(A,n);break;case 24:Li(e,n,a,r),u&2048&&Hd(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(ia(u.child,!0),ia(n.child,!0))),Li(e,n,a,r);break;default:Li(e,n,a,r)}}function Pr(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=e,x=n,A=a,z=r,ne=x.flags;switch(x.tag){case 0:case 11:case 15:Pr(u,x,A,z,c),nl(8,x);break;case 23:break;case 22:var fe=x.stateNode;x.memoizedState!==null?fe._visibility&2?Pr(u,x,A,z,c):sl(u,x):(fe._visibility|=2,Pr(u,x,A,z,c)),c&&ne&2048&&zd(x.alternate,x);break;case 24:Pr(u,x,A,z,c),c&&ne&2048&&Hd(x.alternate,x);break;default:Pr(u,x,A,z,c)}n=n.sibling}}function sl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:sl(a,r),c&2048&&zd(r.alternate,r);break;case 24:sl(a,r),c&2048&&Hd(r.alternate,r);break;default:sl(a,r)}n=n.sibling}}var Zs=8192;function Ks(e,n,a){if(e.subtreeFlags&Zs)for(e=e.child;e!==null;)i_(e,n,a),e=e.sibling}function i_(e,n,a){switch(e.tag){case 26:Ks(e,n,a),e.flags&Zs&&(e.memoizedState!==null?_b(a,Hi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&ux(a,e)));break;case 5:Ks(e,n,a),e.flags&Zs&&(e=e.stateNode,(n&335544128)===n&&ux(a,e));break;case 3:case 4:var r=Hi;Hi=hl(e.stateNode.containerInfo),Ks(e,n,a),Hi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Zs,Zs=16777216,Ks(e,n,a),Zs=r):Ks(e,n,a));break;case 30:if((e.flags&Zs)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var c=e.stateNode;c.paired=null,mi===null&&(mi=new Map),mi.set(r,c)}Ks(e,n,a);break;default:Ks(e,n,a)}}function a_(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function rl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Ln=r,r_(r,e)}a_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)s_(e),e=e.sibling}function s_(e){switch(e.tag){case 0:case 11:case 15:rl(e),e.flags&2048&&os(9,e,e.return);break;case 3:rl(e);break;case 12:rl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,zc(e)):rl(e);break;default:rl(e)}}function zc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Ln=r,r_(r,e)}a_(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:os(8,n,n.return),zc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,zc(n));break;default:zc(n)}e=e.sibling}}function r_(e,n){for(;Ln!==null;){var a=Ln;switch(a.tag){case 0:case 11:case 15:os(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ko(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Ln=r;else e:for(a=e;Ln!==null;){r=Ln;var c=r.sibling,u=r.return;if(Zg(r),r===a){Ln=null;break e}if(c!==null){c.return=u,Ln=c;break e}Ln=u}}}var dM={getCacheForType:function(e){var n=Pn(vn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Pn(vn).controller.signal}},hM=typeof WeakMap=="function"?WeakMap:Map,Pt=0,Jt=null,Et=null,At=0,Wt=0,gi=null,cs=!1,Br=!1,Gd=!1,La=0,gn=0,us=0,Qs=0,Hc=0,_i=0,Ir=0,ol=null,ii=null,Vd=!1,Gc=0,o_=0,Vc=1/0,kc=null,fs=null,fn=0,Vi=null,Js=null,oa=0,kd=0,Wd=null,l_=null,zr=null,Hr=null,Gr=null,ll=0,Wc=null;function xi(){return(Pt&2)!==0&&At!==0?At&-At:Se.T!==null?eh():Do()}function c_(){if(_i===0)if((At&536870912)===0||bt){var e=kn;kn<<=1,(kn&3932160)===0&&(kn=262144),_i=e}else _i=536870912;return e=Bn.current,e!==null&&(e.flags|=32),_i}function Vr(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=k_(Ma(e.memoizedProps,a))),Hr===null&&(Hr=[]),Hr.push(n.bind(null,r))}}function ai(e,n,a){(e===Jt&&(Wt===2||Wt===9)||e.cancelPendingCommit!==null)&&(kr(e,0),ds(e,At,_i,!1)),ja(e,a),((Pt&2)===0||e!==Jt)&&(e===Jt&&((Pt&2)===0&&(Qs|=a),gn===4&&ds(e,At,_i,!1)),la(e))}function u_(e,n,a){if((Pt&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Xa(e,n),c=r?gM(e,n):jd(e,n,!0),u=r;do{if(c===0){Br&&!r&&ds(e,n,0,!1);break}else{if(a=e.current.alternate,u&&!pM(a)){c=jd(e,n,!1),u=!1;continue}if(c===2){if(u=n,e.errorRecoveryDisabledLanes&u)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;e:{var A=e;c=ol;var z=A.current.memoizedState.isDehydrated;if(z&&(kr(A,x).flags|=256),x=jd(A,x,!1),x!==2&&x!==6){if(Gd&&!z){A.errorRecoveryDisabledLanes|=u,Qs|=u,c=4;break e}u=ii,ii=c,u!==null&&(ii===null?ii=u:ii.push.apply(ii,u))}c=x}if(u=!1,c!==2)continue}}if(c===1){kr(e,0),ds(e,n,0,!0);break}e:{switch(r=e,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ds(r,n,_i,!cs);break e;case 2:ii=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Gc+300-he(),10<c)){if(ds(r,n,_i,!cs),ur(r,0,!0)!==0)break e;oa=n,r.timeoutHandle=fh(f_.bind(null,r,a,ii,kc,Vd,n,_i,Qs,Ir,cs,u,"Throttled",-0,0),c);break e}f_(r,a,ii,kc,Vd,n,_i,Qs,Ir,cs,u,null,-0,0)}}break}while(!0);la(e)}function f_(e,n,a,r,c,u,x,A,z,ne,fe,xe,Q,ce){e.timeoutHandle=-1;var Ie=n.subtreeFlags,Ye=(u&335544064)===u;if(xe=null,(Ye||Ie&8192||(Ie&16785408)===16785408)&&(xe={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ji},mi=null,i_(n,u,xe),Ye&&(Ie=xe,Ye=e.containerInfo,Ye=(Ye.nodeType===9?Ye:Ye.ownerDocument).__reactViewTransition,Ye!=null&&(Ie.count++,Ie.waitingForViewTransition=!0,Ie=gl.bind(Ie),Ye.finished.then(Ie,Ie))),Ie=(u&62914560)===u?Gc-he():(u&4194048)===u?o_-he():0,Ie=xb(xe,Ie),Ie!==null)){oa=u,e.cancelPendingCommit=Ie(v_.bind(null,e,n,u,a,r,c,x,A,z,ne,fe,xe,null,Q,ce)),ds(e,u,x,!ne);return}v_(e,n,u,a,r,c,x,A,z,ne,fe,xe)}function pM(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!hi(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ds(e,n,a,r){n=wo(e,n),n&=~Hc,n&=~Qs,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var u=31-$e(c),x=1<<u;r[u]=-1,c&=~x}a!==0&&Ro(e,a,n)}function Xc(){return(Pt&6)===0?(cl(0),!1):!0}function Xd(){if(Et!==null){if(Wt===0)var e=Et.return;else e=Et,Aa=zs=null,$f(e),Cr=null,jo=0,e=Et;for(;e!==null;)Og(e.alternate,e),e=e.return;Et=null}}function kr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,IM(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),oa=0,Xd(),Jt=e,Et=a=Ea(e.current,null),At=n,Wt=0,gi=null,cs=!1,Br=Xa(e,n),Gd=!1,Ir=_i=Hc=Qs=us=gn=0,ii=ol=null,Vd=!1,La=wo(e,n),$l(),a}function d_(e,n){gt=null,Se.H=Ec,n===Rr||n===uc?(n=v0(),Wt=3):n===Hf?(n=v0(),Wt=4):Wt=n===pd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,gi=n,Et===null&&(gn=1,Tc(e,Ri(n,e.current)))}function h_(){var e=Bn.current;return e===null?!0:(At&4194048)===At?Wn===null:(At&62914560)===At||(At&536870912)!==0?e===Wn:!1}function p_(){var e=Se.H;return Se.H=Ec,e===null?Ec:e}function m_(){var e=Se.A;return Se.A=dM,e}function jc(){gn=4,cs||(At&4194048)!==At&&Bn.current!==null||(Br=!0),(us&134217727)===0&&(Qs&134217727)===0||Jt===null||ds(Jt,At,_i,!1)}function jd(e,n,a){var r=Pt;Pt|=2;var c=p_(),u=m_();(Jt!==e||At!==n)&&(kc=null,kr(e,n)),n=!1;var x=gn;e:do try{if(Wt!==0&&Et!==null){var A=Et,z=gi;switch(Wt){case 8:Xd(),x=6;break e;case 3:case 2:case 9:case 6:Bn.current===null&&(n=!0);var ne=Wt;if(Wt=0,gi=null,Wr(e,A,z,ne),a&&Br){x=0;break e}break;default:ne=Wt,Wt=0,gi=null,Wr(e,A,z,ne)}}mM(),x=gn;break}catch(fe){d_(e,fe)}while(!0);return n&&e.shellSuspendCounter++,Aa=zs=null,Pt=r,Se.H=c,Se.A=u,Et===null&&(Jt=null,At=0,$l()),x}function mM(){for(;Et!==null;)g_(Et)}function gM(e,n){var a=Pt;Pt|=2;var r=p_(),c=m_();Jt!==e||At!==n?(kc=null,Vc=he()+500,kr(e,n)):Br=Xa(e,n);e:do try{if(Wt!==0&&Et!==null){n=Et;var u=gi;t:switch(Wt){case 1:Wt=0,gi=null,Wr(e,n,u,1);break;case 2:case 9:if(_0(u)){Wt=0,gi=null,__(n);break}n=function(){Wt!==2&&Wt!==9||Jt!==e||(Wt=7),la(e)},u.then(n,n);break e;case 3:Wt=7;break e;case 4:Wt=5;break e;case 7:_0(u)?(Wt=0,gi=null,__(n)):(Wt=0,gi=null,Wr(e,n,u,7));break;case 5:var x=null;switch(Et.tag){case 26:x=Et.memoizedState;case 5:case 27:var A=Et;if(x?lx(x):A.stateNode.complete){Wt=0,gi=null;var z=A.sibling;if(z!==null)Et=z;else{var ne=A.return;ne!==null?(Et=ne,qc(ne)):Et=null}break t}}Wt=0,gi=null,Wr(e,n,u,5);break;case 6:Wt=0,gi=null,Wr(e,n,u,6);break;case 8:Xd(),gn=6;break e;default:throw Error(s(462))}}_M();break}catch(fe){d_(e,fe)}while(!0);return Aa=zs=null,Se.H=r,Se.A=c,Pt=a,Et!==null?0:(Jt=null,At=0,$l(),gn)}function _M(){for(;Et!==null&&!Ce();)g_(Et)}function g_(e){var n=Lg(e.alternate,e,La);e.memoizedProps=e.pendingProps,n===null?qc(e):Et=n}function __(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Tg(a,n,n.pendingProps,n.type,void 0,At);break;case 11:n=Tg(a,n,n.pendingProps,n.type.render,n.ref,At);break;case 5:$f(n);var r=n;r===Nn&&(bt?(sc(r),r.tag===5&&r.stateNode!=null&&($t=r.stateNode)):(sc(r),bt=!0));default:Og(a,n),n=Et=r0(n,La),n=Lg(a,n,La)}e.memoizedProps=e.pendingProps,n===null?qc(e):Et=n}function Wr(e,n,a,r){Aa=zs=null,$f(n),Cr=null,jo=0;var c=n.return;try{if(aM(e,c,n,a,At)){gn=1,Tc(e,Ri(a,e.current)),Et=null;return}}catch(u){if(c!==null)throw Et=c,u;gn=1,Tc(e,Ri(a,e.current)),Et=null;return}n.flags&32768?(bt||r===1?e=!0:Br||(At&536870912)!==0?e=!1:(cs=e=!0,(r===2||r===9||r===3||r===6)&&(r=Bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),x_(n,e)):qc(n)}function qc(e){var n=e;do{if((n.flags&32768)!==0){x_(n,cs);return}e=n.return;var a=lM(n.alternate,n,La);if(a!==null){Et=a;return}if(n=n.sibling,n!==null){Et=n;return}Et=n=e}while(n!==null);gn===0&&(gn=5)}function x_(e,n){do{var a=cM(e.alternate,e);if(a!==null){a.flags&=32767,Et=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Et=e;return}Et=e=a}while(e!==null);gn=6,Et=null}function v_(e,n,a,r,c,u,x,A,z,ne,fe,xe){e.cancelPendingCommit=null;do Yc();while(fn!==0);if((Pt&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===Jt&&(Et=Jt=null,At=0),Js=n,Vi=e,oa=a,Wd=c,l_=r,xM(e,n,a,x,A,z,xe)}}function xM(e,n,a,r,c,u,x){var A=n.lanes|n.childLanes;if(kd=A,A|=wf,hr(e,a,A,r,c,u),Hr=null,(a&335544064)===a?(Gr=jS(e),r=10262):(Gr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,EM(G,function(){return Kd(),null})):(e.callbackNode=null,e.callbackPriority=0),Uc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Se.T,Se.T=null,c=Ve.p,Ve.p=2,u=Pt,Pt|=4;try{uM(e,n,a)}finally{Pt=u,Ve.p=c,Se.T=r}}fn=1,Uc?zr=WM(x,e.containerInfo,Gr,qd,Yd,yM,Zd,Kd,vM):(qd(),Yd(),Zd())}function vM(e){if(fn!==0){var n=Vi.onRecoverableError;n(e,{componentStack:null})}}function yM(){fn===3&&(fn=0,t_(Js,Vi),fn=4)}function qd(){if(fn===1){fn=0;var e=Vi,n=Js,a=oa,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Se.T,Se.T=null;var c=Ve.p;Ve.p=2;var u=Pt;Pt|=4;try{al=Pc=!1,$g(n,e,a),a=lh;var x=Km(e.containerInfo),A=a.focusedElem,z=a.selectionRange;if(x!==A&&A&&A.ownerDocument&&Zm(A.ownerDocument.documentElement,A)){if(z!==null&&Mf(A)){var ne=z.start,fe=z.end;if(fe===void 0&&(fe=ne),"selectionStart"in A)A.selectionStart=ne,A.selectionEnd=Math.min(fe,A.value.length);else{var xe=A.ownerDocument||document,Q=xe&&xe.defaultView||window;if(Q.getSelection){var ce=Q.getSelection(),Ie=A.textContent.length,Ye=Math.min(z.start,Ie),_t=z.end===void 0?Ye:Math.min(z.end,Ie);!ce.extend&&Ye>_t&&(x=_t,_t=Ye,Ye=x);var te=Ym(A,Ye),X=Ym(A,_t);if(te&&X&&(ce.rangeCount!==1||ce.anchorNode!==te.node||ce.anchorOffset!==te.offset||ce.focusNode!==X.node||ce.focusOffset!==X.offset)){var se=xe.createRange();se.setStart(te.node,te.offset),ce.removeAllRanges(),Ye>_t?(ce.addRange(se),ce.extend(X.node,X.offset)):(se.setEnd(X.node,X.offset),ce.addRange(se))}}}}for(xe=[],ce=A;ce=ce.parentNode;)ce.nodeType===1&&xe.push({element:ce,left:ce.scrollLeft,top:ce.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<xe.length;A++){var ge=xe[A];ge.element.scrollLeft=ge.left,ge.element.scrollTop=ge.top}}Jr=!!oh,lh=oh=null}finally{Pt=u,Ve.p=c,Se.T=r}}e.current=n,fn=2}}function Yd(){if(fn===2){fn=0;var e=Vi,n=Js,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Se.T,Se.T=null;var r=Ve.p;Ve.p=2;var c=Pt;Pt|=4;try{qg(e,n.alternate,n)}finally{Pt=c,Ve.p=r,Se.T=a}}fn=3}}function Zd(){if(fn===4||fn===3){fn=0;var e=zr;zr=null,Ue();var n=Vi,a=Js,r=oa,c=l_,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?fn=5:(fn=0,Js=Vi=null,y_(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(fs=null),pr(r),a=a.stateNode,Ze&&typeof Ze.onCommitFiberRoot=="function")try{Ze.onCommitFiberRoot(Oe,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Se.T,u=Ve.p,Ve.p=2,Se.T=null;try{for(var x=n.onRecoverableError,A=0;A<c.length;A++){var z=c[A];x(z.value,{componentStack:z.stack})}}finally{Se.T=a,Ve.p=u}}if(c=Hr,x=Gr,Gr=null,c!==null&&(Hr=null,x===null&&(x=[]),e!==null))for(z=0;z<c.length;z++)a=(0,c[z])(x),a!==void 0&&e.finished.finally(a);(oa&3)!==0&&Yc(),la(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Wc?ll++:(ll=0,Wc=n):(ll=0,Wc=null),cl(0)}}function y_(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,ko(n)))}function Yc(){return zr!==null&&(zr.skipTransition(),zr=null),qd(),Yd(),Zd(),Kd()}function Kd(){if(fn!==5)return!1;var e=Vi,n=kd;kd=0;var a=pr(oa),r=Se.T,c=Ve.p;try{Ve.p=32>a?32:a,Se.T=null,a=Wd,Wd=null;var u=Vi,x=oa;if(fn=0,Js=Vi=null,oa=0,(Pt&6)!==0)throw Error(s(331));var A=Pt;if(Pt|=4,s_(u.current),n_(u,u.current,x,a),Pt=A,cl(0,!1),Ze&&typeof Ze.onPostCommitFiberRoot=="function")try{Ze.onPostCommitFiberRoot(Oe,u)}catch{}return!0}finally{Ve.p=c,Se.T=r,y_(e,n)}}function S_(e,n,a){n=Ri(a,n),n=hd(e.stateNode,n,2),e=is(e,n,2),e!==null&&(ja(e,2),la(e))}function Xt(e,n,a){if(e.tag===3)S_(e,e,a);else for(;n!==null;){if(n.tag===3){S_(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(fs===null||!fs.has(r))){e=Ri(a,e),a=_g(2),r=is(n,a,2),r!==null&&(xg(a,r,n,e),ja(r,2),la(r));break}}n=n.return}}function Qd(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new hM;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Gd=!0,c.add(a),e=SM.bind(null,e,n,a),n.then(e,e))}function SM(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Jt===e&&(At&a)===a&&((gn===4||gn===3&&(At&62914560)===At&&300>he()-Gc)&&(Pt&2)===0?kr(e,0):Hc|=a,Ir===At&&(Ir=0)),la(e)}function M_(e,n){n===0&&(n=fr()),e=Ps(e,n),e!==null&&(ja(e,n),la(e))}function MM(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),M_(e,a)}function bM(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),M_(e,a)}function EM(e,n){return Ee(e,n)}var Xr=null,jr=null,Jd=!1,Zc=!1,$d=!1,hs=0;function la(e){e!==jr&&e.next===null&&(jr===null?Xr=jr=e:jr=jr.next=e),Zc=!0,Jd||(Jd=!0,AM())}function cl(e,n){if(!$d&&Zc){$d=!0;do for(var a=!1,r=Xr;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var x=r.suspendedLanes,A=r.pingedLanes;u=(1<<31-$e(42|e)+1)-1,u&=c&~(x&~A),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,A_(r,u))}else u=At,u=ur(r,r===Jt?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Xa(r,u)||(a=!0,A_(r,u));r=r.next}while(a);$d=!1}}function TM(){b_()}function b_(){Zc=Jd=!1;var e=0;hs!==0&&BM()&&(e=hs);for(var n=he(),a=null,r=Xr;r!==null;){var c=r.next,u=E_(r,n);u===0?(r.next=null,a===null?Xr=c:a.next=c,c===null&&(jr=a)):(a=r,(e!==0||(u&3)!==0)&&(Zc=!0)),r=c}fn!==0&&fn!==5||cl(e),hs!==0&&(hs=0)}function E_(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var x=31-$e(u),A=1<<x,z=c[x];z===-1?((A&a)===0||(A&r)!==0)&&(c[x]=va(A,n)):z<=n&&(e.expiredLanes|=A),u&=~A}if(n=Jt,a=At,a=ur(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Wt===2||Wt===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&_e(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Xa(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&_e(r),pr(a)){case 2:case 8:a=je;break;case 32:a=G;break;case 268435456:a=Te;break;default:a=G}return r=T_.bind(null,e),a=Ee(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&_e(r),e.callbackPriority=2,e.callbackNode=null,2}function T_(e,n){if(fn!==0&&fn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Yc()&&e.callbackNode!==a)return null;var r=At;return r=ur(e,e===Jt?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(u_(e,r,n),E_(e,he()),e.callbackNode!=null&&e.callbackNode===a?T_.bind(null,e):null)}function A_(e,n){if(Yc())return null;u_(e,n,!0)}function AM(){zM(function(){(Pt&6)!==0?Ee(Ne,TM):b_()})}function eh(){if(hs===0){var e=Vs;e===0&&(e=nn,nn<<=1,(nn&261888)===0&&(nn=256)),hs=e}return hs}function w_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Xl(e)}function wM(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=w_((c[Fn]||null).action),x=r.submitter;x&&(n=(n=x[Fn]||null)?w_(n.formAction):x.getAttribute("formAction"),n!==null&&(u=n,x=null));var A=new Zl("action","action",null,r,c);e.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(hs!==0){var z=new FormData(c,x);ld(a,{pending:!0,data:z,method:c.method,action:u},null,z)}}else typeof u=="function"&&(A.preventDefault(),z=new FormData(c,x),ld(a,{pending:!0,data:z,method:c.method,action:u},u,z))},currentTarget:c}]})}}for(var th=0;th<Af.length;th++){var nh=Af[th],RM=nh.toLowerCase(),CM=nh[0].toUpperCase()+nh.slice(1);Ii(RM,"on"+CM)}Ii($m,"onAnimationEnd"),Ii(e0,"onAnimationIteration"),Ii(t0,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(IS,"onTransitionRun"),Ii(zS,"onTransitionStart"),Ii(HS,"onTransitionCancel"),Ii(n0,"onTransitionEnd"),cn("onMouseEnter",["mouseout","mouseover"]),cn("onMouseLeave",["mouseout","mouseover"]),cn("onPointerEnter",["pointerout","pointerover"]),cn("onPointerLeave",["pointerout","pointerover"]),Ct("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ct("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ct("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ct("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ct("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ct("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ul="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),NM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ul));function R_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;e:{var u=void 0;if(n)for(var x=r.length-1;0<=x;x--){var A=r[x],z=A.instance,ne=A.currentTarget;if(A=A.listener,z!==u&&c.isPropagationStopped())break e;u=A,c.currentTarget=ne;try{u(c)}catch(fe){Jl(fe)}c.currentTarget=null,u=z}else for(x=0;x<r.length;x++){if(A=r[x],z=A.instance,ne=A.currentTarget,A=A.listener,z!==u&&c.isPropagationStopped())break e;u=A,c.currentTarget=ne;try{u(c)}catch(fe){Jl(fe)}c.currentTarget=null,u=z}}}}function Tt(e,n){var a=n[j];a===void 0&&(a=n[j]=new Set);var r=e+"__bubble";a.has(r)||(C_(n,e,2,!1),a.add(r))}function ih(e,n,a){var r=0;n&&(r|=4),C_(a,e,r,n)}var Kc="_reactListening"+Math.random().toString(36).slice(2);function ah(e){if(!e[Kc]){e[Kc]=!0,an.forEach(function(a){a!=="selectionchange"&&(NM.has(a)||ih(a,!1,e),ih(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Kc]||(n[Kc]=!0,ih("selectionchange",!1,n))}}function C_(e,n,a,r){switch(xx(n)){case 2:var c=Mb;break;case 8:c=bb;break;default:c=Eh}a=c.bind(null,n,a,e),c=void 0,!df||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function sh(e,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var A=r.stateNode.containerInfo;if(A===c)break;if(x===4)for(x=r.return;x!==null;){var z=x.tag;if((z===3||z===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;A!==null;){if(x=Be(A),x===null)return;if(z=x.tag,z===5||z===6||z===26||z===27){r=u=x;continue e}A=A.parentNode}}r=r.return}Cm(function(){var ne=u,fe=uf(a),xe=[];e:{var Q=i0.get(e);if(Q!==void 0){var ce=Zl,Ie=e;switch(e){case"keypress":if(ql(a)===0)break e;case"keydown":case"keyup":ce=pS;break;case"focusin":Ie="focus",ce=gf;break;case"focusout":Ie="blur",ce=gf;break;case"beforeblur":case"afterblur":ce=gf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ce=Lm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ce=nS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ce=vS;break;case $m:case e0:case t0:ce=sS;break;case n0:ce=SS;break;case"scroll":case"scrollend":ce=eS;break;case"wheel":ce=bS;break;case"copy":case"cut":case"paste":ce=oS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ce=Om;break;case"submit":ce=_S;break;case"toggle":case"beforetoggle":ce=TS}var Ye=(n&4)!==0,_t=!Ye&&(e==="scroll"||e==="scrollend"),te=Ye?Q!==null?Q+"Capture":null:Q;Ye=[];for(var X=ne,se;X!==null;){var ge=X;if(se=ge.stateNode,ge=ge.tag,ge!==5&&ge!==26&&ge!==27||se===null||te===null||(ge=Lo(X,te),ge!=null&&Ye.push(fl(X,ge,se))),_t)break;X=X.return}0<Ye.length&&(Q=new ce(Q,Ie,null,a,fe),xe.push({event:Q,listeners:Ye}))}}if((n&7)===0){e:{if(ce=e==="mouseover"||e==="pointerover",Q=e==="mouseout"||e==="pointerout",ce&&a!==cf&&(Ie=a.relatedTarget||a.fromElement)&&(Be(Ie)||Ie[R]))break e;(Q||ce)&&(Ie=fe.window===fe?fe:(ce=fe.ownerDocument)?ce.defaultView||ce.parentWindow:window,Q?(ce=a.relatedTarget||a.toElement,Q=ne,ce=ce?Be(ce):null,ce!==null&&(_t=f(ce),Ye=ce.tag,ce!==_t||Ye!==5&&Ye!==27&&Ye!==6)&&(ce=null)):(Q=null,ce=ne),Q!==ce&&(Ye=Lm,ge="onMouseLeave",te="onMouseEnter",X="mouse",(e==="pointerout"||e==="pointerover")&&(Ye=Om,ge="onPointerLeave",te="onPointerEnter",X="pointer"),_t=Q==null?Ie:et(Q),se=ce==null?Ie:et(ce),Ie=new Ye(ge,X+"leave",Q,a,fe),Ie.target=_t,Ie.relatedTarget=se,ge=null,Be(fe)===ne&&(Ye=new Ye(te,X+"enter",ce,a,fe),Ye.target=se,Ye.relatedTarget=_t,ge=Ye),_t=ge,Ye=Q&&ce?O(Q,ce,DM):null,Q!==null&&N_(xe,Ie,Q,Ye,!1),ce!==null&&_t!==null&&N_(xe,_t,ce,Ye,!0)))}e:{if(Q=ne?et(ne):window,ce=Q.nodeName&&Q.nodeName.toLowerCase(),ce==="select"||ce==="input"&&Q.type==="file")var Xe=Vm;else if(Hm(Q))if(km)Xe=FS;else{Xe=US;var wt=LS}else ce=Q.nodeName,!ce||ce.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?ne&&lf(ne.elementType)&&(Xe=Vm):Xe=OS;if(Xe&&(Xe=Xe(e,ne))){Gm(xe,Xe,a,fe);break e}wt&&wt(e,Q,ne)}switch(wt=ne?et(ne):window,e){case"focusin":(Hm(wt)||wt.contentEditable==="true")&&(yr=wt,bf=ne,Ho=null);break;case"focusout":Ho=bf=yr=null;break;case"mousedown":Ef=!0;break;case"contextmenu":case"mouseup":case"dragend":Ef=!1,Qm(xe,a,fe);break;case"selectionchange":if(BS)break;case"keydown":case"keyup":Qm(xe,a,fe)}var Je;if(xf)e:{switch(e){case"compositionstart":var rt="onCompositionStart";break e;case"compositionend":rt="onCompositionEnd";break e;case"compositionupdate":rt="onCompositionUpdate";break e}rt=void 0}else vr?Im(e,a)&&(rt="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(rt="onCompositionStart");rt&&(Fm&&a.locale!=="ko"&&(vr||rt!=="onCompositionStart"?rt==="onCompositionEnd"&&vr&&(Je=Nm()):(Ya=fe,hf="value"in Ya?Ya.value:Ya.textContent,vr=!0)),wt=Qc(ne,rt),0<wt.length&&(rt=new Um(rt,e,null,a,fe),xe.push({event:rt,listeners:wt}),Je?rt.data=Je:(Je=zm(a),Je!==null&&(rt.data=Je)))),(Je=wS?RS(e,a):CS(e,a))&&(rt=Qc(ne,"onBeforeInput"),0<rt.length&&(wt=new Um("onBeforeInput","beforeinput",null,a,fe),xe.push({event:wt,listeners:rt}),wt.data=Je)),wM(xe,e,ne,a,fe)}R_(xe,n)})}function fl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Qc(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=Lo(e,a),c!=null&&r.unshift(fl(e,c,u)),c=Lo(e,n),c!=null&&r.push(fl(e,c,u))),e.tag===3)return r;e=e.return}return[]}function DM(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function N_(e,n,a,r,c){for(var u=n._reactName,x=[];a!==null&&a!==r;){var A=a,z=A.alternate,ne=A.stateNode;if(A=A.tag,z!==null&&z===r)break;A!==5&&A!==26&&A!==27||ne===null||(z=ne,c?(ne=Lo(a,u),ne!=null&&x.unshift(fl(a,ne,z))):c||(ne=Lo(a,u),ne!=null&&x.push(fl(a,ne,z)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var LM=/\r\n?/g,UM=/\u0000|\uFFFD/g;function D_(e){return(typeof e=="string"?e:""+e).replace(LM,`
`).replace(UM,"")}function L_(e,n){return n=D_(n),D_(e)===n}function jt(e,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||gr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&gr(e,""+r);else return;break;case"className":Ti(e,"class",r);break;case"tabIndex":Ti(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ti(e,a,r);break;case"style":wm(e,r,u);return;case"data":if(n!=="object"){Ti(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Xl(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&jt(e,n,"name",c.name,c,null),jt(e,n,"formEncType",c.formEncType,c,null),jt(e,n,"formMethod",c.formMethod,c,null),jt(e,n,"formTarget",c.formTarget,c,null)):(jt(e,n,"encType",c.encType,c,null),jt(e,n,"method",c.method,c,null),jt(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Xl(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Ji);return;case"onScroll":r!=null&&Tt("scroll",e);return;case"onScrollEnd":r!=null&&Tt("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Xl(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Tt("beforetoggle",e),Tt("toggle",e),fi(e,"popover",r);break;case"xlinkActuate":pt(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":pt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":pt(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":pt(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":pt(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":pt(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":pt(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":pt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":pt(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":fi(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Jy.get(a)||a,fi(e,a,r);else return}ct=!0}function rh(e,n,a,r,c,u){switch(a){case"style":wm(e,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")gr(e,r);else if(typeof r=="number"||typeof r=="bigint")gr(e,""+r);else return;break;case"onScroll":r!=null&&Tt("scroll",e);return;case"onScrollEnd":r!=null&&Tt("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Ji);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!kt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=e[Fn]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(u,r,c);break e}ct=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):fi(e,a,r)}return}ct=!0}function Hn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Tt("error",e),Tt("load",e);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var x=a[u];if(x!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:jt(e,n,u,x,a,null)}}c&&jt(e,n,"srcSet",a.srcSet,a,null),r&&jt(e,n,"src",a.src,a,null);return;case"input":Tt("invalid",e);var A=u=x=c=null,z=null,ne=null;for(r in a)if(a.hasOwnProperty(r)){var fe=a[r];if(fe!=null)switch(r){case"name":c=fe;break;case"type":x=fe;break;case"checked":z=fe;break;case"defaultChecked":ne=fe;break;case"value":u=fe;break;case"defaultValue":A=fe;break;case"children":case"dangerouslySetInnerHTML":if(fe!=null)throw Error(s(137,n));break;default:jt(e,n,r,fe,a,null)}}bm(e,u,A,z,ne,x,c,!1);return;case"select":Tt("invalid",e),r=x=u=null;for(c in a)if(a.hasOwnProperty(c)&&(A=a[c],A!=null))switch(c){case"value":u=A;break;case"defaultValue":x=A;break;case"multiple":r=A;default:jt(e,n,c,A,a,null)}n=u,a=x,e.multiple=!!r,n!=null?mr(e,!!r,n,!1):a!=null&&mr(e,!!r,a,!0);return;case"textarea":Tt("invalid",e),u=c=r=null;for(x in a)if(a.hasOwnProperty(x)&&(A=a[x],A!=null))switch(x){case"value":r=A;break;case"defaultValue":c=A;break;case"children":u=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:jt(e,n,x,A,a,null)}Tm(e,r,c,u);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(r=a[z],r!=null))switch(z){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:jt(e,n,z,r,a,null)}return;case"dialog":Tt("beforetoggle",e),Tt("toggle",e),Tt("cancel",e),Tt("close",e);break;case"iframe":case"object":Tt("load",e);break;case"video":case"audio":for(r=0;r<ul.length;r++)Tt(ul[r],e);break;case"image":Tt("error",e),Tt("load",e);break;case"details":Tt("toggle",e);break;case"embed":case"source":case"link":Tt("error",e),Tt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ne in a)if(a.hasOwnProperty(ne)&&(r=a[ne],r!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:jt(e,n,ne,r,a,null)}return;default:if(lf(n)){for(fe in a)a.hasOwnProperty(fe)&&(r=a[fe],r!==void 0&&rh(e,n,fe,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&jt(e,n,A,r,a,null))}var OM={};function FM(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,x=null,A=null,z=null,ne=null,fe=null;for(ce in a){var xe=a[ce];if(a.hasOwnProperty(ce)&&xe!=null)switch(ce){case"checked":break;case"value":break;case"defaultValue":z=xe;default:r.hasOwnProperty(ce)||jt(e,n,ce,null,r,xe)}}for(var Q in r){var ce=r[Q];if(xe=a[Q],r.hasOwnProperty(Q)&&(ce!=null||xe!=null))switch(Q){case"type":ce!==xe&&(ct=!0),u=ce;break;case"name":ce!==xe&&(ct=!0),c=ce;break;case"checked":ce!==xe&&(ct=!0),ne=ce;break;case"defaultChecked":ce!==xe&&(ct=!0),fe=ce;break;case"value":ce!==xe&&(ct=!0),x=ce;break;case"defaultValue":ce!==xe&&(ct=!0),A=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(s(137,n));break;default:ce!==xe&&jt(e,n,Q,ce,r,xe)}}rf(e,x,A,z,ne,fe,u,c);return;case"select":ce=x=A=Q=null;for(u in a)if(z=a[u],a.hasOwnProperty(u)&&z!=null)switch(u){case"value":break;case"multiple":ce=z;default:r.hasOwnProperty(u)||jt(e,n,u,null,r,z)}for(c in r)if(u=r[c],z=a[c],r.hasOwnProperty(c)&&(u!=null||z!=null))switch(c){case"value":u!==z&&(ct=!0),Q=u;break;case"defaultValue":u!==z&&(ct=!0),A=u;break;case"multiple":u!==z&&(ct=!0),x=u;default:u!==z&&jt(e,n,c,u,r,z)}n=A,a=x,r=ce,Q!=null?mr(e,!!a,Q,!1):!!r!=!!a&&(n!=null?mr(e,!!a,n,!0):mr(e,!!a,a?[]:"",!1));return;case"textarea":ce=Q=null;for(A in a)if(c=a[A],a.hasOwnProperty(A)&&c!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:jt(e,n,A,null,r,c)}for(x in r)if(c=r[x],u=a[x],r.hasOwnProperty(x)&&(c!=null||u!=null))switch(x){case"value":c!==u&&(ct=!0),Q=c;break;case"defaultValue":c!==u&&(ct=!0),ce=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&jt(e,n,x,c,r,u)}Em(e,Q,ce);return;case"option":for(var Ie in a)if(Q=a[Ie],a.hasOwnProperty(Ie)&&Q!=null&&!r.hasOwnProperty(Ie))switch(Ie){case"selected":e.selected=!1;break;default:jt(e,n,Ie,null,r,Q)}for(z in r)if(Q=r[z],ce=a[z],r.hasOwnProperty(z)&&Q!==ce&&(Q!=null||ce!=null))switch(z){case"selected":Q!==ce&&(ct=!0),e.selected=Q&&typeof Q!="function"&&typeof Q!="symbol";break;default:jt(e,n,z,Q,r,ce)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ye in a)Q=a[Ye],a.hasOwnProperty(Ye)&&Q!=null&&!r.hasOwnProperty(Ye)&&jt(e,n,Ye,null,r,Q);for(ne in r)if(Q=r[ne],ce=a[ne],r.hasOwnProperty(ne)&&Q!==ce&&(Q!=null||ce!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(s(137,n));break;default:jt(e,n,ne,Q,r,ce)}return;default:if(lf(n)){for(var _t in a)Q=a[_t],a.hasOwnProperty(_t)&&Q!==void 0&&!r.hasOwnProperty(_t)&&rh(e,n,_t,void 0,r,Q);for(fe in r)Q=r[fe],ce=a[fe],!r.hasOwnProperty(fe)||Q===ce||Q===void 0&&ce===void 0||rh(e,n,fe,Q,r,ce);return}}for(var te in a)Q=a[te],a.hasOwnProperty(te)&&Q!=null&&!r.hasOwnProperty(te)&&jt(e,n,te,null,r,Q);for(xe in r)Q=r[xe],ce=a[xe],!r.hasOwnProperty(xe)||Q===ce||Q==null&&ce==null||jt(e,n,xe,Q,r,ce)}function U_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function PM(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,x=c.initiatorType,A=c.duration;if(u&&A&&U_(x)){for(x=0,A=c.responseEnd,r+=1;r<a.length;r++){var z=a[r],ne=z.startTime;if(ne>A)break;var fe=z.transferSize,xe=z.initiatorType;fe&&U_(xe)&&(z=z.responseEnd,x+=fe*(z<A?1:(A-ne)/(z-ne)))}if(--r,n+=8*(u+x)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var oh=null,lh=null;function dl(e){return e.nodeType===9?e:e.ownerDocument}function O_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function F_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function P_(e,n,a,r){return a=dl(a).createElement(e),a[En]=r,a[Fn]=n,Hn(a,e,n),ze(a),a}function ch(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var uh=null;function BM(){var e=window.event;return e&&e.type==="popstate"?e===uh?!1:(uh=e,!0):(uh=null,!1)}var fh=typeof setTimeout=="function"?setTimeout:void 0,IM=typeof clearTimeout=="function"?clearTimeout:void 0,B_=typeof Promise=="function"?Promise:void 0,I_=typeof requestAnimationFrame=="function"?requestAnimationFrame:fh,zM=typeof queueMicrotask=="function"?queueMicrotask:typeof B_<"u"?function(e){return B_.resolve(null).then(e).catch(HM)}:fh;function HM(e){setTimeout(function(){throw e})}function ps(e){return e==="head"}function z_(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),$r(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")vh(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,vh(a);for(var u=a.firstChild;u;){var x=u.nextSibling,A=u.nodeName;u[Re]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=x}}else a==="body"&&vh(e.ownerDocument.body);a=c}while(a);$r(n)}function H_(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function G_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function V_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function GM(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function dh(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return GM(n,a,e)}function VM(e){return e.documentElement.clientHeight}function kM(e){this.addEventListener("load",e),this.addEventListener("error",e)}function WM(e,n,a,r,c,u,x,A,z){var ne=n.nodeType===9?n:n.ownerDocument;try{var fe=ne.startViewTransition({update:function(){var Q=ne.defaultView,ce=Q.navigation&&Q.navigation.transition,Ie=ne.fonts.status;r();var Ye=[];if(Ie==="loaded"&&(VM(ne),ne.fonts.status==="loading"&&Ye.push(ne.fonts.ready)),Ie=Ye.length,e!==null)for(var _t=e.suspenseyImages,te=0,X=0;X<_t.length;X++){var se=_t[X];if(!se.complete){var ge=se.getBoundingClientRect();if(0<ge.bottom&&0<ge.right&&ge.top<Q.innerHeight&&ge.left<Q.innerWidth){if(te+=cx(se),te>eu){Ye.length=Ie;break}se=new Promise(kM.bind(se)),Ye.push(se)}}}if(0<Ye.length)return Q=Promise.race([Promise.all(Ye),new Promise(function(Xe){return setTimeout(Xe,500)})]).then(c,c),(ce?Promise.allSettled([ce.finished,Q]):Q).then(u,u);if(c(),ce)return ce.finished.then(u,u);u()},types:a});ne.__reactViewTransition=fe;var xe=[];return fe.ready.then(function(){for(var Q=ne.documentElement.getAnimations({subtree:!0}),ce=0;ce<Q.length;ce++){var Ie=Q[ce],Ye=Ie.effect,_t=Ye.pseudoElement;if(_t!=null&&_t.startsWith("::view-transition")){xe.push(Ie),Ie=Ye.getKeyframes();for(var te=_t=void 0,X=!0,se=0;se<Ie.length;se++){var ge=Ie[se],Xe=ge.width;if(_t===void 0)_t=Xe;else if(_t!==Xe){X=!1;break}if(Xe=ge.height,te===void 0)te=Xe;else if(te!==Xe){X=!1;break}delete ge.width,delete ge.height,ge.transform==="none"&&delete ge.transform}X&&_t!==void 0&&te!==void 0&&(Ye.setKeyframes(Ie),X=getComputedStyle(Ye.target,Ye.pseudoElement),X.width!==_t||X.height!==te)&&(X=Ie[0],X.width=_t,X.height=te,X=Ie[Ie.length-1],X.width=_t,X.height=te,Ye.setKeyframes(Ie))}}x()},function(Q){ne.__reactViewTransition===fe&&(ne.__reactViewTransition=null);try{if(typeof Q=="object"&&Q!==null)switch(Q.name){case"InvalidStateError":(Q.message==="View transition was skipped because document visibility state is hidden."||Q.message==="Skipping view transition because document visibility state has become hidden."||Q.message==="Skipping view transition because viewport size changed."||Q.message==="Transition was aborted because of invalid state")&&(Q=null)}Q!==null&&z(Q)}finally{r(),c(),x()}}),fe.finished.finally(function(){for(var Q=0;Q<xe.length;Q++)xe[Q].cancel();ne.__reactViewTransition===fe&&(ne.__reactViewTransition=null),A()}),fe}catch{return r(),c(),x(),null}}function $s(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}$s.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},$s.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===e&&u.pseudoElement===n&&r.push(a[c])}return r},$s.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function k_(e){return{name:e,group:new $s("group",e),imagePair:new $s("image-pair",e),old:new $s("old",e),new:new $s("new",e)}}function vi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}vi.prototype.addEventListener=function(e,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(X_(u,e,n,a)===-1){var x=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(z){x.removeEventListener(e,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(c=x.removeEventListener.bind(x,e,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=qr(a),u.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:c}),g(this._fragmentFiber.child,!1,XM,e,A,r)}this._eventListeners=u}};function XM(e,n,a,r){return S(e).addEventListener(n,a,r),!1}vi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=X_(r,e,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=qr(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,jM,e,a,c),r.splice(n,1),u!==null&&u()}};function jM(e,n,a,r){return S(e).removeEventListener(n,a,r),!1}function qr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function W_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function X_(e,n,a,r){if(e.length===0)return-1;r=W_(r);for(var c=0;c<e.length;c++){var u=e[c];if(u.type===n&&u.listener===a&&W_(u.optionsOrUseCapture)===r)return c}return-1}vi.prototype.dispatchEvent=function(e){var n=v(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,qr(u.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,qr(u.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},vi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,j_,e,void 0,void 0)};function j_(e,n){return e.tag===6?!1:(e=S(e),ab(e,n))}vi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,hh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!j_(n[a],e);a--);};function hh(e,n){return n.push(e),!1}vi.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=S(e),e=dl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,qM,e,void 0,void 0))};function qM(e,n){return e.tag===6?!1:(e=S(e),e===n||e.contains(n)?(n.blur(),!0):!1)}vi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,YM,e,void 0,void 0)};function YM(e,n){return e.tag===6||(e=S(e),n.observe(e)),!1}vi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,ZM,e,void 0,void 0);for(var a=n=0;a<ki.length;a++){var r=ki[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):ki[n++]=r}ki.length=n}};function ZM(e,n){return e.tag===6||(e=S(e),n.unobserve(e)),!1}var ki=[],ph=!1;function KM(e,n,a){ki.push({fragmentInstance:e,observer:n,instance:a}),ph||(ph=!0,sb(function(){ph=!1;var r=ki;ki=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}vi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,QM,e,void 0,void 0),e};function QM(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=S(e),n.push.apply(n,e.getClientRects());return!1}vi.prototype.getRootNode=function(e){var n=v(this._fragmentFiber);return n===null?this:S(n).getRootNode(e)},vi.prototype.compareDocumentPosition=function(e){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,hh,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,b(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=S(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var u=b(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(e),A=c.compareDocumentPosition(e),z=x&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&u&&x&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||u&&c===e||z||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!u&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||JM(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function JM(e,n,a,r,c){var u=Be(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break e}u=u.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;e:{for(u=n,n=v(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=O(a,u,B),n===null?n=!1:(g(n,!0,I,u,a),u=M,M=null,n=u!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=O(r,u,B),n===null?n=!1:(g(n,!0,F,u,r),u=M,U=M=null,n=u!==null)),n):!1}function q_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}vi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,hh,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=S(r),q_(e,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=S(c),q_(c,a)):S(c).scrollIntoView(e),r+=a?-1:1}};function $M(e,n){return e=S(e),Y_(e,n),!1}function Y_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Z_(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.addEventListener(c.type,c.attachedListener,qr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var x=0,A=0;A<ki.length;A++){var z=ki[A];(z.fragmentInstance!==n||z.observer!==u||z.instance!==e)&&(ki[x++]=z)}ki.length=x,u.observe(e)}),Y_(e,n))}function eb(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.removeEventListener(c.type,c.attachedListener,qr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?KM(n,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function mh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":mh(a),De(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function tb(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Re])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=Ui(e.nextSibling),e===null)break}return null}function nb(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ui(e.nextSibling),e===null))return null;return e}function K_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ui(e.nextSibling),e===null))return null;return e}function gh(e){return e.data==="$?"||e.data==="$~"}function _h(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ib(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Ui(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var xh=null;function Q_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ui(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function J_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function ab(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function sb(e){I_(function(){I_(function(n){return e(n)})})}function $_(e,n,a){switch(n=dl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function ex(e,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&jt(e,n,r,null,OM,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ji&&(e.onclick=null),De(e)}function vh(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);De(e)}var Oi=new Map,tx=new Set;function hl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ua=Ve.d;Ve.d={f:rb,r:ob,D:lb,C:cb,L:ub,m:fb,X:hb,S:db,M:pb};function rb(){var e=Ua.f(),n=Xc();return e||n}function ob(e){var n=Qe(e);n!==null&&n.tag===5&&n.type==="form"?ig(n):Ua.r(e)}var Yr=typeof document>"u"?null:document;function nx(e,n,a){var r=Yr;if(r&&typeof n=="string"&&n){var c=Ai(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),tx.has(c)||(tx.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Hn(n,"link",e),ze(n),r.head.appendChild(n)))}}function lb(e){Ua.D(e),nx("dns-prefetch",e,null)}function cb(e,n){Ua.C(e,n),nx("preconnect",e,n)}function ub(e,n,a){Ua.L(e,n,a);var r=Yr;if(r&&e&&n){var c='link[rel="preload"][as="'+Ai(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ai(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ai(a.imageSizes)+'"]')):c+='[href="'+Ai(e)+'"]';var u=c;switch(n){case"style":u=Zr(e);break;case"script":u=Kr(e)}if(!(Oi.has(u)||(e=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Oi.set(u,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(pl(u))||n==="script"&&r.querySelector(ml(u))))){var x=r.createElement("link");Hn(x,"link",e),n==="style"&&(x[We]=!0,x.onload=x.onerror=function(){xt(x)}),ze(x),r.head.appendChild(x)}}}function fb(e,n){Ua.m(e,n);var a=Yr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ai(r)+'"][href="'+Ai(e)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Kr(e)}if(!Oi.has(u)&&(e=y({rel:"modulepreload",href:e},n),Oi.set(u,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ml(u)))return}r=a.createElement("link"),Hn(r,"link",e),ze(r),a.head.appendChild(r)}}}function db(e,n,a){Ua.S(e,n,a);var r=Yr;if(r&&e){var c=ht(r).hoistableStyles,u=Zr(e);n=n||"default";var x=c.get(u);if(!x){var A={loading:0,preload:null};if(x=r.querySelector(pl(u)))A.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Oi.get(u))&&yh(e,a);var z=x=r.createElement("link");ze(z),Hn(z,"link",e),z._p=new Promise(function(ne,fe){z.onload=ne,z.onerror=fe}),z.addEventListener("load",function(){A.loading|=1}),z.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Jc(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:A},c.set(u,x)}}}function hb(e,n){Ua.X(e,n);var a=Yr;if(a&&e){var r=ht(a).hoistableScripts,c=Kr(e),u=r.get(c);u||(u=a.querySelector(ml(c)),u||(e=y({src:e,async:!0},n),(n=Oi.get(c))&&Sh(e,n),u=a.createElement("script"),ze(u),Hn(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function pb(e,n){Ua.M(e,n);var a=Yr;if(a&&e){var r=ht(a).hoistableScripts,c=Kr(e),u=r.get(c);u||(u=a.querySelector(ml(c)),u||(e=y({src:e,async:!0,type:"module"},n),(n=Oi.get(c))&&Sh(e,n),u=a.createElement("script"),ze(u),Hn(u,"link",e),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function ix(e,n,a,r){var c=(c=pn.current)?hl(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Zr(a.href),n=ht(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Zr(a.href);var u=ht(c).hoistableStyles,x=u.get(e);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,x),(u=c.querySelector(pl(e)))?u._p||(x.instance=u,x.state.loading=5):(u=Oi.get(e),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Oi.set(e,u)),mb(c,e,u,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Kr(a),n=ht(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Zr(e){return'href="'+Ai(e)+'"'}function pl(e){return'link[rel="stylesheet"]['+e+"]"}function ax(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function mb(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[We]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[We]=!0,n.onload=n.onerror=xt.bind(null,n),Hn(n,"link",a),ze(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Kr(e){return'[src="'+Ai(e)+'"]'}function ml(e){return"script[async]"+e}function sx(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+Ai(a.href)+'"]');if(r)return n.instance=r,ze(r),r;var c=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),ze(r),Hn(r,"style",c),Jc(r,a.precedence,e),n.instance=r;case"stylesheet":c=Zr(a.href);var u=e.querySelector(pl(c));if(u)return n.state.loading|=4,n.instance=u,ze(u),u;r=ax(a),(c=Oi.get(c))&&yh(r,c),u=(e.ownerDocument||e).createElement("link"),ze(u);var x=u;return x._p=new Promise(function(A,z){x.onload=A,x.onerror=z}),Hn(u,"link",r),n.state.loading|=4,Jc(u,a.precedence,e),n.instance=u;case"script":return u=Kr(a.src),(c=e.querySelector(ml(u)))?(n.instance=c,ze(c),c):(r=a,(c=Oi.get(u))&&(r=y({},a),Sh(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),ze(c),Hn(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Jc(r,a.precedence,e));return n.instance}function Jc(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,x=0;x<r.length;x++){var A=r[x];if(A.dataset.precedence===n)u=A;else if(u!==c)break}u?u.parentNode.insertBefore(e,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function yh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Sh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var $c=null;function rx(e,n,a){if($c===null){var r=new Map,c=$c=new Map;c.set(a,r)}else c=$c,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var u=a[c];if(!(u[Re]||u[En]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var x=u.getAttribute(n)||"";x=e+x;var A=r.get(x);A?A.push(u):r.set(x,[u])}}return r}function Mh(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function gb(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function ox(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function lx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function cx(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ux(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=cx(n),e.suspenseyImages.push(n)),e=vb.bind(e),n.decode().then(e,e))}function _b(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Zr(r.href),u=n.querySelector(pl(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=gl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=u,ze(u);return}u=n.ownerDocument||n,r=ax(r),(c=Oi.get(c))&&yh(r,c),u=u.createElement("link"),ze(u);var x=u;x._p=new Promise(function(A,z){x.onload=A,x.onerror=z}),Hn(u,"link",r),a.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=gl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var eu=0;function xb(e,n){return e.stylesheets&&e.count===0&&nu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&nu(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+n);0<e.imgBytes&&eu===0&&(eu=62500*PM());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&nu(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>eu?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function fx(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)nu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function gl(){this.count--,fx(this)}function vb(){this.imgCount--,fx(this)}var tu=null;function nu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,tu=new Map,n.forEach(yb,e),tu=null,gl.call(e))}function yb(e,n){if(!(n.state.loading&4)){var a=tu.get(e);if(a)var r=a.get(null);else{a=new Map,tu.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var x=c[u];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}c=n.instance,x=c.getAttribute("data-precedence"),u=a.get(x)||r,u===r&&a.set(null,c),a.set(x,c),this.count++,r=gl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Qr={$$typeof:Z,Provider:null,Consumer:null,_currentValue:Dt,_currentValue2:Dt,_threadCount:0};function Sb(e,n,a,r,c,u,x,A,z){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=dr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=dr(0),this.hiddenUpdates=dr(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function dx(e,n,a,r,c,u,x,A,z,ne,fe,xe){return e=new Sb(e,n,a,x,z,ne,fe,xe,A),n=1,u===!0&&(n|=24),u=ei(3,null,null,n),e.current=u,u.stateNode=e,n=Bf(),n.refCount++,e.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},Gf(u),e}function hx(e){return e?(e=br,e):br}function px(e,n,a,r,c,u){c=hx(c),r.context===null?r.context=c:r.pendingContext=c,r=ns(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=is(e,r,n),a!==null&&(ai(a,e,n),qo(a,e,n))}function mx(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function bh(e,n){mx(e,n),(e=e.alternate)&&mx(e,n)}function gx(e){if(e.tag===13||e.tag===31){var n=Ps(e,67108864);n!==null&&ai(n,e,67108864),bh(e,67108864)}}function _x(e){if(e.tag===13||e.tag===31){var n=xi();n=No(n);var a=Ps(e,n);a!==null&&ai(a,e,n),bh(e,n)}}var Jr=!0;function Mb(e,n,a,r){var c=Se.T;Se.T=null;var u=Ve.p;try{Ve.p=2,Eh(e,n,a,r)}finally{Ve.p=u,Se.T=c}}function bb(e,n,a,r){var c=Se.T;Se.T=null;var u=Ve.p;try{Ve.p=8,Eh(e,n,a,r)}finally{Ve.p=u,Se.T=c}}function Eh(e,n,a,r){if(Jr){var c=Th(r);if(c===null)sh(e,n,r,iu,a),vx(e,r);else if(Tb(c,e,n,a,r))r.stopPropagation();else if(vx(e,r),n&4&&-1<Eb.indexOf(e)){for(;c!==null;){var u=Qe(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var x=Pi(u.pendingLanes);if(x!==0){var A=u;for(A.pendingLanes|=2,A.entangledLanes|=2;x;){var z=1<<31-$e(x);A.entanglements[1]|=z,x&=~z}la(u),(Pt&6)===0&&(Vc=he()+500,cl(0))}}break;case 31:case 13:A=Ps(u,2),A!==null&&ai(A,u,2),Xc(),bh(u,2)}if(u=Th(r),u===null&&sh(e,n,r,iu,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else sh(e,n,r,null,a)}}function Th(e){return e=uf(e),Ah(e)}var iu=null;function Ah(e){if(iu=null,e=Be(e),e!==null){var n=f(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=m(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return iu=e,null}function xx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(me()){case Ne:return 2;case je:return 8;case G:case pe:return 32;case Te:return 268435456;default:return 32}default:return 32}}var wh=!1,ms=null,gs=null,_s=null,_l=new Map,xl=new Map,xs=[],Eb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function vx(e,n){switch(e){case"focusin":case"focusout":ms=null;break;case"dragenter":case"dragleave":gs=null;break;case"mouseover":case"mouseout":_s=null;break;case"pointerover":case"pointerout":_l.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":xl.delete(n.pointerId)}}function vl(e,n,a,r,c,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Qe(n),n!==null&&gx(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function Tb(e,n,a,r,c){switch(n){case"focusin":return ms=vl(ms,e,n,a,r,c),!0;case"dragenter":return gs=vl(gs,e,n,a,r,c),!0;case"mouseover":return _s=vl(_s,e,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return _l.set(u,vl(_l.get(u)||null,e,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,xl.set(u,vl(xl.get(u)||null,e,n,a,r,c)),!0}return!1}function yx(e){var n=Be(e.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,kl(e.priority,function(){_x(a)});return}}else if(n===31){if(n=m(a),n!==null){e.blockedOn=n,kl(e.priority,function(){_x(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function au(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Th(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);cf=r,a.target.dispatchEvent(r),cf=null}else return n=Qe(a),n!==null&&gx(n),e.blockedOn=a,!1;n.shift()}return!0}function Sx(e,n,a){au(e)&&a.delete(n)}function Ab(){wh=!1,ms!==null&&au(ms)&&(ms=null),gs!==null&&au(gs)&&(gs=null),_s!==null&&au(_s)&&(_s=null),_l.forEach(Sx),xl.forEach(Sx)}function su(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Ab)))}var ru=null;function Mx(e){ru!==e&&(ru=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ru===e&&(ru=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(Ah(r||a)===null)continue;break}var u=Qe(a);u!==null&&(e.splice(n,3),n-=3,ld(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function $r(e){function n(z){return su(z,e)}ms!==null&&su(ms,e),gs!==null&&su(gs,e),_s!==null&&su(_s,e),_l.forEach(n),xl.forEach(n);for(var a=0;a<xs.length;a++){var r=xs[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xs.length&&(a=xs[0],a.blockedOn===null);)yx(a),a.blockedOn===null&&xs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],x=c[Fn]||null;if(typeof u=="function")x||Mx(a);else if(x){var A=null;if(u&&u.hasAttribute("formAction")){if(c=u,x=u[Fn]||null)A=x.formAction;else if(Ah(c)!==null)continue}else A=x.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),Mx(a)}}}function bx(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Rh(e){this._internalRoot=e}ou.prototype.render=Rh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=xi();px(a,r,e,n,null,null)},ou.prototype.unmount=Rh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;px(e.current,2,null,e,null,null),Xc(),n[R]=null}};function ou(e){this._internalRoot=e}ou.prototype.unstable_scheduleHydration=function(e){if(e){var n=Do();e={blockedOn:null,target:e,priority:n};for(var a=0;a<xs.length&&n!==0&&n<xs[a].priority;a++);xs.splice(a,0,e),a===0&&yx(e)}};var Ex=t.version;if(Ex!=="19.3.1")throw Error(s(527,Ex,"19.3.1"));Ve.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=p(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var wb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Se,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lu.isDisabled&&lu.supportsFiber)try{Oe=lu.inject(wb),Ze=lu}catch{}}return Sl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",c=hg,u=pg,x=mg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=dx(e,1,!1,null,null,a,r,null,c,u,x,bx),e[R]=n.current,ah(e),new Rh(n)},Sl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,c="",u=hg,x=pg,A=mg,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=dx(e,1,!0,n,a??null,r,c,z,u,x,A,bx),n.context=hx(null),a=n.current,r=xi(),r=No(r),c=ns(r),c.callback=null,is(a,c,r),a=r,n.current.lanes=a,ja(n,a),la(n),e[R]=n.current,ah(e),new ou(n)},Sl.version="19.3.1",Sl}var Ox;function Bb(){if(Ox)return Dh.exports;Ox=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Dh.exports=Pb(),Dh.exports}var Ib=Bb();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Hb=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,s)=>s?s.toUpperCase():i.toLowerCase()),Fx=o=>{const t=Hb(o);return t.charAt(0).toUpperCase()+t.slice(1)},Qv=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim(),Gb=o=>{for(const t in o)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Vb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=tt.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:f,iconNode:d,...m},h)=>tt.createElement("svg",{ref:h,...Vb,width:t,height:t,stroke:o,strokeWidth:s?Number(i)*24/Number(t):i,className:Qv("lucide",l),...!f&&!Gb(m)&&{"aria-hidden":"true"},...m},[...d.map(([p,_])=>tt.createElement(p,_)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rt=(o,t)=>{const i=tt.forwardRef(({className:s,...l},f)=>tt.createElement(kb,{ref:f,iconNode:t,className:Qv(`lucide-${zb(Fx(o))}`,`lucide-${o}`,s),...l}));return i.displayName=Fx(o),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],em=Rt("arrow-left",Wb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Px=Rt("arrow-right",Xb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Jv=Rt("arrow-up-right",jb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]],Yb=Rt("building-2",qb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],Kb=Rt("calendar-days",Zb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],eo=Rt("check",Qb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Pu=Rt("circle-check",Jb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}]],e1=Rt("circle-dot",$b);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],n1=Rt("clock",t1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=[["path",{d:"M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z",key:"1xbrqy"}]],a1=Rt("cross",i1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s1=[["path",{d:"M12 16h.01",key:"1drbdi"}],["path",{d:"M16 16h.01",key:"1f9h7w"}],["path",{d:"M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",key:"1iv0i2"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],r1=Rt("factory",s1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=[["path",{d:"M6 3h12l4 6-10 13L2 9Z",key:"1pcd5k"}],["path",{d:"M11 3 8 9l4 13 4-13-3-6",key:"1fcu3u"}],["path",{d:"M2 9h20",key:"16fsjt"}]],l1=Rt("gem",o1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],u1=Rt("globe",c1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],d1=Rt("graduation-cap",f1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]],p1=Rt("grid-2x2",h1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]],$v=Rt("image-plus",m1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],_1=Rt("layers",g1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],v1=Rt("mail",x1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],S1=Rt("map-pin",y1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M1=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],b1=Rt("menu",M1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",key:"e79jfc"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}]],T1=Rt("palette",E1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],w1=Rt("pause",A1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],C1=Rt("phone",R1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],D1=Rt("play",N1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],ey=Rt("rotate-ccw",L1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U1=[["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M8.12 8.12 12 12",key:"1alkpv"}],["path",{d:"M20 4 8.12 15.88",key:"xgtan2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M14.8 14.8 20 20",key:"ptml3r"}]],O1=Rt("scissors",U1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F1=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],P1=Rt("search",F1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B1=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],ty=Rt("send",B1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I1=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],z1=Rt("settings",I1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H1=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]],G1=Rt("shirt",H1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V1=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],k1=Rt("sliders-horizontal",V1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W1=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],X1=Rt("sparkles",W1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j1=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],q1=Rt("tag",j1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Z1=Rt("users",Y1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K1=[["path",{d:"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",key:"n7qcjb"}],["path",{d:"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",key:"d0u48b"}],["path",{d:"m2.1 21.8 6.4-6.3",key:"yn04lh"}],["path",{d:"m19 5-7 7",key:"194lzd"}]],Q1=Rt("utensils-crossed",K1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ju=Rt("x",J1),$1=[{icon:l1,title:"Quality First",description:"Reliable, durable and comfortable uniforms."},{icon:z1,title:"Technical Expertise",description:"15+ years of industry experience."},{icon:n1,title:"Timely Delivery",description:"Planned production and on-time execution."},{icon:k1,title:"Customization",description:"Fabrics, designs and branding as per your need."},{icon:Z1,title:"Customer Focus",description:"Flexible, responsive and long-term partnership."}],eE=[{src:"/assets/cap-sewing.jpg",title:"Cutting & Stitching",subtitle:"In-House Lines"},{src:"/assets/cap-yarn.jpg",title:"Premium Weaves",subtitle:"Cotton & Performance"},{src:"/assets/cap-stitch.jpg",title:"Precision Finish",subtitle:"Multi-Stage QC"}],tE=[{label:"In-House Facilities",value:"Cutting | Stitching | Printing | Embroidery"},{label:"Fabric Options",value:"Cotton | Polyester | PC Blends | Performance Fabrics"},{label:"Printing Techniques",value:"Screen Print | DTF | DTG | Sublimation | Heat Transfer"},{label:"Quality Control",value:"Multi-stage QC with strict standards"},{label:"Delivery",value:"Rush orders: 4 days | Regular orders: 10–20 days"},{label:"Bulk Orders",value:"Scalable capacity for large requirements"}],Bx=[{icon:a1,label:"Hospitals & Healthcare",image:"/products/07-scrubs-healthcare.png",bg:"#0E6B8A",panel:"#1884A8"},{icon:d1,label:"Schools & Colleges",image:"/products/01-school-uniforms.png",bg:"#16325B",panel:"#234A82"},{icon:Q1,label:"Hotels & Restaurants",image:"/products/08-chef-hospitality.png",bg:"#8C3B2B",panel:"#B04F3C"},{icon:Yb,label:"Corporate Offices",image:"/products/02-corporate-shirts.png",bg:"#244B7A",panel:"#3364A0"},{icon:r1,label:"Manufacturing & Industrial Units",image:"/products/04-workwear-industrial.png",bg:"#1B3A34",panel:"#2A5950"},{icon:Kb,label:"Events & Promotional Needs",image:"/products/09-caps-promotional.png",bg:"#C86D2D",panel:"#E08342"}],nE=[{name:"Sai Saranya",phone:"9994083756"},{name:"Deepa Nallusamy",phone:"9600838377"}];function Fh(){const o=tt.useRef(null),[t,i]=tt.useState(!1);return tt.useEffect(()=>{const s=o.current;if(!s)return;const l=new IntersectionObserver(([f])=>{f.isIntersecting&&(i(!0),l.disconnect())},{threshold:.12});return l.observe(s),()=>l.disconnect()},[]),{ref:o,visible:t}}function iE(){const o=Fh(),t=Fh(),i=Fh(),[s,l]=tt.useState(!1),[f,d]=tt.useState({name:"",organization:"",sector:"Corporate Offices",contact:"",message:""}),m=p=>{p.preventDefault(),l(!0)},h=p=>{d(g=>({...g,sector:p})),l(!1);const _=document.getElementById("quote");_&&_.scrollIntoView({behavior:"smooth",block:"center"})};return T.jsxs("div",{className:"w-full bg-[#FFFFFF] text-[#0B1F3A]",children:[T.jsxs("section",{id:"about","aria-label":"Why Choose Us and Our Capabilities",className:"relative overflow-hidden mx-auto max-w-7xl px-6 py-20 sm:py-28",children:[T.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute top-10 -left-32 h-72 w-72 rounded-full bg-[#F26522]/6 blur-3xl"}),T.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute bottom-10 -right-32 h-80 w-80 rounded-full bg-[#0B1F3A]/6 blur-3xl"}),T.jsxs("div",{ref:o.ref,className:`relative flex flex-col gap-20 transition-all duration-700 ease-out ${o.visible?"translate-y-0 opacity-100":"translate-y-8 opacity-0"}`,children:[T.jsxs("div",{children:[T.jsxs("p",{className:"mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F26522]",children:[T.jsxs("span",{className:"relative flex h-2 w-2",children:[T.jsx("span",{className:"animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#F26522]"}),T.jsx("span",{className:"relative inline-flex h-2 w-2 rounded-full bg-[#F26522]"})]}),"Our Promise"]}),T.jsxs("h2",{className:"font-serif text-4xl font-normal leading-[1.02] tracking-tight text-[#0B1F3A] sm:text-5xl",children:["Why Choose ",T.jsx("span",{className:"italic text-[#F26522]",children:"Us?"})]}),T.jsx("div",{className:"shimmer-bar relative mt-3 h-1 w-24 overflow-hidden rounded-full bg-gradient-to-r from-[#F26522] to-[#0B1F3A]"}),T.jsxs("div",{className:"mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch",children:[T.jsx("div",{className:"space-y-3.5 lg:col-span-7",children:$1.map(({icon:p,title:_,description:g},v)=>T.jsxs("div",{style:{transitionDelay:`${v*75}ms`},className:`group flex items-center gap-4 rounded-2xl border border-[#0B1F3A]/8 bg-[#F4F7FB] p-3.5 pr-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-[#F26522]/40 hover:bg-white hover:shadow-[0_14px_34px_rgba(11,31,58,0.09)] sm:gap-5 ${o.visible?"translate-x-0 opacity-100":"-translate-x-6 opacity-0"}`,children:[T.jsx("div",{className:"flex h-13 w-15 shrink-0 items-center justify-center rounded-xl bg-[#F26522] text-white shadow-sm transition-all duration-300 group-hover:rotate-3 group-hover:scale-105 group-hover:bg-[#0B1F3A] sm:w-18",children:T.jsx(p,{className:"h-6 w-6",strokeWidth:2.1})}),T.jsxs("p",{className:"text-sm leading-snug text-[#27384D] sm:text-base",children:[T.jsx("strong",{className:"font-bold text-[#0B1F3A]",children:_}),T.jsx("span",{className:"mx-1.5 text-[#F26522]",children:"–"}),g]})]},_))}),T.jsxs("div",{className:`group relative min-h-[280px] overflow-hidden rounded-3xl border border-[#0B1F3A]/10 shadow-[0_16px_42px_rgba(11,31,58,0.12)] transition-all duration-700 delay-300 lg:col-span-5 ${o.visible?"translate-y-0 opacity-100":"translate-y-6 opacity-0"}`,children:[T.jsx("img",{src:"/assets/cap-tailor.jpg",alt:"Master tailor measuring bespoke corporate uniform fit",className:"h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"}),T.jsx("div",{className:"pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent"}),T.jsxs("div",{className:"animate-float-slow absolute top-5 right-5 flex h-20 w-20 items-center justify-center rounded-full bg-white/95 shadow-lg backdrop-blur-md",children:[T.jsx("svg",{viewBox:"0 0 80 80","aria-hidden":"true",className:"animate-slow-spin absolute inset-0 h-full w-full p-1",children:T.jsx("circle",{cx:"40",cy:"40",r:"35",fill:"none",stroke:"#F26522",strokeWidth:"2",strokeDasharray:"6 6"})}),T.jsxs("div",{className:"relative text-center leading-none",children:[T.jsx("span",{className:"block font-serif text-2xl font-normal text-[#0B1F3A]",children:"15+"}),T.jsx("span",{className:"block text-[9px] font-bold uppercase tracking-wider text-[#F26522]",children:"Years"})]})]}),T.jsx("div",{className:"absolute right-6 bottom-5 left-6 flex items-end justify-between gap-4 text-white",children:T.jsxs("div",{children:[T.jsx("p",{className:"text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F26522]",children:"Tailored Precision"}),T.jsx("p",{className:"mt-0.5 font-serif text-2xl leading-tight sm:text-3xl",children:"Quality uniforms. Perfect fit."})]})})]})]})]}),T.jsxs("div",{id:"capabilities",className:"border-t border-[#0B1F3A]/10 pt-16",children:[T.jsxs("div",{className:"flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end",children:[T.jsxs("div",{children:[T.jsxs("p",{className:"mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F26522]",children:[T.jsxs("span",{className:"relative flex h-2 w-2",children:[T.jsx("span",{className:"animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#F26522]"}),T.jsx("span",{className:"relative inline-flex h-2 w-2 rounded-full bg-[#F26522]"})]}),"Manufacturing Strength"]}),T.jsxs("h2",{className:"font-serif text-4xl font-normal leading-[1.02] tracking-tight text-[#0B1F3A] sm:text-5xl",children:["Our ",T.jsx("span",{className:"italic text-[#F26522]",children:"Capabilities"})]}),T.jsx("div",{className:"shimmer-bar relative mt-3 h-1 w-24 overflow-hidden rounded-full bg-gradient-to-r from-[#0B1F3A] to-[#F26522]"})]}),T.jsxs("div",{className:"flex flex-wrap items-center gap-3 text-xs font-medium text-[#4B5C70]",children:[T.jsxs("span",{className:"shimmer-bar relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-[#F26522] px-4 py-2 text-white shadow-sm",children:[T.jsx(Pu,{className:"h-3.5 w-3.5"}),"4-Day Rush Turnaround"]}),T.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full border border-[#0B1F3A]/12 bg-[#F4F7FB] px-4 py-2 text-[#0B1F3A]",children:[T.jsx(Pu,{className:"h-3.5 w-3.5 text-[#F26522]"}),"Pan-India Bulk Dispatch"]})]})]}),T.jsx("div",{className:"mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5",children:eE.map((p,_)=>T.jsxs("div",{style:{transitionDelay:`${_*100}ms`},className:`group relative overflow-hidden rounded-3xl border border-[#0B1F3A]/10 shadow-sm transition-all duration-700 hover:-translate-y-1 hover:shadow-lg ${o.visible?"translate-y-0 opacity-100":"translate-y-6 opacity-0"}`,children:[T.jsx("img",{src:p.src,alt:p.title,className:"h-44 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 sm:h-48"}),T.jsx("div",{className:"pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent"}),T.jsxs("div",{className:"absolute right-4 bottom-3.5 left-4 text-white",children:[T.jsx("p",{className:"text-sm font-bold leading-tight",children:p.title}),T.jsx("p",{className:"text-xs text-white/75",children:p.subtitle})]})]},p.title))}),T.jsx("div",{className:"mt-7 overflow-hidden rounded-3xl border border-[#0B1F3A]/15 bg-white shadow-[0_12px_38px_rgba(11,31,58,0.06)]",children:T.jsx("div",{className:"grid grid-cols-1 divide-y divide-[#0B1F3A]/10 lg:grid-cols-2 lg:divide-x",children:tE.map((p,_)=>T.jsxs("div",{style:{transitionDelay:`${_*65+150}ms`},className:`group grid grid-cols-1 transition-all duration-300 hover:bg-[#FFF6F1] sm:grid-cols-12 ${o.visible?"translate-y-0 opacity-100":"translate-y-4 opacity-0"}`,children:[T.jsxs("div",{className:"flex items-center gap-2 bg-[#F4F7FB]/90 px-5 py-4 text-sm font-bold text-[#0B1F3A] transition-colors group-hover:bg-[#FFF0E8] sm:col-span-5 sm:border-r sm:border-[#0B1F3A]/10 sm:py-5",children:[T.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#F26522] opacity-60 transition-transform group-hover:scale-150 group-hover:opacity-100","aria-hidden":"true"}),p.label]}),T.jsx("div",{className:"flex items-center px-5 py-3.5 text-sm leading-relaxed text-[#3A4B61] sm:col-span-7 sm:py-5",children:p.value})]},p.label))})})]})]})]}),T.jsxs("section",{id:"industries","aria-label":"Industries We Serve",className:"relative overflow-hidden border-y border-[#0B1F3A]/8 bg-[#F5F8FC] px-6 py-20 sm:py-24",children:[T.jsx("div",{"aria-hidden":"true",className:"animate-float-slow pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#F26522]/10 blur-3xl"}),T.jsx("div",{"aria-hidden":"true",className:"animate-float-reverse pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#0B1F3A]/8 blur-3xl"}),T.jsxs("div",{ref:t.ref,className:`relative mx-auto max-w-7xl transition-all duration-700 ease-out ${t.visible?"translate-y-0 opacity-100":"translate-y-8 opacity-0"}`,children:[T.jsxs("div",{className:"flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end",children:[T.jsxs("div",{children:[T.jsxs("p",{className:"mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F26522]",children:[T.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#F26522]","aria-hidden":"true"}),"Sectors & Partners"]}),T.jsxs("h2",{className:"font-serif text-4xl font-normal leading-[1.02] tracking-tight text-[#0B1F3A] sm:text-5xl",children:["Industries ",T.jsx("span",{className:"italic text-[#F26522]",children:"We Serve"})]})]}),T.jsx("div",{className:"shimmer-bar relative hidden h-0.5 flex-1 overflow-hidden bg-gradient-to-r from-[#F26522] via-[#0B1F3A]/20 to-transparent sm:ml-8 sm:mb-4 sm:block"}),T.jsx("p",{className:"max-w-xs text-sm leading-relaxed text-[#4B5C70]",children:"Click any sector below to request a custom quote tailored for your team."})]}),T.jsx("div",{className:"mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",children:Bx.map(({icon:p,label:_,image:g,bg:v,panel:b},E)=>T.jsxs("button",{type:"button",onClick:()=>h(_),style:{transitionDelay:`${E*75}ms`},className:`group flex cursor-pointer items-center gap-5 overflow-hidden rounded-3xl border border-[#0B1F3A]/10 bg-white p-0 pr-5 text-left shadow-[0_8px_28px_rgba(11,31,58,0.05)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#F26522]/40 hover:shadow-[0_22px_48px_rgba(11,31,58,0.12)] focus:outline-none ${t.visible?"translate-y-0 opacity-100":"translate-y-8 opacity-0"}`,children:[T.jsx("div",{className:"relative flex h-40 w-36 shrink-0 items-end justify-center overflow-hidden p-2 pb-0 sm:w-40",style:{background:`radial-gradient(circle at 50% 35%, ${b} 0%, ${v} 100%)`},children:T.jsx("img",{src:g,alt:_,loading:"lazy",className:"h-[92%] w-auto max-w-[96%] object-contain object-bottom transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-110",style:{filter:"drop-shadow(0 12px 20px rgba(0,0,0,0.28))"}})}),T.jsxs("div",{className:"flex flex-1 flex-col justify-between gap-4 py-4",children:[T.jsxs("div",{className:"flex items-center justify-between",children:[T.jsx("span",{className:"flex h-11 w-11 items-center justify-center rounded-full border border-[#0B1F3A]/15 bg-[#F5F8FC] text-[#0B1F3A] transition-all duration-300 group-hover:scale-110 group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",children:T.jsx(p,{className:"h-5 w-5",strokeWidth:1.9})}),T.jsx(Jv,{className:"h-4 w-4 text-[#4B5C70] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F26522]"})]}),T.jsxs("div",{children:[T.jsx("h3",{className:"font-serif text-2xl leading-[1.08] tracking-tight text-[#0B1F3A]",children:_}),T.jsx("span",{className:"mt-1 inline-block text-[11px] font-semibold uppercase tracking-wider text-[#F26522]",children:"Enquire Now →"})]})]})]},_))})]})]}),T.jsx("section",{id:"contact","aria-label":"Get in Touch",className:"relative overflow-hidden mx-auto max-w-7xl px-6 pt-20 pb-24 sm:pt-28",children:T.jsxs("div",{id:"quote",ref:i.ref,className:`grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 transition-all duration-700 ease-out ${i.visible?"translate-y-0 opacity-100":"translate-y-8 opacity-0"}`,children:[T.jsxs("div",{className:"flex flex-col justify-between gap-8 lg:col-span-6",children:[T.jsxs("div",{children:[T.jsxs("p",{className:"mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F26522]",children:[T.jsxs("span",{className:"relative flex h-2 w-2",children:[T.jsx("span",{className:"animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#F26522]"}),T.jsx("span",{className:"relative inline-flex h-2 w-2 rounded-full bg-[#F26522]"})]}),"Connect With Us"]}),T.jsxs("h2",{className:"font-serif text-4xl font-normal leading-[1.02] tracking-tight text-[#0B1F3A] sm:text-5xl",children:["Get ",T.jsx("span",{className:"italic text-[#F26522]",children:"in Touch"})]}),T.jsx("div",{className:"shimmer-bar relative mt-3 h-1 w-28 overflow-hidden rounded-full bg-gradient-to-r from-[#F26522] to-[#0B1F3A]"}),T.jsxs("div",{className:"mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2",children:[T.jsxs("div",{className:"space-y-5",children:[T.jsxs("div",{className:"group flex items-start gap-3.5",children:[T.jsx("span",{className:"mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F26522] text-white shadow-sm transition-transform duration-300 group-hover:scale-110",children:T.jsx(S1,{className:"h-5 w-5",strokeWidth:2})}),T.jsxs("p",{className:"text-sm leading-relaxed font-medium text-[#0B1F3A]",children:["2/384-2, Panakara Thottam,",T.jsx("br",{}),"Palladam Road, Veerapandi,",T.jsx("br",{}),"Tiruppur – 641 605."]})]}),T.jsxs("a",{href:"mailto:connect@wearnextfabs.com",className:"group flex items-center gap-3.5 transition-colors hover:text-[#F26522]",children:[T.jsx("span",{className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F26522] text-white shadow-sm transition-transform duration-300 group-hover:scale-110",children:T.jsx(v1,{className:"h-5 w-5",strokeWidth:2})}),T.jsx("span",{className:"text-sm font-semibold text-[#0B1F3A] transition-colors group-hover:text-[#F26522]",children:"connect@wearnextfabs.com"})]}),T.jsxs("a",{href:"https://www.wearnextfabs.com",target:"_blank",rel:"noreferrer",className:"group flex items-center gap-3.5 transition-colors hover:text-[#F26522]",children:[T.jsx("span",{className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F26522] text-white shadow-sm transition-transform duration-300 group-hover:scale-110",children:T.jsx(u1,{className:"h-5 w-5",strokeWidth:2})}),T.jsx("span",{className:"text-sm font-semibold text-[#0B1F3A] transition-colors group-hover:text-[#F26522]",children:"www.wearnextfabs.com"})]})]}),T.jsxs("div",{className:"space-y-5",children:[nE.map(p=>T.jsxs("a",{href:`tel:+91${p.phone}`,className:"group flex items-center gap-3.5",children:[T.jsx("span",{className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F26522] text-white shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110",children:T.jsx(C1,{className:"h-4 w-4",strokeWidth:2.2})}),T.jsxs("div",{children:[T.jsx("p",{className:"text-xs font-medium text-[#4B5C70]",children:p.name}),T.jsx("p",{className:"text-base font-bold tracking-wide text-[#0B1F3A] transition-colors group-hover:text-[#F26522]",children:p.phone})]})]},p.phone)),T.jsxs("div",{className:"group flex items-center gap-4 rounded-2xl border border-[#0B1F3A]/10 bg-[#F5F8FC] p-3.5 transition-all duration-300 hover:border-[#F26522]/35 hover:shadow-md",children:[T.jsx("img",{src:"/assets/wearnext-qr.png",alt:"QR code to explore WearNEXT Fabs",className:"h-20 w-20 shrink-0 rounded-lg border border-[#0B1F3A]/10 bg-white p-1 transition-transform duration-300 group-hover:scale-105"}),T.jsxs("p",{className:"text-sm leading-snug font-semibold text-[#0B1F3A]",children:["Scan to",T.jsx("br",{}),"Explore",T.jsx("br",{}),T.jsx("span",{className:"text-[#F26522]",children:"WearNEXT Fabs"})]})]})]})]})]}),T.jsxs("div",{className:"relative flex items-center justify-between gap-4 overflow-hidden rounded-3xl bg-gradient-to-r from-[#0B1F3A] via-[#153560] to-[#0B1F3A] px-6 py-5 text-white shadow-[0_14px_38px_rgba(11,31,58,0.16)]",children:[T.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute -top-10 -left-10 h-32 w-32 rounded-full bg-[#F26522]/30 blur-2xl"}),T.jsxs("div",{className:"relative z-10 max-w-xs",children:[T.jsxs("span",{className:"inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/90 backdrop-blur-sm",children:[T.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#4ADE80]"}),"Tiruppur Manufacturing Hub"]}),T.jsxs("p",{className:"mt-2 font-serif text-2xl leading-tight",children:["Free Sample Kits & ",T.jsx("span",{className:"italic text-[#F26522]",children:"Fabric Swatches"})]}),T.jsx("p",{className:"mt-1 text-xs text-white/75",children:"Typically responds within 2 business hours."})]}),T.jsx("img",{src:"/products/12-customised-stationery.png",alt:"WearNEXT Fabs welcome kit and stationery",className:"animate-float-reverse relative z-10 -my-3 hidden h-28 w-auto shrink-0 object-contain sm:block",style:{filter:"drop-shadow(0 12px 18px rgba(0,0,0,0.35))"}})]})]}),T.jsx("div",{className:"lg:col-span-6",children:T.jsxs("div",{className:"relative h-full overflow-hidden rounded-3xl border border-[#0B1F3A]/10 bg-[#F5F8FC] p-7 shadow-[0_16px_46px_rgba(11,31,58,0.07)] sm:p-9",children:[T.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#F26522]/10 blur-3xl"}),s?T.jsxs("div",{className:"relative flex min-h-[380px] flex-col items-center justify-center text-center",children:[T.jsx("div",{className:"mb-4 flex h-16 w-16 animate-bounce items-center justify-center rounded-full bg-[#F26522]/15 text-[#F26522]",children:T.jsx(Pu,{className:"h-8 w-8"})}),T.jsx("h3",{className:"font-serif text-3xl text-[#0B1F3A]",children:"Enquiry Received!"}),T.jsxs("p",{className:"mt-2 max-w-sm text-sm leading-relaxed text-[#4B5C70]",children:["Thank you, ",T.jsx("strong",{children:f.name||"valued partner"}),". Our team will get back to you shortly with samples and pricing for"," ",T.jsx("strong",{children:f.sector}),"."]}),T.jsx("button",{type:"button",onClick:()=>{l(!1),d({name:"",organization:"",sector:"Corporate Offices",contact:"",message:""})},className:"mt-6 cursor-pointer rounded-full bg-[#0B1F3A] px-7 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.03]",children:"Send Another Enquiry"})]}):T.jsxs("form",{onSubmit:m,className:"relative space-y-4",children:[T.jsxs("div",{children:[T.jsxs("h3",{className:"font-serif text-3xl text-[#0B1F3A] sm:text-4xl",children:["Request a ",T.jsx("span",{className:"italic text-[#F26522]",children:"Free Quote"})]}),T.jsx("p",{className:"mt-1 text-sm text-[#4B5C70]",children:"Share your uniform requirements for fast bulk pricing & samples."})]}),T.jsxs("div",{className:"grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2",children:[T.jsx("input",{type:"text",required:!0,placeholder:"Your Name *",value:f.name,onChange:p=>d({...f,name:p.target.value}),className:"w-full rounded-xl border border-[#0B1F3A]/12 bg-white px-4 py-3.5 text-sm text-[#0B1F3A] placeholder:text-[#4B5C70]/65 transition-all focus:border-[#F26522] focus:shadow-[0_0_0_3px_rgba(242,101,34,0.12)] focus:outline-none"}),T.jsx("input",{type:"text",placeholder:"School / Company Name",value:f.organization,onChange:p=>d({...f,organization:p.target.value}),className:"w-full rounded-xl border border-[#0B1F3A]/12 bg-white px-4 py-3.5 text-sm text-[#0B1F3A] placeholder:text-[#4B5C70]/65 transition-all focus:border-[#F26522] focus:shadow-[0_0_0_3px_rgba(242,101,34,0.12)] focus:outline-none"})]}),T.jsxs("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-2",children:[T.jsx("select",{"aria-label":"Industry Sector",value:f.sector,onChange:p=>d({...f,sector:p.target.value}),className:"w-full rounded-xl border border-[#0B1F3A]/12 bg-white px-4 py-3.5 text-sm text-[#0B1F3A] transition-all focus:border-[#F26522] focus:shadow-[0_0_0_3px_rgba(242,101,34,0.12)] focus:outline-none",children:Bx.map(p=>T.jsx("option",{value:p.label,children:p.label},p.label))}),T.jsx("input",{type:"text",required:!0,placeholder:"Phone or Email *",value:f.contact,onChange:p=>d({...f,contact:p.target.value}),className:"w-full rounded-xl border border-[#0B1F3A]/12 bg-white px-4 py-3.5 text-sm text-[#0B1F3A] placeholder:text-[#4B5C70]/65 transition-all focus:border-[#F26522] focus:shadow-[0_0_0_3px_rgba(242,101,34,0.12)] focus:outline-none"})]}),T.jsx("textarea",{rows:4,placeholder:"Product type, estimated quantity, branding or delivery timeline...",value:f.message,onChange:p=>d({...f,message:p.target.value}),className:"w-full resize-none rounded-xl border border-[#0B1F3A]/12 bg-white px-4 py-3.5 text-sm text-[#0B1F3A] placeholder:text-[#4B5C70]/65 transition-all focus:border-[#F26522] focus:shadow-[0_0_0_3px_rgba(242,101,34,0.12)] focus:outline-none"}),T.jsxs("button",{type:"submit",className:"shimmer-bar relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F26522] px-8 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-[#D95316]",children:[T.jsx(ty,{className:"h-4 w-4"}),"Send Free Quote Enquiry"]})]})]})})]})}),T.jsxs("footer",{className:"relative overflow-hidden bg-white pt-10",children:[T.jsxs("svg",{viewBox:"0 0 1440 120",preserveAspectRatio:"none","aria-hidden":"true",className:"block h-14 w-full sm:h-20",children:[T.jsx("path",{d:"M0,20 C260,115 620,105 980,55 C1190,25 1330,15 1440,28 L1440,120 L0,120 Z",fill:"#F26522"}),T.jsx("path",{d:"M0,55 C310,130 690,118 1030,68 C1220,40 1350,30 1440,42 L1440,120 L0,120 Z",fill:"#0B1F3A"})]}),T.jsx("div",{className:"bg-[#0B1F3A] px-6 py-5 text-white",children:T.jsxs("div",{className:"mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-white/75 sm:flex-row",children:[T.jsxs("p",{className:"font-serif text-lg tracking-tight text-white",children:["WearNEXT ",T.jsx("span",{className:"italic text-[#F26522]",children:"Fabs"})]}),T.jsx("p",{children:"Quality uniforms. Professional identity. Perfect fit."}),T.jsxs("p",{children:["© ",new Date().getFullYear()," WearNEXT Fabs. All rights reserved."]})]})})]})]})}const aE=["All","Navies & Blues","Teals & Greens","Yellows & Golds","Oranges & Reds","Maroons & Pinks","Purples & Violets","Browns & Earth","Grays & Charcoals","Whites & Creams"],Ix=[{code:"WN-101",name:"Deep Navy",hex:"#0B1F3A",family:"Navies & Blues"},{code:"WN-102",name:"Midnight Blue",hex:"#102A4C",family:"Navies & Blues"},{code:"WN-103",name:"Classic Navy",hex:"#173A63",family:"Navies & Blues"},{code:"WN-104",name:"Admiral Blue",hex:"#1D4478",family:"Navies & Blues"},{code:"WN-105",name:"Cobalt Blue",hex:"#004C97",family:"Navies & Blues"},{code:"WN-106",name:"Royal Blue",hex:"#1E5AA8",family:"Navies & Blues"},{code:"WN-107",name:"Sapphire",hex:"#286EC7",family:"Navies & Blues"},{code:"WN-108",name:"Cerulean",hex:"#0077C8",family:"Navies & Blues"},{code:"WN-109",name:"Steel Blue",hex:"#4A78A8",family:"Navies & Blues"},{code:"WN-110",name:"Corporate Sky",hex:"#6BA6DE",family:"Navies & Blues"},{code:"WN-111",name:"Ice Blue",hex:"#A5CBEF",family:"Navies & Blues"},{code:"WN-112",name:"Frost Blue",hex:"#D4E6F6",family:"Navies & Blues"},{code:"WN-201",name:"Deep Teal",hex:"#0B4F5C",family:"Teals & Greens"},{code:"WN-202",name:"Medical Teal",hex:"#0E6B8A",family:"Teals & Greens"},{code:"WN-203",name:"Ocean Cyan",hex:"#0086A8",family:"Teals & Greens"},{code:"WN-204",name:"Peacock Blue",hex:"#1497A6",family:"Teals & Greens"},{code:"WN-205",name:"Aqua Scrub",hex:"#3FB3BE",family:"Teals & Greens"},{code:"WN-206",name:"Seafoam",hex:"#86D0CC",family:"Teals & Greens"},{code:"WN-207",name:"Bottle Green",hex:"#133C2D",family:"Teals & Greens"},{code:"WN-208",name:"Forest Green",hex:"#1E563F",family:"Teals & Greens"},{code:"WN-209",name:"Emerald",hex:"#2D7D5C",family:"Teals & Greens"},{code:"WN-210",name:"Kelly Green",hex:"#2E9454",family:"Teals & Greens"},{code:"WN-211",name:"Olive Drab",hex:"#556B2F",family:"Teals & Greens"},{code:"WN-212",name:"Sage Mist",hex:"#94AE9B",family:"Teals & Greens"},{code:"WN-301",name:"Hi-Vis Lime",hex:"#D8EC2B",family:"Yellows & Golds"},{code:"WN-302",name:"Neon Safety",hex:"#E4F030",family:"Yellows & Golds"},{code:"WN-303",name:"Lemon Zing",hex:"#F6E642",family:"Yellows & Golds"},{code:"WN-304",name:"Canary Yellow",hex:"#FDE000",family:"Yellows & Golds"},{code:"WN-305",name:"Sunburst",hex:"#F7C927",family:"Yellows & Golds"},{code:"WN-306",name:"School Gold",hex:"#F4B400",family:"Yellows & Golds"},{code:"WN-307",name:"Honey Amber",hex:"#E39D1E",family:"Yellows & Golds"},{code:"WN-308",name:"Mustard",hex:"#C78E18",family:"Yellows & Golds"},{code:"WN-309",name:"Antique Gold",hex:"#A87C22",family:"Yellows & Golds"},{code:"WN-310",name:"Buttercream",hex:"#F6E59D",family:"Yellows & Golds"},{code:"WN-311",name:"Champagne",hex:"#EAD498",family:"Yellows & Golds"},{code:"WN-312",name:"Warm Sand",hex:"#DEC184",family:"Yellows & Golds"},{code:"WN-401",name:"Peach Glow",hex:"#F8A97C",family:"Oranges & Reds"},{code:"WN-402",name:"Apricot",hex:"#F58E4F",family:"Oranges & Reds"},{code:"WN-403",name:"WearNEXT Orange",hex:"#F26522",family:"Oranges & Reds"},{code:"WN-404",name:"Flame Orange",hex:"#E8531A",family:"Oranges & Reds"},{code:"WN-405",name:"Burnt Orange",hex:"#CC4E1C",family:"Oranges & Reds"},{code:"WN-406",name:"Terracotta",hex:"#B44B2F",family:"Oranges & Reds"},{code:"WN-407",name:"Coral Red",hex:"#EA5B4F",family:"Oranges & Reds"},{code:"WN-408",name:"Tomato Red",hex:"#D6402B",family:"Oranges & Reds"},{code:"WN-409",name:"Crimson",hex:"#C0262D",family:"Oranges & Reds"},{code:"WN-410",name:"Signal Red",hex:"#A81C22",family:"Oranges & Reds"},{code:"WN-411",name:"Brick Red",hex:"#8F2D27",family:"Oranges & Reds"},{code:"WN-412",name:"Rust Clay",hex:"#7A3528",family:"Oranges & Reds"},{code:"WN-501",name:"Oxblood",hex:"#4A181D",family:"Maroons & Pinks"},{code:"WN-502",name:"Deep Maroon",hex:"#5E1E24",family:"Maroons & Pinks"},{code:"WN-503",name:"Burgundy",hex:"#732533",family:"Maroons & Pinks"},{code:"WN-504",name:"Wine Red",hex:"#862B41",family:"Maroons & Pinks"},{code:"WN-505",name:"Berry",hex:"#9D3554",family:"Maroons & Pinks"},{code:"WN-506",name:"Raspberry",hex:"#BA3F68",family:"Maroons & Pinks"},{code:"WN-507",name:"Magenta Rose",hex:"#CC4E7A",family:"Maroons & Pinks"},{code:"WN-508",name:"Hot Coral",hex:"#E16582",family:"Maroons & Pinks"},{code:"WN-509",name:"Dusty Rose",hex:"#C98591",family:"Maroons & Pinks"},{code:"WN-510",name:"Blush Pink",hex:"#E4A8B4",family:"Maroons & Pinks"},{code:"WN-511",name:"Rose Quartz",hex:"#F0C7D0",family:"Maroons & Pinks"},{code:"WN-512",name:"Soft Petal",hex:"#F6DEE3",family:"Maroons & Pinks"},{code:"WN-601",name:"Deep Aubergine",hex:"#2F1B3E",family:"Purples & Violets"},{code:"WN-602",name:"Royal Plum",hex:"#422657",family:"Purples & Violets"},{code:"WN-603",name:"Imperial Purple",hex:"#543072",family:"Purples & Violets"},{code:"WN-604",name:"Grape",hex:"#693B8E",family:"Purples & Violets"},{code:"WN-605",name:"Amethyst",hex:"#7E4FA6",family:"Purples & Violets"},{code:"WN-606",name:"Indigo Dusk",hex:"#3B4275",family:"Purples & Violets"},{code:"WN-607",name:"Twilight Blue",hex:"#4C5691",family:"Purples & Violets"},{code:"WN-608",name:"Periwinkle",hex:"#6D79B5",family:"Purples & Violets"},{code:"WN-609",name:"Iris",hex:"#8A7CC4",family:"Purples & Violets"},{code:"WN-610",name:"Wisteria",hex:"#A999D4",family:"Purples & Violets"},{code:"WN-611",name:"Lavender",hex:"#C6B9E3",family:"Purples & Violets"},{code:"WN-612",name:"Lilac Mist",hex:"#E1DAF2",family:"Purples & Violets"},{code:"WN-701",name:"Espresso",hex:"#2C1E1A",family:"Browns & Earth"},{code:"WN-702",name:"Dark Chocolate",hex:"#422B23",family:"Browns & Earth"},{code:"WN-703",name:"Walnut",hex:"#593D31",family:"Browns & Earth"},{code:"WN-704",name:"Chestnut",hex:"#6E4C3B",family:"Browns & Earth"},{code:"WN-705",name:"Mocha",hex:"#7B6558",family:"Browns & Earth"},{code:"WN-706",name:"Copper Bark",hex:"#8E5E42",family:"Browns & Earth"},{code:"WN-707",name:"Camel Tan",hex:"#B4885A",family:"Browns & Earth"},{code:"WN-708",name:"Biscuit",hex:"#C6A073",family:"Browns & Earth"},{code:"WN-709",name:"Khaki Uniform",hex:"#B8A482",family:"Browns & Earth"},{code:"WN-710",name:"Taupe Stone",hex:"#9D8E80",family:"Browns & Earth"},{code:"WN-711",name:"Oatmeal",hex:"#D3C5B0",family:"Browns & Earth"},{code:"WN-712",name:"Warm Linen",hex:"#E6DCC9",family:"Browns & Earth"},{code:"WN-801",name:"Jet Black",hex:"#141517",family:"Grays & Charcoals"},{code:"WN-802",name:"Obsidian",hex:"#212327",family:"Grays & Charcoals"},{code:"WN-803",name:"Charcoal",hex:"#32373F",family:"Grays & Charcoals"},{code:"WN-804",name:"Graphite",hex:"#434A54",family:"Grays & Charcoals"},{code:"WN-805",name:"Slate",hex:"#54616E",family:"Grays & Charcoals"},{code:"WN-806",name:"Pewter",hex:"#697480",family:"Grays & Charcoals"},{code:"WN-807",name:"Storm Gray",hex:"#7E8792",family:"Grays & Charcoals"},{code:"WN-808",name:"Melange Gray",hex:"#949CA6",family:"Grays & Charcoals"},{code:"WN-809",name:"Ash Gray",hex:"#ABB2BC",family:"Grays & Charcoals"},{code:"WN-810",name:"Silver Mist",hex:"#C2C8D0",family:"Grays & Charcoals"},{code:"WN-811",name:"Fog Gray",hex:"#D8DCE2",family:"Grays & Charcoals"},{code:"WN-812",name:"Cloud Gray",hex:"#EAECEF",family:"Grays & Charcoals"},{code:"WN-901",name:"Optical White",hex:"#FFFFFF",family:"Whites & Creams"},{code:"WN-902",name:"Pure Snow",hex:"#FAFAFC",family:"Whites & Creams"},{code:"WN-903",name:"Chalk White",hex:"#F5F6F8",family:"Whites & Creams"},{code:"WN-904",name:"Pearl White",hex:"#F0F1F4",family:"Whites & Creams"},{code:"WN-905",name:"Ivory",hex:"#F8F6F0",family:"Whites & Creams"},{code:"WN-906",name:"Alabaster",hex:"#F3EFE6",family:"Whites & Creams"},{code:"WN-907",name:"Cream Silk",hex:"#F0E9DA",family:"Whites & Creams"},{code:"WN-908",name:"Antique White",hex:"#ECE4D2",family:"Whites & Creams"},{code:"WN-909",name:"Cool Porcelain",hex:"#EDF2F7",family:"Whites & Creams"},{code:"WN-910",name:"Mint White",hex:"#ECF5F2",family:"Whites & Creams"},{code:"WN-911",name:"Blush Cream",hex:"#F8EFF0",family:"Whites & Creams"},{code:"WN-912",name:"Pale Ecru",hex:"#E9E3D5",family:"Whites & Creams"}],zx=[{id:"polo",label:"Classic Polo",detail:"Structured flat-knit collar with contrast tipping"},{id:"mandarin",label:"Mandarin Collar",detail:"Sleek stand-up executive neckline"},{id:"crew",label:"Round Crew Neck",detail:"Timeless ribbed collar for everyday comfort"},{id:"vneck",label:"V-Neck Collar",detail:"Modern tapered neckline for hospitality & teams"},{id:"zip-polo",label:"Zip Polo",detail:"Contemporary quarter-zip athletic corporate finish"}],sE=[{id:"2-button",label:"2-Button Navy",count:2,color:"#0B1F3A"},{id:"3-button",label:"3-Button Classic",count:3,color:"#1F2937"},{id:"contrast",label:"Brand Orange Trim",count:2,color:"#F26522"},{id:"concealed",label:"Concealed Placket",count:0,color:"#FFFFFF"}],Hx=[{id:"pique-220",label:"Cotton Pique",gsm:"220 GSM",finish:"Honeycomb breathable weave"},{id:"biowash-180",label:"Bio-Wash Cotton",gsm:"180 GSM",finish:"Soft anti-pilling sheen"},{id:"dryfit-160",label:"Dry-Fit Micro Poly",gsm:"160 GSM",finish:"Moisture-wicking sports knit"},{id:"pc-240",label:"Heavy PC Blend",gsm:"240 GSM",finish:"Colorfast corporate durability"},{id:"interlock-200",label:"Mercerized Interlock",gsm:"200 GSM",finish:"Silky executive drape"}],Gx=[{id:"half-tipping",label:"Half + Cuff Band",detail:"Short sleeve with contrast tipping cuff"},{id:"half",label:"Half Sleeve",detail:"Classic clean-hemmed short sleeve"},{id:"full-rib",label:"Full + Rib Cuff",detail:"Long sleeve with knit ribbed cuffs"},{id:"full",label:"Full Sleeve",detail:"Full-length tailored sleeve"},{id:"raglan",label:"Contrast Panel",detail:"Two-tone athletic shoulder panel look"}],rE=["Woven Satin Neck Label","Tagless Heat-Transfer Label","Custom Branded Hangtag","Wash-Care & Size Tab","Individual Frosted Polybag"],oE=[{id:"embroidery",label:"Embroidery",detail:"Raised threaded finish, ultra durable"},{id:"screen-print",label:"Screen Print",detail:"Vibrant opaque ink for bulk orders"},{id:"dtf",label:"DTF Print",detail:"Crisp full-color gradients & fine detail"},{id:"heat-transfer",label:"Heat Transfer",detail:"Sharp matte vinyl for numbers & logos"}],lE=[{id:"regular",label:"Regular Fit",detail:"Balanced corporate comfort cut"},{id:"slim",label:"Slim Fit",detail:"Tailored modern tapered silhouette"},{id:"relaxed",label:"Relaxed Fit",detail:"Generous ease for long shifts"},{id:"athletic",label:"Athletic Fit",detail:"Structured shoulders, active taper"}],Vx={bodyColor:"#F5F6F8",sleevesColor:"#0B1F3A",collarColor:"#0B1F3A",cuffsColor:"#F26522",innerColor:"#F26522",collarStyle:"polo",sleeveStyle:"half-tipping",buttonStyle:"2-button",fabricId:"pique-220",labelType:"Woven Satin Neck Label",logoText:"WX",logoImageUrl:null,logoMethod:"embroidery",fitStyle:"regular"},kx=[{id:"body",label:"Body"},{id:"sleeves",label:"Sleeves"},{id:"collar",label:"Collar"},{id:"cuffs",label:"Cuffs & Trim"},{id:"inner",label:"Inner Neck"}];/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tm="188",_o={ROTATE:0,DOLLY:1,PAN:2},go={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cE=0,Wx=1,uE=2,Bu=1,fE=2,wl=3,ws=0,ci=1,oi=2,xo=0,Nl=1,Xx=2,jx=3,qx=4,dE=5,mo=100,hE=101,pE=102,mE=103,gE=104,_E=200,xE=201,vE=202,yE=203,ny=204,iy=205,SE=206,ME=207,bE=208,EE=209,TE=210,AE=211,wE=212,RE=213,CE=214,dp=0,hp=1,pp=2,Ol=3,mp=4,gp=5,_p=6,xp=7,ay=0,NE=1,DE=2,Va=0,sy=1,ry=2,oy=3,nm=4,ly=5,cy=6,uy=7,fy=300,Rs=301,or=302,Iu=303,zu=304,Fl=1e3,Ga=1001,vp=1002,_n=1003,Ph=1004,Yx=1005,li=1006,LE=1007,yo=1008,bi=1009,dy=1010,hy=1011,Pl=1012,im=1013,_a=1014,Zi=1015,xa=1016,am=1017,sm=1018,So=1020,py=35902,my=35899,gy=1021,_y=1022,ma=1023,Wa=1026,Ha=1027,xy=1028,rm=1029,lr=1030,om=1031,lm=1033,Hu=33776,Gu=33777,Vu=33778,ku=33779,yp=35840,Sp=35841,Mp=35842,bp=35843,Ep=36196,Tp=37492,Ap=37496,wp=37488,Rp=37489,qu=37490,Cp=37491,Np=37808,Dp=37809,Lp=37810,Up=37811,Op=37812,Fp=37813,Pp=37814,Bp=37815,Ip=37816,zp=37817,Hp=37818,Gp=37819,Vp=37820,kp=37821,Wp=36492,Xp=36494,jp=36495,qp=36283,Yp=36284,Yu=36285,Zp=36286,UE=3200,Kp=0,OE=1,Ts="",ri="srgb",Zu="srgb-linear",Ku="linear",qt="srgb",Bh=7680,FE=519,PE=512,BE=513,IE=514,vy=515,zE=516,HE=517,yy=518,Sy=519,GE=35044,Zx="300 es",Ki=2e3,Bl=2001;function VE(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Qu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function kE(){const o=Qu("canvas");return o.style.display="block",o}const Kx={};function Qx(...o){const t="THREE."+o.shift();console.log(t,...o)}function My(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ut(...o){o=My(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Bt(...o){o=My(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function Qi(...o){const t=o.join(" ");t in Kx||(Kx[t]=!0,ut(...o))}function WE(o,t,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const XE={[dp]:dp,[pp]:_p,[mp]:mp,[Ol]:gp,[hp]:hp,[_p]:pp,[xp]:xp,[gp]:Ol};class Ds{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,t);t.target=null}}}const Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jx=1234567;const Dl=Math.PI/180,Il=180/Math.PI;function Eo(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Xn[o&255]+Xn[o>>8&255]+Xn[o>>16&255]+Xn[o>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[i&63|128]+Xn[i>>8&255]+"-"+Xn[i>>16&255]+Xn[i>>24&255]+Xn[s&255]+Xn[s>>8&255]+Xn[s>>16&255]+Xn[s>>24&255]).toLowerCase()}function Mt(o,t,i){return Math.max(t,Math.min(i,o))}function cm(o,t){return(o%t+t)%t}function jE(o,t,i,s,l){return s+(o-t)*(l-s)/(i-t)}function qE(o,t,i){return o!==t?(i-o)/(t-o):0}function Ll(o,t,i){return(1-i)*o+i*t}function YE(o,t,i,s){return Ll(o,t,1-Math.exp(-i*s))}function ZE(o,t=1){return t-Math.abs(cm(o,t*2)-t)}function KE(o,t,i){return o<=t?0:o>=i?1:(o=(o-t)/(i-t),o*o*(3-2*o))}function QE(o,t,i){return o<=t?0:o>=i?1:(o=(o-t)/(i-t),o*o*o*(o*(o*6-15)+10))}function JE(o,t){return o+Math.floor(Math.random()*(t-o+1))}function $E(o,t){return o+Math.random()*(t-o)}function e2(o){return o*(.5-Math.random())}function t2(o){o!==void 0&&(Jx=o);let t=Jx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function n2(o){return o*Dl}function i2(o){return o*Il}function a2(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function s2(o){return Math.pow(2,Math.ceil(Math.log2(o)))}function Ju(o){return Math.pow(2,Math.floor(Math.log2(o)))}function r2(o,t,i,s,l){const f=Math.cos,d=Math.sin,m=f(i/2),h=d(i/2),p=f((t+s)/2),_=d((t+s)/2),g=f((t-s)/2),v=d((t-s)/2),b=f((s-t)/2),E=d((s-t)/2);switch(l){case"XYX":o.set(m*_,h*g,h*v,m*p);break;case"YZY":o.set(h*v,m*_,h*g,m*p);break;case"ZXZ":o.set(h*g,h*v,m*_,m*p);break;case"XZX":o.set(m*_,h*E,h*b,m*p);break;case"YXY":o.set(h*b,m*_,h*E,m*p);break;case"ZYZ":o.set(h*E,h*b,m*_,m*p);break;default:ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function um(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function by(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;const i=um(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function Ey(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;const i=um(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Mi={DEG2RAD:Dl,RAD2DEG:Il,generateUUID:Eo,clamp:Mt,euclideanModulo:cm,mapLinear:jE,inverseLerp:qE,lerp:Ll,damp:YE,pingpong:ZE,smoothstep:KE,smootherstep:QE,randInt:JE,randFloat:$E,randFloatSpread:e2,seededRandom:t2,degToRad:n2,radToDeg:i2,isPowerOfTwo:a2,ceilPowerOfTwo:s2,floorPowerOfTwo:Ju,setQuaternionFromProperEuler:r2,normalize:Ey,denormalize:by},vm=class vm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Mt(this.x,t.x,i.x),this.y=Mt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Mt(this.x,t,i),this.y=Mt(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Mt(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Mt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-t.x,d=this.y-t.y;return this.x=f*s-d*l+t.x,this.y=f*l+d*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vm.prototype.isVector2=!0;let ot=vm;class Cs{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,f,d,m){let h=s[l+0],p=s[l+1],_=s[l+2],g=s[l+3],v=f[d+0],b=f[d+1],E=f[d+2],C=f[d+3];if(g!==C||h!==v||p!==b||_!==E){let S=h*v+p*b+_*E+g*C;S<0&&(v=-v,b=-b,E=-E,C=-C,S=-S);let M=1-m;if(S<.9995){const U=Math.acos(S),I=Math.sin(U);M=Math.sin(M*U)/I,m=Math.sin(m*U)/I,h=h*M+v*m,p=p*M+b*m,_=_*M+E*m,g=g*M+C*m}else{h=h*M+v*m,p=p*M+b*m,_=_*M+E*m,g=g*M+C*m;const U=1/Math.sqrt(h*h+p*p+_*_+g*g);h*=U,p*=U,_*=U,g*=U}}t[i]=h,t[i+1]=p,t[i+2]=_,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,f,d){const m=s[l],h=s[l+1],p=s[l+2],_=s[l+3],g=f[d],v=f[d+1],b=f[d+2],E=f[d+3];return t[i]=m*E+_*g+h*b-p*v,t[i+1]=h*E+_*v+p*g-m*b,t[i+2]=p*E+_*b+m*v-h*g,t[i+3]=_*E-m*g-h*v-p*b,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,f=t._z,d=t._order,m=Math.cos,h=Math.sin,p=m(s/2),_=m(l/2),g=m(f/2),v=h(s/2),b=h(l/2),E=h(f/2);switch(d){case"XYZ":this._x=v*_*g+p*b*E,this._y=p*b*g-v*_*E,this._z=p*_*E+v*b*g,this._w=p*_*g-v*b*E;break;case"YXZ":this._x=v*_*g+p*b*E,this._y=p*b*g-v*_*E,this._z=p*_*E-v*b*g,this._w=p*_*g+v*b*E;break;case"ZXY":this._x=v*_*g-p*b*E,this._y=p*b*g+v*_*E,this._z=p*_*E+v*b*g,this._w=p*_*g-v*b*E;break;case"ZYX":this._x=v*_*g-p*b*E,this._y=p*b*g+v*_*E,this._z=p*_*E-v*b*g,this._w=p*_*g+v*b*E;break;case"YZX":this._x=v*_*g+p*b*E,this._y=p*b*g+v*_*E,this._z=p*_*E-v*b*g,this._w=p*_*g-v*b*E;break;case"XZY":this._x=v*_*g-p*b*E,this._y=p*b*g-v*_*E,this._z=p*_*E+v*b*g,this._w=p*_*g+v*b*E;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],f=i[8],d=i[1],m=i[5],h=i[9],p=i[2],_=i[6],g=i[10],v=s+m+g;if(v>0){const b=.5/Math.sqrt(v+1);this._w=.25/b,this._x=(_-h)*b,this._y=(f-p)*b,this._z=(d-l)*b}else if(s>m&&s>g){const b=2*Math.sqrt(1+s-m-g);this._w=(_-h)/b,this._x=.25*b,this._y=(l+d)/b,this._z=(f+p)/b}else if(m>g){const b=2*Math.sqrt(1+m-s-g);this._w=(f-p)/b,this._x=(l+d)/b,this._y=.25*b,this._z=(h+_)/b}else{const b=2*Math.sqrt(1+g-s-m);this._w=(d-l)/b,this._x=(f+p)/b,this._y=(h+_)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Mt(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,f=t._z,d=t._w,m=i._x,h=i._y,p=i._z,_=i._w;return this._x=s*_+d*m+l*p-f*h,this._y=l*_+d*h+f*m-s*p,this._z=f*_+d*p+s*h-l*m,this._w=d*_-s*m-l*h-f*p,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,f=t._z,d=t._w,m=this.dot(t);m<0&&(s=-s,l=-l,f=-f,d=-d,m=-m);let h=1-i;if(m<.9995){const p=Math.acos(m),_=Math.sin(p);h=Math.sin(h*p)/_,i=Math.sin(i*p)/_,this._x=this._x*h+s*i,this._y=this._y*h+l*i,this._z=this._z*h+f*i,this._w=this._w*h+d*i,this._onChangeCallback()}else this._x=this._x*h+s*i,this._y=this._y*h+l*i,this._z=this._z*h+f*i,this._w=this._w*h+d*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),f*Math.sin(i),f*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ym=class ym{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion($x.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion($x.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,f=t.elements,d=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*d,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,f=t.x,d=t.y,m=t.z,h=t.w,p=2*(d*l-m*s),_=2*(m*i-f*l),g=2*(f*s-d*i);return this.x=i+h*p+d*g-m*_,this.y=s+h*_+m*p-f*g,this.z=l+h*g+f*_-d*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Mt(this.x,t.x,i.x),this.y=Mt(this.y,t.y,i.y),this.z=Mt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Mt(this.x,t,i),this.y=Mt(this.y,t,i),this.z=Mt(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Mt(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,f=t.z,d=i.x,m=i.y,h=i.z;return this.x=l*h-f*m,this.y=f*d-s*h,this.z=s*m-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Ih.copy(this).projectOnVector(t),this.sub(Ih)}reflect(t){return this.sub(Ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Mt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ym.prototype.isVector3=!0;let ae=ym;const Ih=new ae,$x=new Cs,Sm=class Sm{constructor(t,i,s,l,f,d,m,h,p){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,f,d,m,h,p)}set(t,i,s,l,f,d,m,h,p){const _=this.elements;return _[0]=t,_[1]=l,_[2]=m,_[3]=i,_[4]=f,_[5]=h,_[6]=s,_[7]=d,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,f=this.elements,d=s[0],m=s[3],h=s[6],p=s[1],_=s[4],g=s[7],v=s[2],b=s[5],E=s[8],C=l[0],S=l[3],M=l[6],U=l[1],I=l[4],F=l[7],B=l[2],O=l[5],y=l[8];return f[0]=d*C+m*U+h*B,f[3]=d*S+m*I+h*O,f[6]=d*M+m*F+h*y,f[1]=p*C+_*U+g*B,f[4]=p*S+_*I+g*O,f[7]=p*M+_*F+g*y,f[2]=v*C+b*U+E*B,f[5]=v*S+b*I+E*O,f[8]=v*M+b*F+E*y,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],m=t[5],h=t[6],p=t[7],_=t[8];return i*d*_-i*m*p-s*f*_+s*m*h+l*f*p-l*d*h}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],m=t[5],h=t[6],p=t[7],_=t[8],g=_*d-m*p,v=m*h-_*f,b=p*f-d*h,E=i*g+s*v+l*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=g*C,t[1]=(l*p-_*s)*C,t[2]=(m*s-l*d)*C,t[3]=v*C,t[4]=(_*i-l*h)*C,t[5]=(l*f-m*i)*C,t[6]=b*C,t[7]=(s*h-p*i)*C,t[8]=(d*i-s*f)*C,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,f,d,m){const h=Math.cos(f),p=Math.sin(f);return this.set(s*h,s*p,-s*(h*d+p*m)+d+t,-l*p,l*h,-l*(-p*d+h*m)+m+i,0,0,1),this}scale(t,i){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zh.makeScale(t,i)),this}rotate(t){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zh.makeRotation(-t)),this}translate(t,i){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sm.prototype.isMatrix3=!0;let dt=Sm;const zh=new dt,ev=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tv=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o2(){const o={enabled:!0,workingColorSpace:Zu,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===qt&&(l.r=ka(l.r),l.g=ka(l.g),l.b=ka(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===qt&&(l.r=vo(l.r),l.g=vo(l.g),l.b=vo(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ts?Ku:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Zu]:{primaries:t,whitePoint:s,transfer:Ku,toXYZ:ev,fromXYZ:tv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:t,whitePoint:s,transfer:qt,toXYZ:ev,fromXYZ:tv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),o}const Nt=o2();function ka(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function vo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let to;class l2{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{to===void 0&&(to=Qu("canvas")),to.width=t.width,to.height=t.height;const l=to.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=to}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Qu("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=ka(f[d]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ka(i[s]/255)*255):i[s]=ka(i[s]);return{data:i,width:t.width,height:t.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let c2=0;class fm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=Eo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,m=l.length;d<m;d++)l[d].isDataTexture?f.push(Hh(l[d].image)):f.push(Hh(l[d]))}else f=Hh(l);s.url=f}return i||(t.images[this.uuid]=s),s}}function Hh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?l2.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}let u2=0;const Gh=new ae;class qn extends Ds{constructor(t=qn.DEFAULT_IMAGE,i=qn.DEFAULT_MAPPING,s=Ga,l=Ga,f=li,d=yo,m=ma,h=bi,p=qn.DEFAULT_ANISOTROPY,_=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u2++}),this.uuid=Eo(),this.name="",this.source=new fm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=p,this.format=m,this.internalFormat=null,this.type=h,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){ut(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ut(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fy)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fl:t.x=t.x-Math.floor(t.x);break;case Ga:t.x=t.x<0?0:1;break;case vp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fl:t.y=t.y-Math.floor(t.y);break;case Ga:t.y=t.y<0?0:1;break;case vp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=fy;qn.DEFAULT_ANISOTROPY=1;const Mm=class Mm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,f=this.w,d=t.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*f,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const i=Mt(t.w,-1,1);this.w=2*Math.acos(i);const s=Math.sqrt(1-i*i);return s<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/s,this.y=t.y/s,this.z=t.z/s),this}setAxisAngleFromRotationMatrix(t){let i,s,l,f;const h=t.elements,p=h[0],_=h[4],g=h[8],v=h[1],b=h[5],E=h[9],C=h[2],S=h[6],M=h[10];if(Math.abs(_-v)<.01&&Math.abs(g-C)<.01&&Math.abs(E-S)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+C)<.1&&Math.abs(E+S)<.1&&Math.abs(p+b+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const I=(p+1)/2,F=(b+1)/2,B=(M+1)/2,O=(_+v)/4,y=(g+C)/4,N=(E+S)/4;return I>F&&I>B?I<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(I),l=O/s,f=y/s):F>B?F<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(F),s=O/l,f=N/l):B<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(B),s=y/f,l=N/f),this.set(s,l,f,i),this}let U=Math.sqrt((S-E)*(S-E)+(g-C)*(g-C)+(v-_)*(v-_));return Math.abs(U)<.001&&(U=1),this.x=(S-E)/U,this.y=(g-C)/U,this.z=(v-_)/U,this.w=Math.acos((p+b+M-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Mt(this.x,t.x,i.x),this.y=Mt(this.y,t.y,i.y),this.z=Mt(this.z,t.z,i.z),this.w=Mt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Mt(this.x,t,i),this.y=Mt(this.y,t,i),this.z=Mt(this.z,t,i),this.w=Mt(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Mt(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mm.prototype.isVector4=!0;let sn=Mm;class f2 extends Ds{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new sn(0,0,t,i),this.scissorTest=!1,this.viewport=new sn(0,0,t,i),this.textures=[];const l=s.count;for(let f=0;f<l;f++)this.textures[f]=new qn({width:t,height:i,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let f=0,d=this.textures.length;f<d;f++){const m=this.textures[f],h=m.images?m.images[0]:m.image;h.width=t,h.height=i,h.depth=s,m.isData3DTexture!==!0&&(m.isArrayTexture=h.depth>1)}const l=this._depthTexture;this.textures.length===0&&l!==null&&l.renderTarget===this&&(l.image.width=t,l.image.height=i,l.image.depth=s),this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new fm(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ga extends f2{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class Ty extends qn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ga,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class d2 extends qn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ga,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const nf=class nf{constructor(t,i,s,l,f,d,m,h,p,_,g,v,b,E,C,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,f,d,m,h,p,_,g,v,b,E,C,S)}set(t,i,s,l,f,d,m,h,p,_,g,v,b,E,C,S){const M=this.elements;return M[0]=t,M[4]=i,M[8]=s,M[12]=l,M[1]=f,M[5]=d,M[9]=m,M[13]=h,M[2]=p,M[6]=_,M[10]=g,M[14]=v,M[3]=b,M[7]=E,M[11]=C,M[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nf().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/no.setFromMatrixColumn(t,0).length(),f=1/no.setFromMatrixColumn(t,1).length(),d=1/no.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,f=t.z,d=Math.cos(s),m=Math.sin(s),h=Math.cos(l),p=Math.sin(l),_=Math.cos(f),g=Math.sin(f);if(t.order==="XYZ"){const v=d*_,b=d*g,E=m*_,C=m*g;i[0]=h*_,i[4]=-h*g,i[8]=p,i[1]=b+E*p,i[5]=v-C*p,i[9]=-m*h,i[2]=C-v*p,i[6]=E+b*p,i[10]=d*h}else if(t.order==="YXZ"){const v=h*_,b=h*g,E=p*_,C=p*g;i[0]=v+C*m,i[4]=E*m-b,i[8]=d*p,i[1]=d*g,i[5]=d*_,i[9]=-m,i[2]=b*m-E,i[6]=C+v*m,i[10]=d*h}else if(t.order==="ZXY"){const v=h*_,b=h*g,E=p*_,C=p*g;i[0]=v-C*m,i[4]=-d*g,i[8]=E+b*m,i[1]=b+E*m,i[5]=d*_,i[9]=C-v*m,i[2]=-d*p,i[6]=m,i[10]=d*h}else if(t.order==="ZYX"){const v=d*_,b=d*g,E=m*_,C=m*g;i[0]=h*_,i[4]=E*p-b,i[8]=v*p+C,i[1]=h*g,i[5]=C*p+v,i[9]=b*p-E,i[2]=-p,i[6]=m*h,i[10]=d*h}else if(t.order==="YZX"){const v=d*h,b=d*p,E=m*h,C=m*p;i[0]=h*_,i[4]=C-v*g,i[8]=E*g+b,i[1]=g,i[5]=d*_,i[9]=-m*_,i[2]=-p*_,i[6]=b*g+E,i[10]=v-C*g}else if(t.order==="XZY"){const v=d*h,b=d*p,E=m*h,C=m*p;i[0]=h*_,i[4]=-g,i[8]=p*_,i[1]=v*g+C,i[5]=d*_,i[9]=b*g-E,i[2]=E*g-b,i[6]=m*_,i[10]=C*g+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(h2,t,p2)}lookAt(t,i,s){const l=this.elements;return yi.subVectors(t,i),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),ys.crossVectors(s,yi),ys.lengthSq()===0&&(Math.abs(s.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),ys.crossVectors(s,yi)),ys.normalize(),cu.crossVectors(yi,ys),l[0]=ys.x,l[4]=cu.x,l[8]=yi.x,l[1]=ys.y,l[5]=cu.y,l[9]=yi.y,l[2]=ys.z,l[6]=cu.z,l[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,f=this.elements,d=s[0],m=s[4],h=s[8],p=s[12],_=s[1],g=s[5],v=s[9],b=s[13],E=s[2],C=s[6],S=s[10],M=s[14],U=s[3],I=s[7],F=s[11],B=s[15],O=l[0],y=l[4],N=l[8],W=l[12],H=l[1],q=l[5],J=l[9],L=l[13],V=l[2],Z=l[6],Y=l[10],k=l[14],ee=l[3],$=l[7],re=l[11],Ae=l[15];return f[0]=d*O+m*H+h*V+p*ee,f[4]=d*y+m*q+h*Z+p*$,f[8]=d*N+m*J+h*Y+p*re,f[12]=d*W+m*L+h*k+p*Ae,f[1]=_*O+g*H+v*V+b*ee,f[5]=_*y+g*q+v*Z+b*$,f[9]=_*N+g*J+v*Y+b*re,f[13]=_*W+g*L+v*k+b*Ae,f[2]=E*O+C*H+S*V+M*ee,f[6]=E*y+C*q+S*Z+M*$,f[10]=E*N+C*J+S*Y+M*re,f[14]=E*W+C*L+S*k+M*Ae,f[3]=U*O+I*H+F*V+B*ee,f[7]=U*y+I*q+F*Z+B*$,f[11]=U*N+I*J+F*Y+B*re,f[15]=U*W+I*L+F*k+B*Ae,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],f=t[12],d=t[1],m=t[5],h=t[9],p=t[13],_=t[2],g=t[6],v=t[10],b=t[14],E=t[3],C=t[7],S=t[11],M=t[15],U=h*b-p*v,I=m*b-p*g,F=m*v-h*g,B=d*b-p*_,O=d*v-h*_,y=d*g-m*_;return i*(C*U-S*I+M*F)-s*(E*U-S*B+M*O)+l*(E*I-C*B+M*y)-f*(E*F-C*O+S*y)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],f=t[1],d=t[5],m=t[9],h=t[2],p=t[6],_=t[10];return i*(d*_-m*p)-s*(f*_-m*h)+l*(f*p-d*h)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],m=t[5],h=t[6],p=t[7],_=t[8],g=t[9],v=t[10],b=t[11],E=t[12],C=t[13],S=t[14],M=t[15],U=i*m-s*d,I=i*h-l*d,F=i*p-f*d,B=s*h-l*m,O=s*p-f*m,y=l*p-f*h,N=_*C-g*E,W=_*S-v*E,H=_*M-b*E,q=g*S-v*C,J=g*M-b*C,L=v*M-b*S,V=U*L-I*J+F*q+B*H-O*W+y*N;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Z=1/V;return t[0]=(m*L-h*J+p*q)*Z,t[1]=(l*J-s*L-f*q)*Z,t[2]=(C*y-S*O+M*B)*Z,t[3]=(v*O-g*y-b*B)*Z,t[4]=(h*H-d*L-p*W)*Z,t[5]=(i*L-l*H+f*W)*Z,t[6]=(S*F-E*y-M*I)*Z,t[7]=(_*y-v*F+b*I)*Z,t[8]=(d*J-m*H+p*N)*Z,t[9]=(s*H-i*J-f*N)*Z,t[10]=(E*O-C*F+M*U)*Z,t[11]=(g*F-_*O-b*U)*Z,t[12]=(m*W-d*q-h*N)*Z,t[13]=(i*q-s*W+l*N)*Z,t[14]=(C*I-E*B-S*U)*Z,t[15]=(_*B-g*I+v*U)*Z,this}scale(t){const i=this.elements,s=t.x,l=t.y,f=t.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,d=t.x,m=t.y,h=t.z,p=f*d,_=f*m;return this.set(p*d+s,p*m-l*h,p*h+l*m,0,p*m+l*h,_*m+s,_*h-l*d,0,p*h-l*m,_*h+l*d,f*h*h+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,f,d){return this.set(1,s,f,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,f=i._x,d=i._y,m=i._z,h=i._w,p=f+f,_=d+d,g=m+m,v=f*p,b=f*_,E=f*g,C=d*_,S=d*g,M=m*g,U=h*p,I=h*_,F=h*g,B=s.x,O=s.y,y=s.z;return l[0]=(1-(C+M))*B,l[1]=(b+F)*B,l[2]=(E-I)*B,l[3]=0,l[4]=(b-F)*O,l[5]=(1-(v+M))*O,l[6]=(S+U)*O,l[7]=0,l[8]=(E+I)*y,l[9]=(S-U)*y,l[10]=(1-(v+C))*y,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),i.identity(),this;let d=no.set(l[0],l[1],l[2]).length();const m=no.set(l[4],l[5],l[6]).length(),h=no.set(l[8],l[9],l[10]).length();f<0&&(d=-d),Wi.copy(this);const p=1/d,_=1/m,g=1/h;return Wi.elements[0]*=p,Wi.elements[1]*=p,Wi.elements[2]*=p,Wi.elements[4]*=_,Wi.elements[5]*=_,Wi.elements[6]*=_,Wi.elements[8]*=g,Wi.elements[9]*=g,Wi.elements[10]*=g,i.setFromRotationMatrix(Wi),s.x=d,s.y=m,s.z=h,this}makePerspective(t,i,s,l,f,d,m=Ki,h=!1){const p=this.elements,_=2*f/(i-t),g=2*f/(s-l),v=(i+t)/(i-t),b=(s+l)/(s-l);let E,C;if(h)E=f/(d-f),C=d*f/(d-f);else if(m===Ki)E=-(d+f)/(d-f),C=-2*d*f/(d-f);else if(m===Bl)E=-d/(d-f),C=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+m);return p[0]=_,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=g,p[9]=b,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,f,d,m=Ki,h=!1){const p=this.elements,_=2/(i-t),g=2/(s-l),v=-(i+t)/(i-t),b=-(s+l)/(s-l);let E,C;if(h)E=1/(d-f),C=d/(d-f);else if(m===Ki)E=-2/(d-f),C=-(d+f)/(d-f);else if(m===Bl)E=-1/(d-f),C=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+m);return p[0]=_,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=g,p[9]=0,p[13]=b,p[2]=0,p[6]=0,p[10]=E,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};nf.prototype.isMatrix4=!0;let dn=nf;const no=new ae,Wi=new dn,h2=new ae(0,0,0),p2=new ae(1,1,1),ys=new ae,cu=new ae,yi=new ae,nv=new dn,iv=new Cs;class Ns{constructor(t=0,i=0,s=0,l=Ns.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,f=l[0],d=l[4],m=l[8],h=l[1],p=l[5],_=l[9],g=l[2],v=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Mt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,b),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(m,b),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-g,f),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,b),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(h,f));break;case"ZYX":this._y=Math.asin(-Mt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,b),this._z=Math.atan2(h,f)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-g,f)):(this._x=0,this._y=Math.atan2(m,b));break;case"XZY":this._z=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(m,f)):(this._x=Math.atan2(-_,b),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return nv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nv,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return iv.setFromEuler(this),this.setFromQuaternion(iv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ns.DEFAULT_ORDER="XYZ";class Ay{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let m2=0;const av=new ae,io=new Cs,Oa=new dn,uu=new ae,Ml=new ae,g2=new ae,_2=new Cs,sv=new ae(1,0,0),rv=new ae(0,1,0),ov=new ae(0,0,1),lv={type:"added"},x2={type:"removed"},ao={type:"childadded",child:null},Vh={type:"childremoved",child:null};let kh=!0,Wh=!0;class Ei extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=Eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ei.DEFAULT_UP.clone();const t=new ae,i=new Ns,s=new Cs,l=new ae(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new dn},normalMatrix:{value:new dt}}),this.matrix=new dn,this.matrixWorld=new dn,this.matrixAutoUpdate=kh,this.matrixWorldAutoUpdate=Wh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ay,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return io.setFromAxisAngle(t,i),this.quaternion.multiply(io),this}rotateOnWorldAxis(t,i){return io.setFromAxisAngle(t,i),this.quaternion.premultiply(io),this}rotateX(t){return this.rotateOnAxis(sv,t)}rotateY(t){return this.rotateOnAxis(rv,t)}rotateZ(t){return this.rotateOnAxis(ov,t)}translateOnAxis(t,i){return av.copy(t).applyQuaternion(this.quaternion),this.position.add(av.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(sv,t)}translateY(t){return this.translateOnAxis(rv,t)}translateZ(t){return this.translateOnAxis(ov,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oa.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?uu.copy(t):uu.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oa.lookAt(Ml,uu,this.up):Oa.lookAt(uu,Ml,this.up),this.quaternion.setFromRotationMatrix(Oa),l&&(Oa.extractRotation(l.matrixWorld),io.setFromRotationMatrix(Oa),this.quaternion.premultiply(io.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lv),ao.child=t,this.dispatchEvent(ao),ao.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(x2),Vh.child=t,this.dispatchEvent(Vh),Vh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oa.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lv),ao.child=t,this.dispatchEvent(ao),ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ml,t,g2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ml,_2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*s-f[8]*l,f[13]+=s-f[1]*i-f[5]*s-f[9]*l,f[14]+=l-f[2]*i-f[6]*s-f[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1)===!0&&(s=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const f=this.children;for(let d=0,m=f.length;d<m;d++)f[d].updateWorldMatrix(!1,!0,s)}return s}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,l.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(l.count=this.count),this.isInstancedMesh&&(l.type="InstancedMesh",l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(l.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(m=>({...m,boundingBox:m.boundingBox?m.boundingBox.toJSON():void 0,boundingSphere:m.boundingSphere?m.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(m=>({...m})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(m,h){return m[h.uuid]===void 0&&(m[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(t.geometries,this.geometry);const m=this.geometry.parameters;if(m!==void 0&&m.shapes!==void 0){const h=m.shapes;if(Array.isArray(h))for(let p=0,_=h.length;p<_;p++){const g=h[p];f(t.shapes,g)}else f(t.shapes,h)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const m=[];for(let h=0,p=this.material.length;h<p;h++)m.push(f(t.materials,this.material[h]));l.material=m}else l.material=f(t.materials,this.material);if(this.children.length>0){l.children=[];for(let m=0;m<this.children.length;m++)l.children.push(this.children[m].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let m=0;m<this.animations.length;m++){const h=this.animations[m];l.animations.push(f(t.animations,h))}}if(i){const m=d(t.geometries),h=d(t.materials),p=d(t.textures),_=d(t.images),g=d(t.shapes),v=d(t.skeletons),b=d(t.animations),E=d(t.nodes);m.length>0&&(s.geometries=m),h.length>0&&(s.materials=h),p.length>0&&(s.textures=p),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),v.length>0&&(s.skeletons=v),b.length>0&&(s.animations=b),E.length>0&&(s.nodes=E)}return s.object=l,s;function d(m){const h=[];for(const p in m){const _=m[p];delete _.metadata,h.push(_)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh=t}}Ei.DEFAULT_UP=new ae(0,1,0);class Rl extends Ei{constructor(){super(),this.isGroup=!0,this.type="Group"}}const v2={type:"move"};class Xh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,f=null,d=null;const m=this._targetRay,h=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){d=!0;for(const C of t.hand.values()){const S=i.getJointPose(C,s),M=this._getHandJoint(p,C);S!==null&&(M.matrix.fromArray(S.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=S.radius),M.visible=S!==null}const _=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],v=_.position.distanceTo(g.position),b=.02,E=.005;p.inputState.pinching&&v>b+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&v<=b-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(f=i.getPose(t.gripSpace,s),f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,f.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(f.linearVelocity)):h.hasLinearVelocity=!1,f.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(f.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));m!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(m.matrix.fromArray(l.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,l.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(l.linearVelocity)):m.hasLinearVelocity=!1,l.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(l.angularVelocity)):m.hasAngularVelocity=!1,this.dispatchEvent(v2)))}return m!==null&&(m.visible=l!==null),h!==null&&(h.visible=f!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Rl;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const wy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},er={h:0,s:0,l:0};function jh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class vt{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Nt.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Nt.workingColorSpace){return this.r=t,this.g=i,this.b=s,Nt.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Nt.workingColorSpace){if(t=cm(t,1),i=Mt(i,0,1),s=Mt(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=jh(d,f,t+1/3),this.g=jh(d,f,t),this.b=jh(d,f,t-1/3)}return Nt.colorSpaceToWorking(this,l),this}setStyle(t,i=ri){function s(f){f!==void 0&&parseFloat(f)<1&&ut("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let f;const d=l[1],m=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(m))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(m))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(m))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:ut("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=ri){const s=wy[t.toLowerCase()];return s!==void 0?this.setHex(s,i):ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ka(t.r),this.g=ka(t.g),this.b=ka(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ri){return Nt.workingToColorSpace(jn.copy(this),t),Math.round(Mt(jn.r*255,0,255))*65536+Math.round(Mt(jn.g*255,0,255))*256+Math.round(Mt(jn.b*255,0,255))}getHexString(t=ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Nt.workingColorSpace){Nt.workingToColorSpace(jn.copy(this),i);const s=jn.r,l=jn.g,f=jn.b,d=Math.max(s,l,f),m=Math.min(s,l,f);let h,p;const _=(m+d)/2;if(m===d)h=0,p=0;else{const g=d-m;switch(p=_<=.5?g/(d+m):g/(2-d-m),d){case s:h=(l-f)/g+(l<f?6:0);break;case l:h=(f-s)/g+2;break;case f:h=(s-l)/g+4;break}h/=6}return t.h=h,t.s=p,t.l=_,t}getRGB(t,i=Nt.workingColorSpace){return Nt.workingToColorSpace(jn.copy(this),i),t.r=jn.r,t.g=jn.g,t.b=jn.b,t}getStyle(t=ri){Nt.workingToColorSpace(jn.copy(this),t);const i=jn.r,s=jn.g,l=jn.b;return t!==ri?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+i,Xi.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Xi),t.getHSL(er),Xi.s===0&&(Xi.h=er.h),er.s===0&&(er.h=Xi.h);const s=Ll(Xi.h,er.h,i),l=Ll(Xi.s,er.s,i),f=Ll(Xi.l,er.l,i);return this.setHSL(s,l,f),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,f=t.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jn=new vt;vt.NAMES=wy;class y2 extends Ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ns,this.environmentIntensity=1,this.environmentRotation=new Ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ji=new ae,Fa=new ae,qh=new ae,Pa=new ae,so=new ae,ro=new ae,cv=new ae,Yh=new ae,Zh=new ae,Kh=new ae,Qh=new sn,Jh=new sn,$h=new sn;class As{constructor(t=new ae,i=new ae,s=new ae){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),ji.subVectors(t,i),l.cross(ji);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(t,i,s,l,f){ji.subVectors(l,i),Fa.subVectors(s,i),qh.subVectors(t,i);const d=ji.dot(ji),m=ji.dot(Fa),h=ji.dot(qh),p=Fa.dot(Fa),_=Fa.dot(qh),g=d*p-m*m;if(g===0)return f.set(0,0,0),null;const v=1/g,b=(p*h-m*_)*v,E=(d*_-m*h)*v;return f.set(1-b-E,E,b)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Pa)===null?!1:Pa.x>=0&&Pa.y>=0&&Pa.x+Pa.y<=1}static getInterpolation(t,i,s,l,f,d,m,h){return this.getBarycoord(t,i,s,l,Pa)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(f,Pa.x),h.addScaledVector(d,Pa.y),h.addScaledVector(m,Pa.z),h)}static getInterpolatedAttribute(t,i,s,l,f,d){return Qh.setScalar(0),Jh.setScalar(0),$h.setScalar(0),Qh.fromBufferAttribute(t,i),Jh.fromBufferAttribute(t,s),$h.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(Qh,f.x),d.addScaledVector(Jh,f.y),d.addScaledVector($h,f.z),d}static isFrontFacing(t,i,s,l){return ji.subVectors(s,i),Fa.subVectors(t,i),ji.cross(Fa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Fa.subVectors(this.a,this.b),ji.cross(Fa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return As.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return As.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,f){return As.getInterpolation(t,this.a,this.b,this.c,i,s,l,f)}containsPoint(t){return As.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return As.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,f=this.c;let d,m;so.subVectors(l,s),ro.subVectors(f,s),Yh.subVectors(t,s);const h=so.dot(Yh),p=ro.dot(Yh);if(h<=0&&p<=0)return i.copy(s);Zh.subVectors(t,l);const _=so.dot(Zh),g=ro.dot(Zh);if(_>=0&&g<=_)return i.copy(l);const v=h*g-_*p;if(v<=0&&h>=0&&_<=0&&h-_>0)return d=h/(h-_),i.copy(s).addScaledVector(so,d);Kh.subVectors(t,f);const b=so.dot(Kh),E=ro.dot(Kh);if(E>=0&&b<=E)return i.copy(f);const C=b*p-h*E;if(C<=0&&p>=0&&E<=0)return m=p/(p-E),i.copy(s).addScaledVector(ro,m);const S=_*E-b*g;if(S<=0&&g-_>=0&&b-E>=0)return cv.subVectors(f,l),m=(g-_)/(g-_+(b-E)),i.copy(l).addScaledVector(cv,m);const M=1/(S+C+v);return d=C*M,m=v*M,i.copy(s).addScaledVector(so,d).addScaledVector(ro,m)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Hl{constructor(t=new ae(1/0,1/0,1/0),i=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(qi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(qi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=qi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,m=f.count;d<m;d++)t.isMesh===!0?t.getVertexPosition(d,qi):qi.fromBufferAttribute(f,d),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fu.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),fu.copy(s.boundingBox)),fu.applyMatrix4(t.matrixWorld),this.union(fu)}const l=t.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(bl),du.subVectors(this.max,bl),oo.subVectors(t.a,bl),lo.subVectors(t.b,bl),co.subVectors(t.c,bl),!ep(S2,oo,lo,co,du)))return!1;Ss.subVectors(lo,oo),Ms.subVectors(co,lo),tr.subVectors(oo,co);let i=[0,-Ss.z,Ss.y,0,-Ms.z,Ms.y,0,-tr.z,tr.y,Ss.z,0,-Ss.x,Ms.z,0,-Ms.x,tr.z,0,-tr.x,-Ss.y,Ss.x,0,-Ms.y,Ms.x,0,-tr.y,tr.x,0];return ep(i,oo,lo,co,du)?(hu.crossVectors(Ss,Ms),i=[hu.x,hu.y,hu.z],ep(i,oo,lo,co,du)):!1}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ba),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ba=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],qi=new ae,fu=new Hl,oo=new ae,lo=new ae,co=new ae,Ss=new ae,Ms=new ae,tr=new ae,bl=new ae,du=new ae,hu=new ae,nr=new ae,S2=[1,0,0,0,1,0,0,0,1];function ep(o,t,i,s,l){for(let f=0,d=o.length-3;f<=d;f+=3){nr.fromArray(o,f);const m=l.x*Math.abs(nr.x)+l.y*Math.abs(nr.y)+l.z*Math.abs(nr.z),h=t.dot(nr),p=i.dot(nr),_=s.dot(nr);if(Math.max(-Math.max(h,p,_),Math.min(h,p,_))>m)return!1}return!0}const bn=new ae,pu=new ot;let M2=0;class rr extends Ds{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M2++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=GE,this.updateRanges=[],this.gpuType=Zi,this.version=0,this._normalizationScale=t!==void 0?um(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)pu.fromBufferAttribute(this,i),pu.applyMatrix3(t),this.setXY(i,pu.x,pu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)bn.fromBufferAttribute(this,i),bn.applyMatrix3(t),this.setXYZ(i,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)bn.fromBufferAttribute(this,i),bn.applyMatrix4(t),this.setXYZ(i,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)bn.fromBufferAttribute(this,i),bn.applyNormalMatrix(t),this.setXYZ(i,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)bn.fromBufferAttribute(this,i),bn.transformDirection(t),this.setXYZ(i,bn.x,bn.y,bn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,f){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),f=this._normalize(f)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=f,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):by(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):Ey(t,this.array)}}class Ry extends rr{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Cy extends rr{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class tn extends rr{constructor(t,i,s){super(new Float32Array(t),i,s)}}const b2=new Hl,El=new ae,tp=new ae;class dm{constructor(t=new ae,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):b2.setFromPoints(t).getCenter(s);let l=0;for(let f=0,d=t.length;f<d;f++)l=Math.max(l,s.distanceToSquared(t[f]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;El.subVectors(t,this.center);const i=El.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(El,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(El.copy(t.center).add(tp)),this.expandByPoint(El.copy(t.center).sub(tp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let E2=0;const Fi=new dn,np=new Ei,uo=new ae,Si=new Hl,Tl=new Hl,ca=new ae,mu=new ae,gu=new ae;class ui extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E2++}),this.uuid=Eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(VE(t)?Cy:Ry)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new dt().getNormalMatrix(t);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,i,s){return Fi.makeTranslation(t,i,s),this.applyMatrix4(Fi),this}scale(t,i,s){return Fi.makeScale(t,i,s),this.applyMatrix4(Fi),this}lookAt(t){return np.lookAt(t),np.updateMatrix(),this.applyMatrix4(np.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=t.length;l<f;l++){const d=t[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new tn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const f=t[l];i.setXYZ(l,f.x,f.y,f.z||0)}t.length>i.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];Si.setFromBufferAttribute(f),this.morphTargetsRelative?(mu.addVectors(this.boundingBox.min,Si.min),gu.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(mu),this.boundingBox.expandByPoint(gu)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dm);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(t){const s=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),i)for(let f=0,d=i.length;f<d;f++){const m=i[f];Tl.setFromBufferAttribute(m),this.morphTargetsRelative?(mu.addVectors(Si.min,Tl.min),gu.addVectors(Si.max,Tl.max),Si.expandByPoint(mu),Si.expandByPoint(gu)):(Si.expandByPoint(Tl.min),Si.expandByPoint(Tl.max))}Si.getCenter(s);let l=0;for(let f=0,d=t.count;f<d;f++)ca.fromBufferAttribute(t,f),l=Math.max(l,s.distanceToSquared(ca));if(i)for(let f=0,d=i.length;f<d;f++){const m=i[f],h=this.morphTargetsRelative;for(let p=0,_=m.count;p<_;p++)ca.fromBufferAttribute(m,p),h&&(uo.fromBufferAttribute(t,p),ca.add(uo)),l=Math.max(l,s.distanceToSquared(ca))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new rr(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const m=[],h=[],p=new Uint8Array(s.count);for(let W=0;W<s.count;W++)m[W]=new ae,h[W]=new ae;const _=new ae,g=new ae,v=new ae,b=new ot,E=new ot,C=new ot,S=new ae,M=new ae;function U(W,H,q){p[W]=p[H]=p[q]=1,_.fromBufferAttribute(s,W),g.fromBufferAttribute(s,H),v.fromBufferAttribute(s,q),b.fromBufferAttribute(f,W),E.fromBufferAttribute(f,H),C.fromBufferAttribute(f,q),g.sub(_),v.sub(_),E.sub(b),C.sub(b);const J=1/(E.x*C.y-C.x*E.y);isFinite(J)&&(S.copy(g).multiplyScalar(C.y).addScaledVector(v,-E.y).multiplyScalar(J),M.copy(v).multiplyScalar(E.x).addScaledVector(g,-C.x).multiplyScalar(J),m[W].add(S),m[H].add(S),m[q].add(S),h[W].add(M),h[H].add(M),h[q].add(M))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let W=0,H=I.length;W<H;++W){const q=I[W],J=q.start,L=q.count;for(let V=J,Z=Math.min(t.count,J+L);V<Z;V+=3)U(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const F=new ae,B=new ae,O=new ae,y=new ae;function N(W){O.fromBufferAttribute(l,W),y.copy(O);const H=m[W];F.copy(H),F.sub(O.multiplyScalar(O.dot(H))).normalize(),F.lengthSq()===0&&(Math.abs(y.x)<.9?F.set(1,0,0):F.set(0,1,0),F.crossVectors(y,F).normalize()),B.crossVectors(y,H);const J=B.dot(h[W])<0?-1:1;d.setXYZW(W,F.x,F.y,F.z,J)}for(let W=0,H=s.count;W<H;++W)p[W]&&N(W);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new rr(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,b=s.count;v<b;v++)s.setXYZ(v,0,0,0);const l=new ae,f=new ae,d=new ae,m=new ae,h=new ae,p=new ae,_=new ae,g=new ae;if(t)for(let v=0,b=t.count;v<b;v+=3){const E=t.getX(v+0),C=t.getX(v+1),S=t.getX(v+2);l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,C),d.fromBufferAttribute(i,S),_.subVectors(d,f),g.subVectors(l,f),_.cross(g),m.fromBufferAttribute(s,E),h.fromBufferAttribute(s,C),p.fromBufferAttribute(s,S),m.add(_),h.add(_),p.add(_),s.setXYZ(E,m.x,m.y,m.z),s.setXYZ(C,h.x,h.y,h.z),s.setXYZ(S,p.x,p.y,p.z)}else for(let v=0,b=i.count;v<b;v+=3)l.fromBufferAttribute(i,v+0),f.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),_.subVectors(d,f),g.subVectors(l,f),_.cross(g),s.setXYZ(v+0,_.x,_.y,_.z),s.setXYZ(v+1,_.x,_.y,_.z),s.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)ca.fromBufferAttribute(t,i),ca.normalize(),t.setXYZ(i,ca.x,ca.y,ca.z)}toNonIndexed(){function t(m,h){const p=m.array,_=m.itemSize,g=m.normalized,v=new p.constructor(h.length*_);let b=0,E=0;for(let C=0,S=h.length;C<S;C++){m.isInterleavedBufferAttribute?b=h[C]*m.data.stride+m.offset:b=h[C]*_;for(let M=0;M<_;M++)v[E++]=p[b++]}return new rr(v,_,g)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ui,s=this.index.array,l=this.attributes;for(const m in l){const h=l[m],p=t(h,s);i.setAttribute(m,p)}const f=this.morphAttributes;for(const m in f){const h=[],p=f[m];for(let _=0,g=p.length;_<g;_++){const v=p[_],b=t(v,s);h.push(b)}i.morphAttributes[m]=h}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let m=0,h=d.length;m<h;m++){const p=d[m];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(t[p]=h[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const h in s){const p=s[h];t.data.attributes[h]=p.toJSON(t.data)}const l={};let f=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],_=[];for(let g=0,v=p.length;g<v;g++){const b=p[g];_.push(b.toJSON(t.data))}_.length>0&&(l[h]=_,f=!0)}f&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const m=this.boundingSphere;return m!==null&&(t.data.boundingSphere=m.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const f=t.morphAttributes;for(const p in f){const _=[],g=f[p];for(let v=0,b=g.length;v<b;v++)_.push(g[v].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let p=0,_=d.length;p<_;p++){const g=d[p];this.addGroup(g.start,g.count,g.materialIndex)}const m=t.boundingBox;m!==null&&(this.boundingBox=m.clone());const h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ip=new ae,T2=new ae,A2=new dt;class za{constructor(t=new ae(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=ip.subVectors(s,i).cross(T2.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(ip),f=this.normal.dot(l);if(f===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/f;return s===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||A2.getNormalMatrix(t),l=this.coplanarPoint(ip).applyMatrix4(t),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let w2=0;class Gl extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w2++}),this.uuid=Eo(),this.name="",this.type="Material",this.blending=Nl,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ny,this.blendDst=iy,this.blendEquation=mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ol,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=FE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bh,this.stencilZFail=Bh,this.stencilZPass=Bh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){ut(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ut(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const d=[];for(const m in f){const h=f[m];delete h.metadata,d.push(h)}return d}if(i){const f=l(t.textures),d=l(t.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new za().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new ot().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ia=new ae,ap=new ae,_u=new ae,xu=new ae;class Ny{constructor(t=new ae,i=new ae(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ia)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ia.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ia.copy(this.origin).addScaledVector(this.direction,i),Ia.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){ap.copy(t).add(i).multiplyScalar(.5),_u.copy(i).sub(t).normalize(),xu.copy(this.origin).sub(ap);const f=t.distanceTo(i)*.5,d=-this.direction.dot(_u),m=xu.dot(this.direction),h=-xu.dot(_u),p=xu.lengthSq(),_=Math.abs(1-d*d);let g,v,b,E;if(_>0)if(g=d*h-m,v=d*m-h,E=f*_,g>=0)if(v>=-E)if(v<=E){const C=1/_;g*=C,v*=C,b=g*(g+d*v+2*m)+v*(d*g+v+2*h)+p}else v=f,g=Math.max(0,-(d*v+m)),b=-g*g+v*(v+2*h)+p;else v=-f,g=Math.max(0,-(d*v+m)),b=-g*g+v*(v+2*h)+p;else v<=-E?(g=Math.max(0,-(-d*f+m)),v=g>0?-f:Math.min(Math.max(-f,-h),f),b=-g*g+v*(v+2*h)+p):v<=E?(g=0,v=Math.min(Math.max(-f,-h),f),b=v*(v+2*h)+p):(g=Math.max(0,-(d*f+m)),v=g>0?f:Math.min(Math.max(-f,-h),f),b=-g*g+v*(v+2*h)+p);else v=d>0?-f:f,g=Math.max(0,-(d*v+m)),b=-g*g+v*(v+2*h)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(ap).addScaledVector(_u,v),b}intersectSphere(t,i){if(t.radius<0)return null;Ia.subVectors(t.center,this.origin);const s=Ia.dot(this.direction),l=Ia.dot(Ia)-s*s,f=t.radius*t.radius;if(l>f)return null;const d=Math.sqrt(f-l),m=s-d,h=s+d;return h<0?null:m<0?this.at(h,i):this.at(m,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,f,d,m,h;const p=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return p>=0?(s=(t.min.x-v.x)*p,l=(t.max.x-v.x)*p):(s=(t.max.x-v.x)*p,l=(t.min.x-v.x)*p),_>=0?(f=(t.min.y-v.y)*_,d=(t.max.y-v.y)*_):(f=(t.max.y-v.y)*_,d=(t.min.y-v.y)*_),s>d||f>l||((f>s||isNaN(s))&&(s=f),(d<l||isNaN(l))&&(l=d),g>=0?(m=(t.min.z-v.z)*g,h=(t.max.z-v.z)*g):(m=(t.max.z-v.z)*g,h=(t.min.z-v.z)*g),s>h||m>l)||((m>s||s!==s)&&(s=m),(h<l||l!==l)&&(l=h),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Ia)!==null}intersectTriangle(t,i,s,l,f){const d=this.origin,m=this.direction,h=m.x,p=m.y,_=m.z,g=t.x-d.x,v=t.y-d.y,b=t.z-d.z,E=i.x-d.x,C=i.y-d.y,S=i.z-d.z,M=s.x-d.x,U=s.y-d.y,I=s.z-d.z,F=Math.abs(h),B=Math.abs(p),O=Math.abs(_);let y,N,W,H,q,J,L,V,Z,Y,k,ee;if(F>=B&&F>=O?(W=h,J=g,Z=E,ee=M,h>=0?(y=p,N=_,H=v,q=b,L=C,V=S,Y=U,k=I):(y=_,N=p,H=b,q=v,L=S,V=C,Y=I,k=U)):B>=O?(W=p,J=v,Z=C,ee=U,p>=0?(y=_,N=h,H=b,q=g,L=S,V=E,Y=I,k=M):(y=h,N=_,H=g,q=b,L=E,V=S,Y=M,k=I)):(W=_,J=b,Z=S,ee=I,_>=0?(y=h,N=p,H=g,q=v,L=E,V=C,Y=M,k=U):(y=p,N=h,H=v,q=g,L=C,V=E,Y=U,k=M)),W===0)return null;const $=y/W,re=N/W,Ae=1/W,Fe=H-$*J,it=q-re*J,D=L-$*Z,ie=V-re*Z,ve=Y-$*ee,be=k-re*ee,Me=ve*ie-be*D,Ge=Fe*be-it*ve,at=D*it-ie*Fe;if(l){if(Me<0||Ge<0||at<0)return null}else if((Me<0||Ge<0||at<0)&&(Me>0||Ge>0||at>0))return null;const Se=Me+Ge+at;if(Se===0)return null;const Ve=Ae*(Me*J+Ge*Z+at*ee);return(Se>0?Ve<0:Ve>0)?null:this.at(Ve/Se,f)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qp extends Gl{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ns,this.combine=ay,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const uv=new dn,ir=new Ny,vu=new dm,fv=new ae,yu=new ae,Su=new ae,Mu=new ae,dv=new ae,hv=new ae,pv=new ae,bu=new ot,Eu=new ot,Tu=new ot,sp=new sn,Au=new sn,mv=new ae,wu=new ae;class Gt extends Ei{constructor(t=new ui,i=new Qp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const m=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[m]=f}}}}getVertexPosition(t,i){return this.getVertexAttribute("position",t,i)}getVertexAttribute(t,i,s){const l=this.geometry,f=l.attributes[t],d=l.morphAttributes[t],m=l.morphTargetsRelative;s.fromBufferAttribute(f,i);const h=this.morphTargetInfluences;if(d&&h){Au.setScalar(0);for(let p=0,_=d.length;p<_;p++){const g=h[p];g!==0&&(sp.fromBufferAttribute(d[p],i),m?Au.addScaledVector(sp,g):Au.addScaledVector(sp.sub(s),g))}s.add(Au)}return s}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),vu.copy(s.boundingSphere),vu.applyMatrix4(f),ir.copy(t.ray).recast(t.near),!(vu.containsPoint(ir.origin)===!1&&(ir.intersectSphere(vu,fv)===null||ir.origin.distanceToSquared(fv)>(t.far-t.near)**2))&&(uv.copy(f).invert(),ir.copy(t.ray).applyMatrix4(uv),!(s.boundingBox!==null&&ir.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,ir)))}_computeIntersections(t,i,s){let l;const f=this.geometry,d=this.material,m=f.index,h=f.attributes.position,p=f.attributes.uv,_=f.attributes.uv1,g=f.attributes.normal,v=f.groups,b=f.drawRange;if(m!==null)if(Array.isArray(d))for(let E=0,C=v.length;E<C;E++){const S=v[E],M=d[S.materialIndex],U=Math.max(S.start,b.start),I=Math.min(m.count,Math.min(S.start+S.count,b.start+b.count));for(let F=U,B=I;F<B;F+=3){const O=m.getX(F),y=m.getX(F+1),N=m.getX(F+2);l=Ru(this,M,t,s,p,_,g,O,y,N),l&&(l.faceIndex=Math.floor(F/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,b.start),C=Math.min(m.count,b.start+b.count);for(let S=E,M=C;S<M;S+=3){const U=m.getX(S),I=m.getX(S+1),F=m.getX(S+2);l=Ru(this,d,t,s,p,_,g,U,I,F),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(h!==void 0)if(Array.isArray(d))for(let E=0,C=v.length;E<C;E++){const S=v[E],M=d[S.materialIndex],U=Math.max(S.start,b.start),I=Math.min(h.count,Math.min(S.start+S.count,b.start+b.count));for(let F=U,B=I;F<B;F+=3){const O=F,y=F+1,N=F+2;l=Ru(this,M,t,s,p,_,g,O,y,N),l&&(l.faceIndex=Math.floor(F/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,b.start),C=Math.min(h.count,b.start+b.count);for(let S=E,M=C;S<M;S+=3){const U=S,I=S+1,F=S+2;l=Ru(this,d,t,s,p,_,g,U,I,F),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function R2(o,t,i,s,l,f,d,m){let h;if(t.side===ci?h=s.intersectTriangle(d,f,l,!0,m):h=s.intersectTriangle(l,f,d,t.side===ws,m),h===null)return null;wu.copy(m),wu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(wu);return p<i.near||p>i.far?null:{distance:p,point:wu.clone(),object:o}}function Ru(o,t,i,s,l,f,d,m,h,p){o.getVertexAttribute("position",m,yu),o.getVertexAttribute("position",h,Su),o.getVertexAttribute("position",p,Mu);const _=R2(o,t,i,s,yu,Su,Mu,mv);if(_){const g=new ae;As.getBarycoord(mv,yu,Su,Mu,g),l&&(o.getVertexAttribute("uv",m,bu),o.getVertexAttribute("uv",h,Eu),o.getVertexAttribute("uv",p,Tu),_.uv=new ot().addScaledVector(bu,g.x).addScaledVector(Eu,g.y).addScaledVector(Tu,g.z)),f&&(o.getVertexAttribute("uv1",m,bu),o.getVertexAttribute("uv1",h,Eu),o.getVertexAttribute("uv1",p,Tu),_.uv1=new ot().addScaledVector(bu,g.x).addScaledVector(Eu,g.y).addScaledVector(Tu,g.z)),d&&(o.getVertexAttribute("normal",m,dv),o.getVertexAttribute("normal",h,hv),o.getVertexAttribute("normal",p,pv),_.normal=new ae().addScaledVector(dv,g.x).addScaledVector(hv,g.y).addScaledVector(pv,g.z),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const v={a:m,b:h,c:p,normal:new ae,materialIndex:0};As.getNormal(yu,Su,Mu,v.normal),_.face=v,_.barycoord=g}return _}class C2 extends qn{constructor(t=null,i=1,s=1,l,f,d,m,h,p=_n,_=_n,g,v){super(null,d,m,h,p,_,l,f,g,v),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ar=new dm,N2=new ot(.5,.5),Cu=new ae;class zl{constructor(t=new za,i=new za,s=new za,l=new za,f=new za,d=new za){this.planes=[t,i,s,l,f,d]}set(t,i,s,l,f,d){const m=this.planes;return m[0].copy(t),m[1].copy(i),m[2].copy(s),m[3].copy(l),m[4].copy(f),m[5].copy(d),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Ki,s=!1){const l=this.planes,f=t.elements,d=f[0],m=f[1],h=f[2],p=f[3],_=f[4],g=f[5],v=f[6],b=f[7],E=f[8],C=f[9],S=f[10],M=f[11],U=f[12],I=f[13],F=f[14],B=f[15];if(l[0].setComponents(p-d,b-_,M-E,B-U).normalize(),l[1].setComponents(p+d,b+_,M+E,B+U).normalize(),l[2].setComponents(p+m,b+g,M+C,B+I).normalize(),l[3].setComponents(p-m,b-g,M-C,B-I).normalize(),s)l[4].setComponents(h,v,S,F).normalize(),l[5].setComponents(p-h,b-v,M-S,B-F).normalize();else if(l[4].setComponents(p-h,b-v,M-S,B-F).normalize(),i===Ki)l[5].setComponents(p+h,b+v,M+S,B+F).normalize();else if(i===Bl)l[5].setComponents(h,v,S,F).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ar.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);const i=N2.distanceTo(t.center);return ar.radius=.7071067811865476+i,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Cu.x=l.normal.x>0?t.max.x:t.min.x,Cu.y=l.normal.y>0?t.max.y:t.min.y,Cu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Cu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const gv=new dn;class hm{constructor(){this.coordinateSystem=Ki,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const f=i[l];gv.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[l]===void 0&&(s[l]=new zl),s[l].setFromProjectionMatrix(gv,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new zl),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new hm().copy(this)}}class Dy extends qn{constructor(t=[],i=Rs,s,l,f,d,m,h,p,_){super(t,i,s,l,f,d,m,h,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pm extends qn{constructor(t,i,s,l,f,d,m,h,p){super(t,i,s,l,f,d,m,h,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mo extends qn{constructor(t,i,s=_a,l,f,d,m=_n,h=_n,p,_=Wa,g=1){if(_!==Wa&&_!==Ha)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:i,depth:g};super(v,l,f,d,m,h,_,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class Ly extends Mo{constructor(t,i=_a,s=Rs,l,f,d=_n,m=_n,h,p=Wa){const _={width:t,height:t,depth:1},g=[_,_,_,_,_,_];super(t,t,i,s,l,f,d,m,h,p),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Uy extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class pa extends ui{constructor(t=1,i=1,s=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:d};const m=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const h=[],p=[],_=[],g=[];let v=0,b=0;E("z","y","x",-1,-1,s,i,t,d,f,0),E("z","y","x",1,-1,s,i,-t,d,f,1),E("x","z","y",1,1,t,s,i,l,d,2),E("x","z","y",1,-1,t,s,-i,l,d,3),E("x","y","z",1,-1,t,i,s,l,f,4),E("x","y","z",-1,-1,t,i,-s,l,f,5),this.setIndex(h),this.setAttribute("position",new tn(p,3)),this.setAttribute("normal",new tn(_,3)),this.setAttribute("uv",new tn(g,2));function E(C,S,M,U,I,F,B,O,y,N,W){const H=F/y,q=B/N,J=F/2,L=B/2,V=O/2,Z=y+1,Y=N+1;let k=0,ee=0;const $=new ae;for(let re=0;re<Y;re++){const Ae=re*q-L;for(let Fe=0;Fe<Z;Fe++){const it=Fe*H-J;$[C]=it*U,$[S]=Ae*I,$[M]=V,p.push($.x,$.y,$.z),$[C]=0,$[S]=0,$[M]=O>0?1:-1,_.push($.x,$.y,$.z),g.push(Fe/y),g.push(1-re/N),k+=1}}for(let re=0;re<N;re++)for(let Ae=0;Ae<y;Ae++){const Fe=v+Ae+Z*re,it=v+Ae+Z*(re+1),D=v+(Ae+1)+Z*(re+1),ie=v+(Ae+1)+Z*re;h.push(Fe,it,ie),h.push(it,D,ie),ee+=6}m.addGroup(b,ee,W),b+=ee,v+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ul extends ui{constructor(t=1,i=1,s=1,l=32,f=1,d=!1,m=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:f,openEnded:d,thetaStart:m,thetaLength:h};const p=this;l=Math.floor(l),f=Math.floor(f);const _=[],g=[],v=[],b=[];let E=0;const C=[],S=s/2;let M=0;U(),d===!1&&(t>0&&I(!0),i>0&&I(!1)),this.setIndex(_),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(v,3)),this.setAttribute("uv",new tn(b,2));function U(){const F=new ae,B=new ae;let O=0;const y=(i-t)/s;for(let N=0;N<=f;N++){const W=[],H=N/f,q=H*(i-t)+t;for(let J=0;J<=l;J++){const L=J/l,V=L*h+m,Z=Math.sin(V),Y=Math.cos(V);B.x=q*Z,B.y=-H*s+S,B.z=q*Y,g.push(B.x,B.y,B.z),F.set(Z,y,Y).normalize(),v.push(F.x,F.y,F.z),b.push(L,1-H),W.push(E++)}C.push(W)}for(let N=0;N<l;N++)for(let W=0;W<f;W++){const H=C[W][N],q=C[W+1][N],J=C[W+1][N+1],L=C[W][N+1];(t>0||W!==0)&&(_.push(H,q,L),O+=3),(i>0||W!==f-1)&&(_.push(q,J,L),O+=3)}p.addGroup(M,O,0),M+=O}function I(F){const B=E,O=new ot,y=new ae;let N=0;const W=F===!0?t:i,H=F===!0?1:-1;for(let J=1;J<=l;J++)g.push(0,S*H,0),v.push(0,H,0),b.push(.5,.5),E++;const q=E;for(let J=0;J<=l;J++){const V=J/l*h+m,Z=Math.cos(V),Y=Math.sin(V);y.x=W*Y,y.y=S*H,y.z=W*Z,g.push(y.x,y.y,y.z),v.push(0,H,0),O.x=Z*.5+.5,O.y=Y*.5*H+.5,b.push(O.x,O.y),E++}for(let J=0;J<l;J++){const L=B+J,V=q+J;F===!0?_.push(V,V+1,L):_.push(V+1,V,L),N+=3}p.addGroup(M,N,F===!0?1:2),M+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ul(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vl extends ui{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const f=t/2,d=i/2,m=Math.floor(s),h=Math.floor(l),p=m+1,_=h+1,g=t/m,v=i/h,b=[],E=[],C=[],S=[];for(let M=0;M<_;M++){const U=M*v-d;for(let I=0;I<p;I++){const F=I*g-f;E.push(F,-U,0),C.push(0,0,1),S.push(I/m),S.push(1-M/h)}}for(let M=0;M<h;M++)for(let U=0;U<m;U++){const I=U+p*M,F=U+p*(M+1),B=U+1+p*(M+1),O=U+1+p*M;b.push(I,F,O),b.push(F,B,O)}this.setIndex(b),this.setAttribute("position",new tn(E,3)),this.setAttribute("normal",new tn(C,3)),this.setAttribute("uv",new tn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vl(t.width,t.height,t.widthSegments,t.heightSegments)}}class mm extends ui{constructor(t=1,i=32,s=16,l=0,f=Math.PI*2,d=0,m=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:f,thetaStart:d,thetaLength:m},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const h=Math.min(d+m,Math.PI);let p=0;const _=[],g=new ae,v=new ae,b=[],E=[],C=[],S=[];for(let M=0;M<=s;M++){const U=[],I=M/s,F=d+I*m,B=t*Math.cos(F),O=Math.sqrt(t*t-B*B);let y=0;M===0&&d===0?y=.5/i:M===s&&h===Math.PI&&(y=-.5/i);for(let N=0;N<=i;N++){const W=N/i,H=l+W*f;g.x=-O*Math.cos(H),g.y=B,g.z=O*Math.sin(H),E.push(g.x,g.y,g.z),v.copy(g).normalize(),C.push(v.x,v.y,v.z),S.push(W+y,1-I),U.push(p++)}_.push(U)}for(let M=0;M<s;M++)for(let U=0;U<i;U++){const I=_[M][U+1],F=_[M][U],B=_[M+1][U],O=_[M+1][U+1];(M!==0||d>0)&&b.push(I,F,O),(M!==s-1||h<Math.PI)&&b.push(F,B,O)}this.setIndex(b),this.setAttribute("position",new tn(E,3)),this.setAttribute("normal",new tn(C,3)),this.setAttribute("uv",new tn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $u extends ui{constructor(t=1,i=.4,s=12,l=48,f=Math.PI*2,d=0,m=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:f,thetaStart:d,thetaLength:m},s=Math.floor(s),l=Math.floor(l);const h=[],p=[],_=[],g=[],v=new ae,b=new ae,E=new ae;for(let C=0;C<=s;C++){const S=d+C/s*m;for(let M=0;M<=l;M++){const U=M/l*f;b.x=(t+i*Math.cos(S))*Math.cos(U),b.y=(t+i*Math.cos(S))*Math.sin(U),b.z=i*Math.sin(S),p.push(b.x,b.y,b.z),v.x=t*Math.cos(U),v.y=t*Math.sin(U),E.subVectors(b,v).normalize(),_.push(E.x,E.y,E.z),g.push(M/l),g.push(C/s)}}for(let C=1;C<=s;C++)for(let S=1;S<=l;S++){const M=(l+1)*C+S-1,U=(l+1)*(C-1)+S-1,I=(l+1)*(C-1)+S,F=(l+1)*C+S;h.push(M,U,F),h.push(U,I,F)}this.setIndex(h),this.setAttribute("position",new tn(p,3)),this.setAttribute("normal",new tn(_,3)),this.setAttribute("uv",new tn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $u(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function bo(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(_v(l))l.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(_v(l[0])){const f=[];for(let d=0,m=l.length;d<m;d++)f[d]=l[d].clone();t[i][s]=f}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Jn(o){const t={};for(let i=0;i<o.length;i++){const s=bo(o[i]);for(const l in s)t[l]=s[l]}return t}function _v(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function D2(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function Oy(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Nt.workingColorSpace}const L2={clone:bo,merge:Jn};var U2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cr extends Gl{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U2,this.fragmentShader=O2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bo(t.uniforms),this.uniformsGroups=D2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new vt().setHex(l.value);break;case"v2":this.uniforms[s].value=new ot().fromArray(l.value);break;case"v3":this.uniforms[s].value=new ae().fromArray(l.value);break;case"v4":this.uniforms[s].value=new sn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new dt().fromArray(l.value);break;case"m4":this.uniforms[s].value=new dn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class F2 extends cr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Wu extends Gl{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kp,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class P2 extends Wu{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class B2 extends Gl{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=UE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class I2 extends Gl{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Fy extends Ei{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class z2 extends Fy{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const rp=new dn,xv=new ae,vv=new ae;class H2{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new dn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zl,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;xv.setFromMatrixPosition(t.matrixWorld),i.position.copy(xv),vv.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(vv),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){rp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(rp,t.coordinateSystem,t.reversedDepth);const f=this._frameExtents,d=l?l.z/f.x:1,m=l?l.w/f.y:1,h=l?l.x/f.x:0,p=l?l.y/f.y:0;t.coordinateSystem===Bl||t.reversedDepth?i.set(.5*d,0,0,.5*d+h,0,.5*m,0,.5*m+p,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+h,0,.5*m,0,.5*m+p,0,0,.5,.5,0,0,0,1),i.multiply(rp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Nu=new ae,Du=new Cs,ua=new ae;class Py extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dn,this.projectionMatrix=new dn,this.projectionMatrixInverse=new dn,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nu,Du,ua),ua.x===1&&ua.y===1&&ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nu,Du,ua.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){const l=super.updateWorldMatrix(t,i,s);return this.matrixWorld.decompose(Nu,Du,ua),ua.x===1&&ua.y===1&&ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nu,Du,ua.set(1,1,1)).invert(),l}clone(){return new this.constructor().copy(this)}}const bs=new ae,yv=new ot,Sv=new ot;class Yi extends Py{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Il*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,i){return this.getViewBounds(t,yv,Sv),i.subVectors(Sv,yv)}setViewOffset(t,i,s,l,f,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Dl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const h=d.fullWidth,p=d.fullHeight;f+=d.offsetX*l/h,i-=d.offsetY*s/p,l*=d.width/h,s*=d.height/p}const m=this.filmOffset;m!==0&&(f+=t*m/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class By extends Py{constructor(t=-1,i=1,s=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-t,d=s+t,m=l+i,h=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,d=f+p*this.view.width,m-=_*this.view.offsetY,h=m-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,m,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class G2 extends H2{constructor(){super(new By(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class op extends Fy{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ei.DEFAULT_UP),this.updateMatrix(),this.target=new Ei,this.shadow=new G2}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const fo=-90,ho=1;class gm extends Ei{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Yi(fo,ho,t,i);l.layers=this.layers,this.add(l);const f=new Yi(fo,ho,t,i);f.layers=this.layers,this.add(f);const d=new Yi(fo,ho,t,i);d.layers=this.layers,this.add(d);const m=new Yi(fo,ho,t,i);m.layers=this.layers,this.add(m);const h=new Yi(fo,ho,t,i);h.layers=this.layers,this.add(h);const p=new Yi(fo,ho,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,f,d,m,h]=i;for(const p of i)this.remove(p);if(t===Ki)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),m.up.set(0,1,0),m.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Bl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),m.up.set(0,-1,0),m.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[f,d,m,h,p,_]=this.children,g=t.getRenderTarget(),v=t.getActiveCubeFace(),b=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const C=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let S=!1;t.isWebGLRenderer===!0?S=t.state.buffers.depth.getReversed():S=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,f),t.setRenderTarget(s,1,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,2,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),t.setRenderTarget(s,3,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,4,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),s.texture.mipmapsAutoUpdate=C,t.setRenderTarget(s,5,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,_),t.setRenderTarget(g,v,b),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class V2 extends Yi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class k2{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ut("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}class Mv{constructor(t=1,i=0,s=0){this.radius=t,this.phi=i,this.theta=s}set(t,i,s){return this.radius=t,this.phi=i,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Mt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,i,s){return this.radius=Math.sqrt(t*t+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(Mt(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class W2 extends Ds{constructor(t,i=null){super(),this.object=t,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function bv(o,t,i,s){const l=X2(s);switch(i){case gy:return o*t;case xy:return o*t/l.components*l.byteLength;case rm:return o*t/l.components*l.byteLength;case lr:return o*t*2/l.components*l.byteLength;case om:return o*t*2/l.components*l.byteLength;case _y:return o*t*3/l.components*l.byteLength;case ma:return o*t*4/l.components*l.byteLength;case lm:return o*t*4/l.components*l.byteLength;case Hu:case Gu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Vu:case ku:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Sp:case bp:return Math.max(o,16)*Math.max(t,8)/4;case yp:case Mp:return Math.max(o,8)*Math.max(t,8)/2;case Ep:case Tp:case wp:case Rp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Ap:case qu:case Cp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Np:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Dp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Lp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Up:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Op:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Fp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Pp:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Bp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Ip:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case zp:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Hp:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Gp:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Vp:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case kp:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Wp:case Xp:case jp:return Math.ceil(o/4)*Math.ceil(t/4)*16;case qp:case Yp:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Yu:case Zp:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function X2(o){switch(o){case bi:case dy:return{byteLength:1,components:1};case Pl:case hy:case xa:return{byteLength:2,components:1};case am:case sm:return{byteLength:2,components:4};case _a:case im:case Zi:return{byteLength:4,components:1};case py:case my:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tm}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Iy(){let o=null,t=!1,i=null,s=null;function l(f,d){s=o.requestAnimationFrame(l),i(f,d)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function j2(o){const t=new WeakMap;function i(h,p){const _=h.array,g=h.usage,v=_.byteLength,b=o.createBuffer();o.bindBuffer(p,b),o.bufferData(p,_,g),h.onUploadCallback();let E;if(_ instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&_ instanceof Float16Array)E=o.HALF_FLOAT;else if(_ instanceof Uint16Array)E=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)E=o.SHORT;else if(_ instanceof Uint32Array)E=o.UNSIGNED_INT;else if(_ instanceof Int32Array)E=o.INT;else if(_ instanceof Int8Array)E=o.BYTE;else if(_ instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:b,type:E,bytesPerElement:_.BYTES_PER_ELEMENT,version:h.version,size:v}}function s(h,p,_){const g=p.array,v=p.updateRanges;if(o.bindBuffer(_,h),v.length===0)o.bufferSubData(_,0,g);else{v.sort(l);let b=0;for(let E=1;E<v.length;E++){const C=v[b],S=v[E];S.start<=C.start+C.count+1?C.count=Math.max(C.count,S.start+S.count-C.start):(++b,v[b]=S)}v.length=b+1;for(let E=0,C=v.length;E<C;E++){const S=v[E];o.bufferSubData(_,S.start*g.BYTES_PER_ELEMENT,g,S.start,S.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h,p){return h.start-p.start}function f(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function d(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(o.deleteBuffer(p.buffer),t.delete(h))}function m(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const _=t.get(h);if(_===void 0)t.set(h,i(h,p));else if(_.version<h.version){if(_.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,h,p),_.version=h.version}}return{get:f,remove:d,update:m}}var q2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y2=`#ifdef USE_ALPHAHASH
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
#endif`,Z2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,eT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tT=`#ifdef USE_BATCHING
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
#endif`,nT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rT=`#ifdef USE_IRIDESCENCE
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
#endif`,oT=`#ifdef USE_BUMPMAP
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
#endif`,lT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gT=`#define PI 3.141592653589793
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
} // validated`,_T=`vec3 transformedNormal = objectNormal;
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
#endif`,xT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ST=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MT="gl_FragColor = linearToOutputTexel( gl_FragColor );",bT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ET=`#ifdef USE_ENVMAP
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
#endif`,TT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,AT=`#ifdef USE_ENVMAP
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
#endif`,wT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RT=`#ifdef USE_ENVMAP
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
#endif`,CT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,OT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,PT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,IT=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kT=`PhysicalMaterial material;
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
#endif`,WT=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,XT=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,qT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,ZT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,KT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$T=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nA=`#if defined( USE_POINTS_UV )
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
#endif`,iA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rA=`#if defined( USE_MORPHCOLORS )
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
#endif`,oA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lA=`#ifdef USE_MORPHTARGETS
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
#endif`,cA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mA=`#ifdef USE_NORMALMAP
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
#endif`,gA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_A=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,CA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DA=`float getShadowMask() {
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
}`,LA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UA=`#ifdef USE_SKINNING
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
#endif`,OA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FA=`#ifdef USE_SKINNING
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
#endif`,PA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,IA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,HA=`#ifdef USE_TRANSMISSION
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
#endif`,GA=`#ifdef USE_TRANSMISSION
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
#endif`,VA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qA=`uniform sampler2D t2D;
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
}`,YA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JA=`#include <common>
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
}`,$A=`#if DEPTH_PACKING == 3200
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
}`,e3=`#define DISTANCE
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
}`,t3=`#define DISTANCE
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
}`,n3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a3=`uniform float scale;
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
}`,s3=`uniform vec3 diffuse;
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
}`,r3=`#include <common>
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
}`,o3=`uniform vec3 diffuse;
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
}`,l3=`#define LAMBERT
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
}`,c3=`#define LAMBERT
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
}`,u3=`#define MATCAP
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
}`,f3=`#define MATCAP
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
}`,d3=`#define NORMAL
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
}`,h3=`#define NORMAL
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
}`,p3=`#define PHONG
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
}`,m3=`#define PHONG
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
}`,g3=`#define STANDARD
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
}`,_3=`#define STANDARD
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
}`,x3=`#define TOON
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
}`,v3=`#define TOON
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
}`,y3=`uniform float size;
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
}`,S3=`uniform vec3 diffuse;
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
}`,M3=`#include <common>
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
}`,b3=`uniform vec3 color;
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
}`,E3=`uniform float rotation;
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
}`,T3=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:q2,alphahash_pars_fragment:Y2,alphamap_fragment:Z2,alphamap_pars_fragment:K2,alphatest_fragment:Q2,alphatest_pars_fragment:J2,aomap_fragment:$2,aomap_pars_fragment:eT,batching_pars_vertex:tT,batching_vertex:nT,begin_vertex:iT,beginnormal_vertex:aT,bsdfs:sT,iridescence_fragment:rT,bumpmap_pars_fragment:oT,clipping_planes_fragment:lT,clipping_planes_pars_fragment:cT,clipping_planes_pars_vertex:uT,clipping_planes_vertex:fT,color_fragment:dT,color_pars_fragment:hT,color_pars_vertex:pT,color_vertex:mT,common:gT,defaultnormal_vertex:_T,displacementmap_pars_vertex:xT,displacementmap_vertex:vT,emissivemap_fragment:yT,emissivemap_pars_fragment:ST,colorspace_fragment:MT,colorspace_pars_fragment:bT,envmap_fragment:ET,envmap_common_pars_fragment:TT,envmap_pars_fragment:AT,envmap_pars_vertex:wT,envmap_physical_pars_fragment:IT,envmap_vertex:RT,fog_vertex:CT,fog_pars_vertex:NT,fog_fragment:DT,fog_pars_fragment:LT,gradientmap_pars_fragment:UT,lightmap_pars_fragment:OT,lights_lambert_fragment:FT,lights_lambert_pars_fragment:PT,lights_pars_begin:BT,lights_toon_fragment:zT,lights_toon_pars_fragment:HT,lights_phong_fragment:GT,lights_phong_pars_fragment:VT,lights_physical_fragment:kT,lights_physical_pars_fragment:WT,lights_fragment_begin:XT,lights_fragment_maps:jT,lights_fragment_end:qT,lightprobes_pars_fragment:YT,logdepthbuf_fragment:ZT,logdepthbuf_pars_fragment:KT,logdepthbuf_pars_vertex:QT,logdepthbuf_vertex:JT,map_fragment:$T,map_pars_fragment:eA,map_particle_fragment:tA,map_particle_pars_fragment:nA,metalnessmap_fragment:iA,metalnessmap_pars_fragment:aA,morphinstance_vertex:sA,morphcolor_vertex:rA,morphnormal_vertex:oA,morphtarget_pars_vertex:lA,morphtarget_vertex:cA,normal_fragment_begin:uA,normal_fragment_maps:fA,normal_pars_fragment:dA,normal_pars_vertex:hA,normal_vertex:pA,normalmap_pars_fragment:mA,clearcoat_normal_fragment_begin:gA,clearcoat_normal_fragment_maps:_A,clearcoat_pars_fragment:xA,iridescence_pars_fragment:vA,opaque_fragment:yA,packing:SA,premultiplied_alpha_fragment:MA,project_vertex:bA,dithering_fragment:EA,dithering_pars_fragment:TA,roughnessmap_fragment:AA,roughnessmap_pars_fragment:wA,shadowmap_pars_fragment:RA,shadowmap_pars_vertex:CA,shadowmap_vertex:NA,shadowmask_pars_fragment:DA,skinbase_vertex:LA,skinning_pars_vertex:UA,skinning_vertex:OA,skinnormal_vertex:FA,specularmap_fragment:PA,specularmap_pars_fragment:BA,tonemapping_fragment:IA,tonemapping_pars_fragment:zA,transmission_fragment:HA,transmission_pars_fragment:GA,uv_pars_fragment:VA,uv_pars_vertex:kA,uv_vertex:WA,worldpos_vertex:XA,background_vert:jA,background_frag:qA,backgroundCube_vert:YA,backgroundCube_frag:ZA,cube_vert:KA,cube_frag:QA,depth_vert:JA,depth_frag:$A,distance_vert:e3,distance_frag:t3,equirect_vert:n3,equirect_frag:i3,linedashed_vert:a3,linedashed_frag:s3,meshbasic_vert:r3,meshbasic_frag:o3,meshlambert_vert:l3,meshlambert_frag:c3,meshmatcap_vert:u3,meshmatcap_frag:f3,meshnormal_vert:d3,meshnormal_frag:h3,meshphong_vert:p3,meshphong_frag:m3,meshphysical_vert:g3,meshphysical_frag:_3,meshtoon_vert:x3,meshtoon_frag:v3,points_vert:y3,points_frag:S3,shadow_vert:M3,shadow_frag:b3,sprite_vert:E3,sprite_frag:T3};class _m extends ga{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new Dy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new pa(5,5,5),f=new cr({name:"CubemapFromEquirect",uniforms:bo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ci,blending:xo});f.uniforms.tEquirect.value=i;const d=new Gt(l,f),m=i.minFilter;return i.minFilter===yo&&(i.minFilter=li),new gm(1,10,this).update(t,d),i.minFilter=m,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const f=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,s,l);t.setRenderTarget(f)}}class zy{constructor(t,i){this._renderer=t,this._name=i,this._cubeCamera=new gm(1,10,null),this._boxMesh=new Gt(new pa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,i){let s;return t.mapping===Rs||t.mapping===or?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tv(this._name)),s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ev(this._name)),s=this._equirectMaterial),s.uniforms.envMap.value=t,this.render(i,0,s),i}render(t,i,s){const l=this._boxMesh,f=this._cubeCamera;l.material=s,f.renderTarget=t,f.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),f.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ev(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ef(o,t,i){return new _m(o,{minFilter:yo,generateMipmaps:t,type:xa,colorSpace:Zu,depthBuffer:i})}function To(o,t,i){return new cr({name:o,uniforms:t,vertexShader:St.cube_vert,fragmentShader:i,side:ci,blending:xo,depthTest:!1,depthWrite:!1})}function Ev(o){return To(o+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tv(o){return To(o+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const A3=256,Av=256,w3=512;class R3{constructor(t){this._cubeMapGenerator=new zy(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,i,s=null){const l=i*9-1,f=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,d=Math.min(Math.max(Ju(6/f),16),A3),m=Math.min(2*d,Av),h=2/m,p=2/d,_=Math.max(Math.sqrt(Math.max(f*f-p*p/3-h*h/6,0)),.25*p);s!==null&&s.width!==d&&(s.dispose(),s=null),s===null&&(s=ef(d,!1,!1),s.texture.minFilter=li);const g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=C3());const v=this._blurMaterial.uniforms;return v.envMap.value=g.texture,v.falloff.value=-.5/(_*_),v.level.value=Math.log2(g.width/m),v.sourceSize.value=m,v.radius.value=d>16?Math.ceil(4*_/h):0,this._cubeMapGenerator.render(s,0,this._blurMaterial),s}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const i=t.image,l=t.mapping===Rs||t.mapping===or?i[0].width||i[0].image.width:i.width/8,f=Math.min(Math.max(Ju(l),Av),w3);return this._sourceTarget!==null&&this._sourceTarget.width!==f&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ef(f,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function C3(){return To("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const ke={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},da={basic:{uniforms:Jn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Jn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Jn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Jn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Jn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new vt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Jn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Jn([ke.points,ke.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Jn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Jn([ke.common,ke.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Jn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Jn([ke.sprite,ke.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Jn([ke.common,ke.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Jn([ke.lights,ke.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};da.physical={uniforms:Jn([da.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const Lu={r:0,b:0,g:0},N3=new dn,Hy=new dt;Hy.set(-1,0,0,0,1,0,0,0,1);function D3(o,t,i,s,l,f){const d=new vt(0);let m=l===!0?0:1,h,p,_=null,g=0,v=null,b=new WeakMap,E=null;function C(B){let O=B.isScene===!0?B.background:null;if(O&&O.isTexture){const y=O.mapping;(y===Rs||y===or||y===Iu||y===zu)&&B.backgroundBlurriness>0&&O.isPMREMTexture===!1?O=S(B):O=t.get(O)}return O}function S(B){const O=B.background;let y=b.get(B);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},b.set(B,y));const N=B.backgroundBlurriness;if(y.texture!==O||y.version!==O.pmremVersion||y.blurriness!==N){const W=O.image;if(!(W&&(O.isCubeTexture===!0?W.length===6&&W.includes(void 0)===!1:W.height>0)))return null;E===null&&(E=new R3(o)),y.renderTarget=E.fromTexture(O,N,y.renderTarget),y.texture!==O&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),O.addEventListener("dispose",y.onTextureDispose),y.texture=O),y.version=O.pmremVersion,y.blurriness=N}return y.renderTarget.texture}function M(B){let O=!1;const y=C(B);y===null?I(d,m):y&&y.isColor&&(I(y,1),O=!0);const N=o.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,f):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||O)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function U(B,O){const y=C(O);y&&y.isCubeTexture?(p===void 0&&(p=new Gt(new pa(1,1,1),new cr({name:"BackgroundCubeMaterial",uniforms:bo(da.backgroundCube.uniforms),vertexShader:da.backgroundCube.vertexShader,fragmentShader:da.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(N,W,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=y,p.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(N3.makeRotationFromEuler(O.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Hy),p.material.toneMapped=Nt.getTransfer(y.colorSpace)!==qt,(_!==y||g!==y.version||v!==o.toneMapping)&&(p.material.needsUpdate=!0,_=y,g=y.version,v=o.toneMapping),p.layers.enableAll(),B.unshift(p,p.geometry,p.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Gt(new Vl(2,2),new cr({name:"BackgroundMaterial",uniforms:bo(da.background.uniforms),vertexShader:da.background.vertexShader,fragmentShader:da.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,h.material.toneMapped=Nt.getTransfer(y.colorSpace)!==qt,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(_!==y||g!==y.version||v!==o.toneMapping)&&(h.material.needsUpdate=!0,_=y,g=y.version,v=o.toneMapping),h.layers.enableAll(),B.unshift(h,h.geometry,h.material,0,0,null))}function I(B,O){B.getRGB(Lu,Oy(o)),i.buffers.color.setClear(Lu.r,Lu.g,Lu.b,O,f)}function F(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),b=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return d},setClearColor:function(B,O=1){d.set(B),m=O,I(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(B){m=B,I(d,m)},render:M,addToRenderList:U,dispose:F}}function L3(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=v(null);let f=l,d=!1;function m(q,J,L,V,Z){let Y=!1;const k=g(q,V,L,J);f!==k&&(f=k,p(f.object)),Y=b(q,V,L,Z),Y&&E(q,V,L,Z),Z!==null&&t.update(Z,o.ELEMENT_ARRAY_BUFFER),(Y||d)&&(d=!1,F(q,J,L,V),Z!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function h(){return o.createVertexArray()}function p(q){return o.bindVertexArray(q)}function _(q){return o.deleteVertexArray(q)}function g(q,J,L,V){const Z=V.wireframe===!0;let Y=s[J.id];Y===void 0&&(Y={},s[J.id]=Y);const k=q.isInstancedMesh===!0?q.id:0;let ee=Y[k];ee===void 0&&(ee={},Y[k]=ee);let $=ee[L.id];$===void 0&&($={},ee[L.id]=$);let re=$[Z];return re===void 0&&(re=v(h()),$[Z]=re),re}function v(q){const J=[],L=[],V=[];for(let Z=0;Z<i;Z++)J[Z]=0,L[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:L,attributeDivisors:V,object:q,attributes:{},index:null}}function b(q,J,L,V){const Z=f.attributes,Y=J.attributes;let k=0;const ee=L.getAttributes();for(const $ in ee)if(ee[$].location>=0){const Ae=Z[$];let Fe=Y[$];if(Fe===void 0&&($==="instanceMatrix"&&q.instanceMatrix&&(Fe=q.instanceMatrix),$==="instanceColor"&&q.instanceColor&&(Fe=q.instanceColor)),Ae===void 0||Ae.attribute!==Fe||Fe&&Ae.data!==Fe.data)return!0;k++}return f.attributesNum!==k||f.index!==V}function E(q,J,L,V){const Z={},Y=J.attributes;let k=0;const ee=L.getAttributes();for(const $ in ee)if(ee[$].location>=0){let Ae=Y[$];Ae===void 0&&($==="instanceMatrix"&&q.instanceMatrix&&(Ae=q.instanceMatrix),$==="instanceColor"&&q.instanceColor&&(Ae=q.instanceColor));const Fe={};Fe.attribute=Ae,Ae&&Ae.data&&(Fe.data=Ae.data),Z[$]=Fe,k++}f.attributes=Z,f.attributesNum=k,f.index=V}function C(){const q=f.newAttributes;for(let J=0,L=q.length;J<L;J++)q[J]=0}function S(q){M(q,0)}function M(q,J){const L=f.newAttributes,V=f.enabledAttributes,Z=f.attributeDivisors;L[q]=1,V[q]===0&&(o.enableVertexAttribArray(q),V[q]=1),Z[q]!==J&&(o.vertexAttribDivisor(q,J),Z[q]=J)}function U(){const q=f.newAttributes,J=f.enabledAttributes;for(let L=0,V=J.length;L<V;L++)J[L]!==q[L]&&(o.disableVertexAttribArray(L),J[L]=0)}function I(q,J,L,V,Z,Y,k){k===!0?o.vertexAttribIPointer(q,J,L,Z,Y):o.vertexAttribPointer(q,J,L,V,Z,Y)}function F(q,J,L,V){C();const Z=V.attributes,Y=L.getAttributes(),k=J.defaultAttributeValues;for(const ee in Y){const $=Y[ee];if($.location>=0){let re=Z[ee];if(re===void 0&&(ee==="instanceMatrix"&&q.instanceMatrix&&(re=q.instanceMatrix),ee==="instanceColor"&&q.instanceColor&&(re=q.instanceColor)),re!==void 0){const Ae=re.normalized,Fe=re.itemSize,it=t.get(re);if(it===void 0)continue;const D=it.buffer,ie=it.type,ve=it.bytesPerElement,be=ie===o.INT||ie===o.UNSIGNED_INT||re.gpuType===im;if(re.isInterleavedBufferAttribute){const Me=re.data,Ge=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,at=re.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Se=0;Se<$.locationSize;Se++)M($.location+Se,Me.meshPerAttribute);q.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Se=0;Se<$.locationSize;Se++)S($.location+Se);o.bindBuffer(o.ARRAY_BUFFER,D);for(let Se=0;Se<$.locationSize;Se++)I($.location+Se,Fe/$.locationSize,ie,Ae,Ge*ve,(at+Fe/$.locationSize*Se)*ve,be)}else{if(re.isInstancedBufferAttribute){for(let Me=0;Me<$.locationSize;Me++)M($.location+Me,re.meshPerAttribute);q.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Me=0;Me<$.locationSize;Me++)S($.location+Me);o.bindBuffer(o.ARRAY_BUFFER,D);for(let Me=0;Me<$.locationSize;Me++)I($.location+Me,Fe/$.locationSize,ie,Ae,Fe*ve,Fe/$.locationSize*Me*ve,be)}}else if(k!==void 0){const Ae=k[ee];if(Ae!==void 0)switch(Ae.length){case 2:o.vertexAttrib2fv($.location,Ae);break;case 3:o.vertexAttrib3fv($.location,Ae);break;case 4:o.vertexAttrib4fv($.location,Ae);break;default:o.vertexAttrib1fv($.location,Ae)}}}}U()}function B(){W();for(const q in s){const J=s[q];for(const L in J){const V=J[L];for(const Z in V){const Y=V[Z];for(const k in Y)_(Y[k].object),delete Y[k];delete V[Z]}}delete s[q]}}function O(q){if(s[q.id]===void 0)return;const J=s[q.id];for(const L in J){const V=J[L];for(const Z in V){const Y=V[Z];for(const k in Y)_(Y[k].object),delete Y[k];delete V[Z]}}delete s[q.id]}function y(q){for(const J in s){const L=s[J];for(const V in L){const Z=L[V];if(Z[q.id]===void 0)continue;const Y=Z[q.id];for(const k in Y)_(Y[k].object),delete Y[k];delete Z[q.id]}}}function N(q){for(const J in s){const L=s[J],V=q.isInstancedMesh===!0?q.id:0,Z=L[V];if(Z!==void 0){for(const Y in Z){const k=Z[Y];for(const ee in k)_(k[ee].object),delete k[ee];delete Z[Y]}delete L[V],Object.keys(L).length===0&&delete s[J]}}}function W(){H(),d=!0,f!==l&&(f=l,p(f.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:m,reset:W,resetDefaultState:H,dispose:B,releaseStatesOfGeometry:O,releaseStatesOfObject:N,releaseStatesOfProgram:y,initAttributes:C,enableAttribute:S,disableUnusedAttributes:U}}function U3(o,t,i){let s;function l(h){s=h}function f(h,p){o.drawArrays(s,h,p),i.update(p,s,1)}function d(h,p,_){_!==0&&(o.drawArraysInstanced(s,h,p,_),i.update(p,s,_))}function m(h,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,h,0,p,0,_);let v=0;for(let b=0;b<_;b++)v+=p[b];i.update(v,s,1)}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=m}function O3(o,t,i,s){let l;function f(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(y){return!(y!==ma&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function m(y){const N=y===xa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==bi&&y!==Zi&&!N&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function h(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=h(p);_!==p&&(ut("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),v=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const b=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),F=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),B=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:h,textureFormatReadable:d,textureTypeReadable:m,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:b,maxVertexTextures:E,maxTextureSize:C,maxCubemapSize:S,maxAttributes:M,maxVertexUniforms:U,maxVaryings:I,maxFragmentUniforms:F,maxSamples:B,samples:O}}function F3(o){const t=this;let i=null,s=0,l=!1,f=!1;const d=new za,m=new dt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const b=g.length!==0||v||s!==0||l;return l=v,s=g.length,b},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(g,v){i=_(g,v,0)},this.setState=function(g,v,b){const E=g.clippingPlanes,C=g.clipIntersection,S=g.clipShadows,M=o.get(g);if(!l||E===null||E.length===0||f&&!S)f?_(null):p();else{const U=f?0:s,I=U*4;let F=M.clippingState||null;h.value=F,F=_(E,v,I,b);for(let B=0;B!==I;++B)F[B]=i[B];M.clippingState=F,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=U}};function p(){h.value!==i&&(h.value=i,h.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function _(g,v,b,E){const C=g!==null?g.length:0;let S=null;if(C!==0){if(S=h.value,E!==!0||S===null){const M=b+C*4,U=v.matrixWorldInverse;m.getNormalMatrix(U),(S===null||S.length<M)&&(S=new Float32Array(M));for(let I=0,F=b;I!==C;++I,F+=4)d.copy(g[I]).applyMatrix4(U,m),d.normal.toArray(S,F),S[F+3]=d.constant}h.value=S,h.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,S}}const wv=256,P3=3,B3=20,Gy=256,Vy=16,I3=3,z3=new ae,H3=new vt;class tf{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zy(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,f={}){const{size:d=256,position:m=z3}=f,h=this._renderer;this._setSize(d);const p=this._allocateTarget(),_=this._getSourceTarget(!0);i>0&&(_.texture.mipmapsAutoUpdate=!1);const g=h.autoClear,v=h.autoClearColor,b=h.autoClearDepth,E=h.autoClearStencil,C=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,C===null&&(t.background=h.getClearColor(H3));const S=new gm(s,l,_);return S.position.copy(m),S.update(h,t),h.autoClear=g,h.autoClearColor=v,h.autoClearDepth=b,h.autoClearStencil=E,t.background=C,i>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(wv,Ju(t))}_fromTexture(t,i){t.mapping===Rs||t.mapping===or?this._setSize(t.image.length===0?wv:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=ef(t,!1,!1),s=Math.log2(t)-P3;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=ef(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=G3(),this._integrationMaterial=V3());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/Vy);for(let d=0;d<=s;d++){const m=tf.lodToRoughness(d,s);if(d>s-I3)f.roughness.value=m,this._cubeMapGenerator.render(t,d,this._integrationMaterial);else{const h=m>0?Math.log2(i)+.5*Math.log2(6/(Gy*Math.pow(m,4)))+.5:0;l.roughness.value=m,l.lodBias.value=h,this._cubeMapGenerator.render(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=k3());const s=this._blurMaterial,l=s.uniforms,f=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=f.texture,this._cubeMapGenerator.render(t,0,s),l.envMap.value=t.texture,this._cubeMapGenerator.render(f,0,s)}}function G3(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gy}u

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
	`)}function V3(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vy}},`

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
	`)}function k3(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B3}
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
	`)}function W3(o){let t=new WeakMap,i=new WeakMap,s=null;function l(v,b=!1){return v==null?null:b?d(v):f(v)}function f(v){if(v&&v.isTexture){const b=v.mapping;if(b===Iu||b===zu)if(t.has(v)){const E=t.get(v).texture;return m(E,v.mapping)}else{const E=v.image;if(E&&E.height>0){const C=new _m(E.height);return C.fromEquirectangularTexture(o,v),t.set(v,C),v.addEventListener("dispose",p),m(C.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const b=v.mapping,E=b===Iu||b===zu,C=b===Rs||b===or;if(E||C){let S=i.get(v);const M=S!==void 0?S.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==M)return s===null&&(s=new tf(o)),S=E?s.fromEquirectangular(v,S):s.fromCubemap(v,S),S.texture.pmremVersion=v.pmremVersion,i.set(v,S),S.texture;if(S!==void 0)return S.texture;{const U=v.image;return E&&U&&U.height>0||C&&U&&h(U)?(s===null&&(s=new tf(o)),S=E?s.fromEquirectangular(v):s.fromCubemap(v),S.texture.pmremVersion=v.pmremVersion,i.set(v,S),v.addEventListener("dispose",_),S.texture):null}}}return v}function m(v,b){return b===Iu?v.mapping=Rs:b===zu&&(v.mapping=or),v}function h(v){let b=0;const E=6;for(let C=0;C<E;C++)v[C]!==void 0&&b++;return b===E}function p(v){const b=v.target;b.removeEventListener("dispose",p);const E=t.get(b);E!==void 0&&(t.delete(b),E.dispose())}function _(v){const b=v.target;b.removeEventListener("dispose",_);const E=i.get(b);E!==void 0&&(i.delete(b),E.dispose())}function g(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function X3(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Qi("WebGLRenderer: "+s+" extension not supported."),l}}}function j3(o,t,i,s){const l={},f=new WeakMap,d=new FinalizationRegistry(E=>delete l[E]);function m(E){h(E.target)}function h(E){E.index!==null&&t.remove(E.index);for(const S in E.attributes)t.remove(E.attributes[S]);E.removeEventListener("dispose",m),delete l[E.id],d.unregister(E);const C=f.get(E);C&&(t.remove(C),f.delete(E)),s.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,i.memory.geometries--}function p(E,C){return l[C.id]!==void 0||(C.addEventListener("dispose",m),l[C.id]=new WeakRef(C),d.register(C,C.id,C),i.memory.geometries++),C}function _(E){const C=E.attributes;for(const S in C)t.update(C[S],o.ARRAY_BUFFER)}function g(E){const C=E.index,S=E.attributes.position;let M=0;if(S===void 0)return;const U=C!==null?C.count:S.count-1,I=S.count>=65535?Cy:Ry,F=new I(Math.ceil(U/3)*6,1),B=F.array;if(C!==null){const y=C.array;M=C.version;for(let N=0,W=0;N<U;N+=3){const H=y[N+0],q=y[N+1],J=y[N+2];B[W++]=H,B[W++]=q,B[W++]=q,B[W++]=J,B[W++]=J,B[W++]=H}}else{M=S.version;for(let y=0,N=0;y<U;y+=3){const W=y+0,H=y+1,q=y+2;B[N++]=W,B[N++]=H,B[N++]=H,B[N++]=q,B[N++]=q,B[N++]=W}}F.version=M;const O=f.get(E);O&&t.remove(O),f.set(E,F)}function v(E){const C=f.get(E);if(C){const S=E.index;S!==null&&C.version<S.version&&g(E)}else g(E);return f.get(E)}function b(){for(const E in l){const C=l[E].deref();C!==void 0&&h(C)}}return{get:p,update:_,getWireframeAttribute:v,dispose:b}}function q3(o,t,i){let s;function l(g){s=g}let f,d;function m(g){f=g.type,d=g.bytesPerElement}function h(g,v){o.drawElements(s,v,f,g*d),i.update(v,s,1)}function p(g,v,b){b!==0&&(o.drawElementsInstanced(s,v,f,g*d,b),i.update(v,s,b))}function _(g,v,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,f,g,0,b);let C=0;for(let S=0;S<b;S++)C+=v[S];i.update(C,s,1)}this.setMode=l,this.setIndex=m,this.render=h,this.renderInstances=p,this.renderMultiDraw=_}function Y3(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,m){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=m*(f/3);break;case o.LINES:i.lines+=m*(f/2);break;case o.LINE_STRIP:i.lines+=m*(f-1);break;case o.LINE_LOOP:i.lines+=m*f;break;case o.POINTS:i.points+=m*f;break;default:Bt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function Z3(o,t,i){const s=new WeakMap,l=new sn;function f(d,m,h){const p=d.morphTargetInfluences,_=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,g=_!==void 0?_.length:0;let v=s.get(m);if(v===void 0||v.count!==g){let H=function(){N.dispose(),s.delete(m),m.removeEventListener("dispose",H)};var b=H;v!==void 0&&v.texture.dispose();const E=m.morphAttributes.position!==void 0,C=m.morphAttributes.normal!==void 0,S=m.morphAttributes.color!==void 0,M=m.morphAttributes.position||[],U=m.morphAttributes.normal||[],I=m.morphAttributes.color||[];let F=0;E===!0&&(F=1),C===!0&&(F=2),S===!0&&(F=3);let B=m.attributes.position.count*F,O=1;B>t.maxTextureSize&&(O=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);const y=new Float32Array(B*O*4*g),N=new Ty(y,B,O,g);N.type=Zi,N.needsUpdate=!0;const W=F*4;for(let q=0;q<g;q++){const J=M[q],L=U[q],V=I[q],Z=B*O*4*q;for(let Y=0;Y<J.count;Y++){const k=Y*W;E===!0&&(l.fromBufferAttribute(J,Y),y[Z+k+0]=l.x,y[Z+k+1]=l.y,y[Z+k+2]=l.z,y[Z+k+3]=0),C===!0&&(l.fromBufferAttribute(L,Y),y[Z+k+4]=l.x,y[Z+k+5]=l.y,y[Z+k+6]=l.z,y[Z+k+7]=0),S===!0&&(l.fromBufferAttribute(V,Y),y[Z+k+8]=l.x,y[Z+k+9]=l.y,y[Z+k+10]=l.z,y[Z+k+11]=V.itemSize===4?l.w:1)}}v={count:g,texture:N,size:new ot(B,O)},s.set(m,v),m.addEventListener("dispose",H)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)h.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let E=0;for(let S=0;S<p.length;S++)E+=p[S];const C=m.morphTargetsRelative?1:1-E;h.getUniforms().setValue(o,"morphTargetBaseInfluence",C),h.getUniforms().setValue(o,"morphTargetInfluences",p)}h.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),h.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function K3(o,t,i,s,l){let f=new WeakMap;function d(p){const _=l.render.frame,g=p.geometry,v=t.get(p,g);if(f.get(v)!==_&&(t.update(v),f.set(v,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),f.get(p)!==_&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),f.set(p,_))),p.isSkinnedMesh){const b=p.skeleton;f.get(b)!==_&&(b.update(),f.set(b,_))}return v}function m(){f=new WeakMap}function h(p){const _=p.target;_.removeEventListener("dispose",h),s.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:d,dispose:m}}const Q3={[sy]:"LINEAR_TONE_MAPPING",[ry]:"REINHARD_TONE_MAPPING",[oy]:"CINEON_TONE_MAPPING",[nm]:"ACES_FILMIC_TONE_MAPPING",[cy]:"AGX_TONE_MAPPING",[uy]:"NEUTRAL_TONE_MAPPING",[ly]:"CUSTOM_TONE_MAPPING"};function J3(o,t,i,s,l,f){const d=new ga(t,i,{type:o,depthBuffer:l,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let m=null,h=null,p=null;const _=new ui;_.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new tn([0,2,0,0,2,0],2));const g=new F2({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Gt(_,g),b=new By(-1,1,1,-1,0,1);let E=null,C=null,S=!1,M,U=null,I=[],F=!1,B=performance.now();this.setSize=function(O,y){d.setSize(O,y),m!==null&&m.setSize(O,y),h!==null&&h.setSize(O,y);for(let N=0;N<I.length;N++){const W=I[N];W.setSize&&W.setSize(O,y)}},this.setEffects=function(O){I=O,F=I.length>0&&I[0].isRenderPass===!0;const y=d.width,N=d.height;I.length>0&&m===null&&(m=new ga(y,N,{type:xa,depthBuffer:!1,stencilBuffer:!1}),h=new ga(y,N,{type:xa,depthBuffer:!1,stencilBuffer:!1}));const W=l===!0&&I.some(H=>H.needsDepthTexture===!0);W!==(d.depthTexture!==null)&&(W===!0&&p===null&&(p=new Mo(y,N),f===!0&&(p.format=Ha,p.type=So)),d.dispose(),d.depthTexture=W?p:null,d.resolveDepthBuffer=W,d.storeMultisampledDepthBuffer=W);for(let H=0;H<I.length;H++){const q=I[H];q.setSize&&q.setSize(y,N),W&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(p)}},this.begin=function(O,y){if(S||O.toneMapping===Va&&I.length===0)return!1;if(U=y,y!==null){const N=y.width,W=y.height;(d.width!==N||d.height!==W)&&this.setSize(N,W)}return F===!1&&O.setRenderTarget(d),M=O.toneMapping,O.toneMapping=Va,!0},this.hasRenderPass=function(){return F},this.end=function(O){O.toneMapping=M,S=!0;const y=performance.now(),N=(y-B)/1e3;B=y;let W=d,H=m;for(let q=0;q<I.length;q++){const J=I[q];J.enabled!==!1&&(J.render(O,H,W,N),J.needsSwap!==!1&&(W=H,H=H===m?h:m))}if(E!==O.outputColorSpace||C!==O.toneMapping){E=O.outputColorSpace,C=O.toneMapping,g.defines={},Nt.getTransfer(E)===qt&&(g.defines.SRGB_TRANSFER="");const q=Q3[C];q&&(g.defines[q]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=W.texture,O.setRenderTarget(U),O.render(v,b),U=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){d.dispose(),m!==null&&m.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),_.dispose(),g.dispose()}}const ky=new qn,Wy=new Mo(1,1),Xy=new Ly(1),jy=new Ty,qy=new d2,Yy=new Dy,Rv=[],Cv=[],Nv=new Float32Array(16),Dv=new Float32Array(9),Lv=new Float32Array(4);function Ao(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let f=Rv[l];if(f===void 0&&(f=new Float32Array(l),Rv[l]=f),t!==0){s.toArray(f,0);for(let d=1,m=0;d!==t;++d)m+=i,o[d].toArray(f,m)}return f}function wn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Rn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function af(o,t){let i=Cv[t];i===void 0&&(i=new Int32Array(t),Cv[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function $3(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function ew(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(wn(i,t))return;o.uniform2fv(this.addr,t),Rn(i,t)}}function tw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(wn(i,t))return;o.uniform3fv(this.addr,t),Rn(i,t)}}function nw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(wn(i,t))return;o.uniform4fv(this.addr,t),Rn(i,t)}}function iw(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(wn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Rn(i,t)}else{if(wn(i,s))return;Lv.set(s),o.uniformMatrix2fv(this.addr,!1,Lv),Rn(i,s)}}function aw(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(wn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Rn(i,t)}else{if(wn(i,s))return;Dv.set(s),o.uniformMatrix3fv(this.addr,!1,Dv),Rn(i,s)}}function sw(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(wn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Rn(i,t)}else{if(wn(i,s))return;Nv.set(s),o.uniformMatrix4fv(this.addr,!1,Nv),Rn(i,s)}}function rw(o,t){const i=this.cache;t=Number(t),i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function ow(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(wn(i,t))return;o.uniform2iv(this.addr,t),Rn(i,t)}}function lw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(wn(i,t))return;o.uniform3iv(this.addr,t),Rn(i,t)}}function cw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(wn(i,t))return;o.uniform4iv(this.addr,t),Rn(i,t)}}function uw(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function fw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(wn(i,t))return;o.uniform2uiv(this.addr,t),Rn(i,t)}}function dw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(wn(i,t))return;o.uniform3uiv(this.addr,t),Rn(i,t)}}function hw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(wn(i,t))return;o.uniform4uiv(this.addr,t),Rn(i,t)}}function sf(o){return o.version===0&&(o.compareFunction=Sy,o.needsUpdate=!0),o}function pw(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?f=sf(Wy):f=ky,i.setTexture2D(t||f,l)}function mw(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||qy,l)}function gw(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=sf(Xy):f=Yy,i.setTextureCube(t||f,l)}function _w(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||jy,l)}function xw(o){switch(o){case 5126:return $3;case 35664:return ew;case 35665:return tw;case 35666:return nw;case 35674:return iw;case 35675:return aw;case 35676:return sw;case 5124:case 35670:return rw;case 35667:case 35671:return ow;case 35668:case 35672:return lw;case 35669:case 35673:return cw;case 5125:return uw;case 36294:return fw;case 36295:return dw;case 36296:return hw;case 35678:case 36198:case 36298:case 36306:case 35682:return pw;case 35679:case 36299:case 36307:return mw;case 35680:case 36300:case 36308:case 36293:return gw;case 36289:case 36303:case 36311:case 36292:return _w}}function vw(o,t){o.uniform1fv(this.addr,t)}function yw(o,t){const i=Ao(t,this.size,2);o.uniform2fv(this.addr,i)}function Sw(o,t){const i=Ao(t,this.size,3);o.uniform3fv(this.addr,i)}function Mw(o,t){const i=Ao(t,this.size,4);o.uniform4fv(this.addr,i)}function bw(o,t){const i=Ao(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function Ew(o,t){const i=Ao(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Tw(o,t){const i=Ao(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Aw(o,t){o.uniform1iv(this.addr,t)}function ww(o,t){o.uniform2iv(this.addr,t)}function Rw(o,t){o.uniform3iv(this.addr,t)}function Cw(o,t){o.uniform4iv(this.addr,t)}function Nw(o,t){o.uniform1uiv(this.addr,t)}function Dw(o,t){o.uniform2uiv(this.addr,t)}function Lw(o,t){o.uniform3uiv(this.addr,t)}function Uw(o,t){o.uniform4uiv(this.addr,t)}function Ow(o,t,i){const s=this.cache,l=t.length,f=af(i,l);wn(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=sf(Wy):d=ky;for(let m=0;m!==l;++m)i.setTexture2D(t[m]||d,f[m])}function Fw(o,t,i){const s=this.cache,l=t.length,f=af(i,l);wn(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||qy,f[d])}function Pw(o,t,i){const s=this.cache,l=t.length,f=af(i,l);wn(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=sf(Xy):d=Yy;for(let m=0;m!==l;++m)i.setTextureCube(t[m]||d,f[m])}function Bw(o,t,i){const s=this.cache,l=t.length,f=af(i,l);wn(s,f)||(o.uniform1iv(this.addr,f),Rn(s,f));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||jy,f[d])}function Iw(o){switch(o){case 5126:return vw;case 35664:return yw;case 35665:return Sw;case 35666:return Mw;case 35674:return bw;case 35675:return Ew;case 35676:return Tw;case 5124:case 35670:return Aw;case 35667:case 35671:return ww;case 35668:case 35672:return Rw;case 35669:case 35673:return Cw;case 5125:return Nw;case 36294:return Dw;case 36295:return Lw;case 36296:return Uw;case 35678:case 36198:case 36298:case 36306:case 35682:return Ow;case 35679:case 36299:case 36307:return Fw;case 35680:case 36300:case 36308:case 36293:return Pw;case 36289:case 36303:case 36311:case 36292:return Bw}}class zw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=xw(i.type)}}class Hw{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Iw(i.type)}}class Gw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const m=l[f];m.setValue(t,i[m.id],s)}}}const lp=/(\w+)(\])?(\[|\.)?/g;function Uv(o,t){o.seq.push(t),o.map[t.id]=t}function Vw(o,t,i){const s=o.name,l=s.length;for(lp.lastIndex=0;;){const f=lp.exec(s),d=lp.lastIndex;let m=f[1];const h=f[2]==="]",p=f[3];if(h&&(m=m|0),p===void 0||p==="["&&d+2===l){Uv(i,p===void 0?new zw(m,o,t):new Hw(m,o,t));break}else{let g=i.map[m];g===void 0&&(g=new Gw(m),Uv(i,g)),i=g}}}class Xu{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const m=t.getActiveUniform(i,d),h=t.getUniformLocation(i,m.name);Vw(m,h,this)}const l=[],f=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):f.push(d);l.length>0&&(this.seq=l.concat(f))}setValue(t,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let f=0,d=i.length;f!==d;++f){const m=i[f],h=s[m.id];h.needsUpdate!==!1&&m.setValue(t,h.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,f=t.length;l!==f;++l){const d=t[l];d.id in i&&s.push(d)}return s}}function Ov(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const kw=37297;let Ww=0;function Xw(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),f=Math.min(t+6,i.length);for(let d=l;d<f;d++){const m=d+1;s.push(`${m===t?">":" "} ${m}: ${i[d]}`)}return s.join(`
`)}const Fv=new dt;function jw(o){Nt._getMatrix(Fv,Nt.workingColorSpace,o);const t=`mat3( ${Fv.elements.map(i=>i.toFixed(4))} )`;switch(Nt.getTransfer(o)){case Ku:return[t,"LinearTransferOETF"];case qt:return[t,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Pv(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),f=(o.getShaderInfoLog(t)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const m=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+Xw(o.getShaderSource(t),m)}else return f}function qw(o,t){const i=jw(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Yw={[sy]:"Linear",[ry]:"Reinhard",[oy]:"Cineon",[nm]:"ACESFilmic",[cy]:"AgX",[uy]:"Neutral",[ly]:"Custom"};function Zw(o,t){const i=Yw[t];return i===void 0?(ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Uu=new ae;function Kw(){Nt.getLuminanceCoefficients(Uu);const o=Uu.x.toFixed(4),t=Uu.y.toFixed(4),i=Uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qw(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)}function Jw(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function $w(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(t,l),d=f.name;let m=1;f.type===o.FLOAT_MAT2&&(m=2),f.type===o.FLOAT_MAT3&&(m=3),f.type===o.FLOAT_MAT4&&(m=4),i[d]={type:f.type,location:o.getAttribLocation(t,d),locationSize:m}}return i}function Cl(o){return o!==""}function Bv(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Iv(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const eR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jp(o){return o.replace(eR,tR)}function tR(o,t){const i=St[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jp(i)}const nR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zv(o){return o.replace(nR,iR)}function iR(o,t,i,s){let l="";for(let f=parseInt(t);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Hv(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const aR={[Bu]:"SHADOWMAP_TYPE_PCF",[wl]:"SHADOWMAP_TYPE_VSM"};function sR(o){return aR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const rR={[or]:"ENVMAP_MODE_REFRACTION"};function oR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":rR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const lR={[ay]:"ENVMAP_BLENDING_MULTIPLY",[NE]:"ENVMAP_BLENDING_MIX",[DE]:"ENVMAP_BLENDING_ADD"};function cR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":lR[o.combine]||"ENVMAP_BLENDING_NONE"}function uR(o,t,i,s){const l=o.getContext(),f=i.defines;let d=i.vertexShader,m=i.fragmentShader;const h=sR(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=oR(i),g=cR(i),v=Qw(i),b=Jw(f),E=l.createProgram();let C,S,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(C=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Cl).join(`
`),C.length>0&&(C+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Cl).join(`
`),S.length>0&&(S+=`
`)):(C=[Hv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+h:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),S=[Hv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+h:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Va?"#define TONE_MAPPING":"",i.toneMapping!==Va?St.tonemapping_pars_fragment:"",i.toneMapping!==Va?Zw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,qw("linearToOutputTexel",i.outputColorSpace),Kw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Cl).join(`
`)),d=Jp(d),d=Bv(d,i),d=Iv(d,i),m=Jp(m),m=Bv(m,i),m=Iv(m,i),d=zv(d),m=zv(m),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,C=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,S=["#define varying in",i.glslVersion===Zx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Zx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const U=M+C+d,I=M+S+m,F=Ov(l,l.VERTEX_SHADER,U),B=Ov(l,l.FRAGMENT_SHADER,I);l.attachShader(E,F),l.attachShader(E,B),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function O(H){if(o.debug.checkShaderErrors){const q=l.getProgramInfoLog(E)||"",J=l.getShaderInfoLog(F)||"",L=l.getShaderInfoLog(B)||"",V=q.trim(),Z=J.trim(),Y=L.trim();let k=!0,ee=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,E,F,B);else{const $=Pv(l,F,"vertex"),re=Pv(l,B,"fragment");Bt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+V+`
`+$+`
`+re)}else V!==""?ut("WebGLProgram: Program Info Log:",V):(Z===""||Y==="")&&(ee=!1);ee&&(H.diagnostics={runnable:k,programLog:V,vertexShader:{log:Z,prefix:C},fragmentShader:{log:Y,prefix:S}})}l.deleteShader(F),l.deleteShader(B),y=new Xu(l,E),N=$w(l,E)}let y;this.getUniforms=function(){return y===void 0&&O(this),y};let N;this.getAttributes=function(){return N===void 0&&O(this),N};let W=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=l.getProgramParameter(E,kw)),W},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Ww++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=F,this.fragmentShader=B,this}let fR=0;class dR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new hR(t),i.set(t,s)),s}}class hR{constructor(t){this.id=fR++,this.code=t,this.usedTimes=0}}function pR(o){return o===lr||o===qu||o===Yu}function mR(o,t,i,s,l,f){const d=new Ay,m=new dR,h=new Set,p=[],_=new Map,g=s.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return h.add(y),y===0?"uv":`uv${y}`}function E(y,N,W,H,q,J){const L=H.fog,V=q.geometry,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?H.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||Z,Y),ee=v[y.type];let $=s.precision;y.precision!==null&&($=s.getMaxPrecision(y.precision),$!==y.precision&&ut("WebGLProgram.getParameters:",y.precision,"not supported, using",$,"instead."));const re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ae=re!==void 0?re.length:0;let Fe=0;V.morphAttributes.position!==void 0&&(Fe=1),V.morphAttributes.normal!==void 0&&(Fe=2),V.morphAttributes.color!==void 0&&(Fe=3);let it,D,ie,ve;if(ee){const He=da[ee];it=He.vertexShader,D=He.fragmentShader}else{it=y.vertexShader,D=y.fragmentShader;const He=m.getVertexShaderStage(y),mt=m.getFragmentShaderStage(y);m.update(y,He,mt),ie=He.id,ve=mt.id}const be=o.getRenderTarget(),Me=o.state.buffers.depth.getReversed(),Ge=q.isInstancedMesh===!0,at=q.isBatchedMesh===!0,Se=!!y.map,Ve=!!y.matcap,Dt=!!k,yt=Dt&&k.isPMREMTexture===!0,rn=!!y.aoMap,Ot=!!y.lightMap,zt=!!y.bumpMap&&y.wireframe===!1,st=!!y.normalMap,hn=!!y.displacementMap,ln=!!y.emissiveMap,pn=!!y.metalnessMap,Un=!!y.roughnessMap,On=y.anisotropy>0,K=y.clearcoat>0,Vn=y.diffuseRoughness>0,Vt=y.dispersion>0,Yt=y.retroreflectivity>0,Le=y.iridescence>0,Zt=y.sheen>0,nt=y.transmission>0,lt=On&&!!y.anisotropyMap,P=K&&!!y.clearcoatMap,w=K&&!!y.clearcoatNormalMap,oe=K&&!!y.clearcoatRoughnessMap,Ee=Vn&&!!y.diffuseRoughnessMap,_e=Le&&!!y.iridescenceMap,Ce=Le&&!!y.iridescenceThicknessMap,Ue=Zt&&!!y.sheenColorMap,he=Zt&&!!y.sheenRoughnessMap,me=!!y.specularMap,Ne=!!y.specularColorMap,je=!!y.specularIntensityMap,G=nt&&!!y.transmissionMap,pe=nt&&!!y.thicknessMap,Te=!!y.gradientMap,we=!!y.alphaMap,Pe=y.alphaTest>0,Oe=!!y.alphaHash,Ze=!!y.extensions;let ye=Va;y.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ye=o.toneMapping);const $e=yt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ke={shaderID:ee,shaderType:y.type,shaderName:y.name,vertexShader:it,fragmentShader:D,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:ve,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:$,batching:at,batchingColor:at&&q._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&q.instanceColor!==null,instancingMorph:Ge&&q.morphTexture!==null,outputColorSpace:be===null?o.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Se,matcap:Ve,envMap:Dt,envMapMode:Dt&&k.mapping,envMapPMREM:yt,envMapMaxLod:yt?$e.length-1:null,envMapSize:yt?$e[0].width:null,aoMap:rn,lightMap:Ot,bumpMap:zt,normalMap:st,displacementMap:hn,emissiveMap:ln,normalMapObjectSpace:st&&y.normalMapType===OE,normalMapTangentSpace:st&&y.normalMapType===Kp,packedNormalMap:st&&y.normalMapType===Kp&&pR(y.normalMap.format),metalnessMap:pn,roughnessMap:Un,anisotropy:On,anisotropyMap:lt,clearcoat:K,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:oe,diffuseRoughness:Vn,diffuseRoughnessMap:Ee,dispersion:Vt,retroreflection:Yt,iridescence:Le,iridescenceMap:_e,iridescenceThicknessMap:Ce,sheen:Zt,sheenColorMap:Ue,sheenRoughnessMap:he,specularMap:me,specularColorMap:Ne,specularIntensityMap:je,transmission:nt,transmissionMap:G,thicknessMap:pe,gradientMap:Te,opaque:y.transparent===!1&&y.blending===Nl&&y.alphaToCoverage===!1,alphaMap:we,alphaTest:Pe,alphaHash:Oe,combine:y.combine,mapUv:Se&&b(y.map.channel),aoMapUv:rn&&b(y.aoMap.channel),lightMapUv:Ot&&b(y.lightMap.channel),bumpMapUv:zt&&b(y.bumpMap.channel),normalMapUv:st&&b(y.normalMap.channel),displacementMapUv:hn&&b(y.displacementMap.channel),emissiveMapUv:ln&&b(y.emissiveMap.channel),metalnessMapUv:pn&&b(y.metalnessMap.channel),roughnessMapUv:Un&&b(y.roughnessMap.channel),anisotropyMapUv:lt&&b(y.anisotropyMap.channel),clearcoatMapUv:P&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&b(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&b(y.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:he&&b(y.sheenRoughnessMap.channel),specularMapUv:me&&b(y.specularMap.channel),specularColorMapUv:Ne&&b(y.specularColorMap.channel),specularIntensityMapUv:je&&b(y.specularIntensityMap.channel),transmissionMapUv:G&&b(y.transmissionMap.channel),thicknessMapUv:pe&&b(y.thicknessMap.channel),alphaMapUv:we&&b(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(st||On),vertexNormals:!!V.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!V.attributes.uv&&(Se||we),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||V.attributes.normal===void 0&&st===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Me,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Fe,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(He=>He.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&W.length>0,shadowMapType:o.shadowMap.type,toneMapping:ye,decodeVideoTexture:Se&&y.map.isVideoTexture===!0&&Nt.getTransfer(y.map.colorSpace)===qt,decodeVideoTextureEmissive:ln&&y.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(y.emissiveMap.colorSpace)===qt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===oi,flipSided:y.side===ci,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ze&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&y.extensions.multiDraw===!0||at)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ke.vertexUv1s=h.has(1),Ke.vertexUv2s=h.has(2),Ke.vertexUv3s=h.has(3),h.clear(),Ke}function C(y){const N=[];if(y.shaderID?N.push(y.shaderID):(N.push(y.customVertexShaderID),N.push(y.customFragmentShaderID)),y.defines!==void 0)for(const W in y.defines)N.push(W),N.push(y.defines[W]);return y.isRawShaderMaterial===!1&&(S(N,y),M(N,y)),N.push(y.customProgramCacheKey),N.join()}function S(y,N){y.push(N.precision),y.push(N.outputColorSpace),y.push(N.envMapMode),y.push(N.envMapPMREM),y.push(N.envMapMaxLod),y.push(N.envMapSize),y.push(N.mapUv),y.push(N.alphaMapUv),y.push(N.lightMapUv),y.push(N.aoMapUv),y.push(N.bumpMapUv),y.push(N.normalMapUv),y.push(N.displacementMapUv),y.push(N.emissiveMapUv),y.push(N.metalnessMapUv),y.push(N.roughnessMapUv),y.push(N.anisotropyMapUv),y.push(N.clearcoatMapUv),y.push(N.clearcoatNormalMapUv),y.push(N.clearcoatRoughnessMapUv),y.push(N.diffuseRoughnessMapUv),y.push(N.iridescenceMapUv),y.push(N.iridescenceThicknessMapUv),y.push(N.sheenColorMapUv),y.push(N.sheenRoughnessMapUv),y.push(N.specularMapUv),y.push(N.specularColorMapUv),y.push(N.specularIntensityMapUv),y.push(N.transmissionMapUv),y.push(N.thicknessMapUv),y.push(N.combine),y.push(N.fogExp2),y.push(N.sizeAttenuation),y.push(N.morphTargetsCount),y.push(N.numSunLights),y.push(N.numDirLights),y.push(N.numPointLights),y.push(N.numSpotLights),y.push(N.numSpotLightMaps),y.push(N.numHemiLights),y.push(N.numRectAreaLights),y.push(N.numSunLightShadows),y.push(N.numDirLightShadows),y.push(N.numPointLightShadows),y.push(N.numSpotLightShadows),y.push(N.numSpotLightShadowsWithMaps),y.push(N.numLightProbeGrids),y.push(N.shadowMapType),y.push(N.toneMapping),y.push(N.numClippingPlanes),y.push(N.numClipIntersection),y.push(N.depthPacking)}function M(y,N){d.disableAll(),N.instancing&&d.enable(0),N.instancingColor&&d.enable(1),N.instancingMorph&&d.enable(2),N.matcap&&d.enable(3),N.envMap&&d.enable(4),N.normalMapObjectSpace&&d.enable(5),N.normalMapTangentSpace&&d.enable(6),N.clearcoat&&d.enable(7),N.iridescence&&d.enable(8),N.alphaTest&&d.enable(9),N.vertexColors&&d.enable(10),N.vertexAlphas&&d.enable(11),N.vertexUv1s&&d.enable(12),N.vertexUv2s&&d.enable(13),N.vertexUv3s&&d.enable(14),N.vertexTangents&&d.enable(15),N.anisotropy&&d.enable(16),N.alphaHash&&d.enable(17),N.batching&&d.enable(18),N.dispersion&&d.enable(19),N.retroreflection&&d.enable(24),N.diffuseRoughness&&d.enable(25),N.batchingColor&&d.enable(20),N.gradientMap&&d.enable(21),N.packedNormalMap&&d.enable(22),N.vertexNormals&&d.enable(23),y.push(d.mask),d.disableAll(),N.fog&&d.enable(0),N.useFog&&d.enable(1),N.flatShading&&d.enable(2),N.logarithmicDepthBuffer&&d.enable(3),N.reversedDepthBuffer&&d.enable(4),N.skinning&&d.enable(5),N.morphTargets&&d.enable(6),N.morphNormals&&d.enable(7),N.morphColors&&d.enable(8),N.premultipliedAlpha&&d.enable(9),N.shadowMapEnabled&&d.enable(10),N.doubleSided&&d.enable(11),N.flipSided&&d.enable(12),N.useDepthPacking&&d.enable(13),N.dithering&&d.enable(14),N.transmission&&d.enable(15),N.sheen&&d.enable(16),N.opaque&&d.enable(17),N.pointsUvs&&d.enable(18),N.decodeVideoTexture&&d.enable(19),N.decodeVideoTextureEmissive&&d.enable(20),N.alphaToCoverage&&d.enable(21),N.numLightProbeGrids>0&&d.enable(22),N.hasPositionAttribute&&d.enable(23),y.push(d.mask)}function U(y){const N=v[y.type];let W;if(N){const H=da[N];W=L2.clone(H.uniforms)}else W=y.uniforms;return W}function I(y,N){let W=_.get(N);return W!==void 0?++W.usedTimes:(W=new uR(o,N,y,l),p.push(W),_.set(N,W)),W}function F(y){if(--y.usedTimes===0){const N=p.indexOf(y);p[N]=p[p.length-1],p.pop(),_.delete(y.cacheKey),y.destroy()}}function B(y){m.remove(y)}function O(){m.dispose()}return{getParameters:E,getProgramCacheKey:C,getUniforms:U,acquireProgram:I,releaseProgram:F,releaseShaderCache:B,programs:p,dispose:O}}function gR(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let m=o.get(d);return m===void 0&&(m={},o.set(d,m)),m}function s(d){o.delete(d)}function l(d,m,h){o.get(d)[m]=h}function f(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:f}}function _R(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function Gv(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Vv(){const o=[];let t=0;const i=[],s=[],l=[];function f(){t=0,i.length=0,s.length=0,l.length=0}function d(v){let b=0;return v.isInstancedMesh&&(b+=2),v.isSkinnedMesh&&(b+=1),b}function m(v,b,E,C,S,M){let U=o[t];return U===void 0?(U={id:v.id,object:v,geometry:b,material:E,materialVariant:d(v),groupOrder:C,renderOrder:v.renderOrder,z:S,group:M},o[t]=U):(U.id=v.id,U.object=v,U.geometry=b,U.material=E,U.materialVariant=d(v),U.groupOrder=C,U.renderOrder=v.renderOrder,U.z=S,U.group=M),t++,U}function h(v,b,E,C,S,M,U){U.reversedDepth===!0&&(S=-S);const I=m(v,b,E,C,S,M);E.transmission>0?s.push(I):E.transparent===!0?l.push(I):i.push(I)}function p(v,b,E,C,S,M){const U=m(v,b,E,C,S,M);E.transmission>0?s.unshift(U):E.transparent===!0?l.unshift(U):i.unshift(U)}function _(v,b){i.length>1&&i.sort(v||_R),s.length>1&&s.sort(b||Gv),l.length>1&&l.sort(b||Gv)}function g(){for(let v=t,b=o.length;v<b;v++){const E=o[v];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:h,unshift:p,finish:g,sort:_}}function xR(){let o=new WeakMap;function t(s,l){const f=o.get(s);let d;return f===void 0?(d=new Vv,o.set(s,[d])):l>=f.length?(d=new Vv,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function vR(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new ae,color:new vt};break;case"SpotLight":i={position:new ae,direction:new ae,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ae,color:new vt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ae,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":i={color:new vt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return o[t.id]=i,i}}}function yR(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let SR=0;function MR(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function bR(o){const t=new vR,i=yR(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new ae,f=new dn,d=new dn;function m(p){let _=0,g=0,v=0,b=0,E=0,C=0,S=0,M=0,U=0,I=0,F=0,B=0,O=0,y=0,N=0,W=0;p.sort(MR);for(let q=0,J=p.length;q<J;q++){const L=p[q],V=L.color,Z=L.intensity,Y=L.distance;let k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===lr?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)_+=V.r*Z,g+=V.g*Z,v+=V.b*Z;else if(L.isSunLight){const ee=t.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,re=i.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),s.sunShadow[E]=re,s.sunShadowMap[E]=k;const Ae=$.getViewportCount();for(let Fe=0;Fe<Ae;Fe++)s.sunShadowMatrix[C+Fe]=$.getMatrix(Fe),s.sunShadowCascade[C+Fe]=$._cascadeData[Fe];C+=Ae,E++}s.sun[b]=ee,b++}else if(L.isDirectionalLight){const ee=t.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,re=i.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,s.directionalShadow[S]=re,s.directionalShadowMap[S]=k,s.directionalShadowMatrix[S]=L.shadow.matrix,B++}s.directional[S]=ee,S++}else if(L.isSpotLight){const ee=t.get(L);ee.position.setFromMatrixPosition(L.matrixWorld),ee.color.copy(V).multiplyScalar(Z),ee.distance=Y,ee.coneCos=Math.cos(L.angle),ee.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ee.decay=L.decay,s.spot[U]=ee;const $=L.shadow;if(L.map&&(s.spotLightMap[N]=L.map,N++,$.updateMatrices(L),L.castShadow&&W++),s.spotLightMatrix[U]=$.matrix,L.castShadow){const re=i.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,s.spotShadow[U]=re,s.spotShadowMap[U]=k,y++}U++}else if(L.isRectAreaLight){const ee=t.get(L);ee.color.copy(V).multiplyScalar(Z),ee.halfWidth.set(L.width*.5,0,0),ee.halfHeight.set(0,L.height*.5,0),s.rectArea[I]=ee,I++}else if(L.isPointLight){const ee=t.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),ee.distance=L.distance,ee.decay=L.decay,L.castShadow){const $=L.shadow,re=i.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,re.shadowCameraNear=$.camera.near,re.shadowCameraFar=$.camera.far,s.pointShadow[M]=re,s.pointShadowMap[M]=k,s.pointShadowMatrix[M]=L.shadow.matrix,O++}s.point[M]=ee,M++}else if(L.isHemisphereLight){const ee=t.get(L);ee.skyColor.copy(L.color).multiplyScalar(Z),ee.groundColor.copy(L.groundColor).multiplyScalar(Z),s.hemi[F]=ee,F++}}I>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ke.LTC_FLOAT_1,s.rectAreaLTC2=ke.LTC_FLOAT_2):(s.rectAreaLTC1=ke.LTC_HALF_1,s.rectAreaLTC2=ke.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=v;const H=s.hash;(H.sunLength!==b||H.directionalLength!==S||H.pointLength!==M||H.spotLength!==U||H.rectAreaLength!==I||H.hemiLength!==F||H.numSunShadows!==E||H.numDirectionalShadows!==B||H.numPointShadows!==O||H.numSpotShadows!==y||H.numSpotMaps!==N)&&(s.sun.length=b,s.directional.length=S,s.spot.length=U,s.rectArea.length=I,s.point.length=M,s.hemi.length=F,s.sunShadow.length=E,s.sunShadowMap.length=E,s.sunShadowMatrix.length=C,s.sunShadowCascade.length=C,s.directionalShadow.length=B,s.directionalShadowMap.length=B,s.directionalShadowMatrix.length=B,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=y,s.spotShadowMap.length=y,s.spotLightMatrix.length=y+N-W,s.spotLightMap.length=N,s.numSpotLightShadowsWithMaps=W,H.sunLength=b,H.directionalLength=S,H.pointLength=M,H.spotLength=U,H.rectAreaLength=I,H.hemiLength=F,H.numSunShadows=E,H.numDirectionalShadows=B,H.numPointShadows=O,H.numSpotShadows=y,H.numSpotMaps=N,s.version=SR++)}function h(p,_){let g=0,v=0,b=0,E=0,C=0,S=0;const M=_.matrixWorldInverse;for(let U=0,I=p.length;U<I;U++){const F=p[U];if(F.isSunLight){const B=s.sun[g];B.direction.setFromMatrixPosition(F.matrixWorld),B.direction.transformDirection(M),g++}else if(F.isDirectionalLight){const B=s.directional[v];B.direction.setFromMatrixPosition(F.matrixWorld),l.setFromMatrixPosition(F.target.matrixWorld),B.direction.sub(l),B.direction.transformDirection(M),v++}else if(F.isSpotLight){const B=s.spot[E];B.position.setFromMatrixPosition(F.matrixWorld),B.position.applyMatrix4(M),B.direction.setFromMatrixPosition(F.matrixWorld),l.setFromMatrixPosition(F.target.matrixWorld),B.direction.sub(l),B.direction.transformDirection(M),E++}else if(F.isRectAreaLight){const B=s.rectArea[C];B.position.setFromMatrixPosition(F.matrixWorld),B.position.applyMatrix4(M),d.identity(),f.copy(F.matrixWorld),f.premultiply(M),d.extractRotation(f),B.halfWidth.set(F.width*.5,0,0),B.halfHeight.set(0,F.height*.5,0),B.halfWidth.applyMatrix4(d),B.halfHeight.applyMatrix4(d),C++}else if(F.isPointLight){const B=s.point[b];B.position.setFromMatrixPosition(F.matrixWorld),B.position.applyMatrix4(M),b++}else if(F.isHemisphereLight){const B=s.hemi[S];B.direction.setFromMatrixPosition(F.matrixWorld),B.direction.transformDirection(M),S++}}}return{setup:m,setupView:h,state:s}}function kv(o){const t=new bR(o),i=[],s=[],l=[];function f(g){_.camera=g,i.length=0,s.length=0,l.length=0}function d(g){g.isLightProbeGrid?l.push(g):i.push(g)}function m(g){s.push(g)}function h(){t.setup(i),l.sort((g,v)=>g.priority-v.priority||g.id-v.id)}function p(g){t.setupView(i,g)}const _={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:_,setupLights:h,setupLightsView:p,pushLight:d,pushShadow:m}}function ER(o){let t=new WeakMap;function i(l,f=0){const d=t.get(l);let m;return d===void 0?(m=new kv(o),t.set(l,[m])):f>=d.length?(m=new kv(o),d.push(m)):m=d[f],m}function s(){t=new WeakMap}return{get:i,dispose:s}}const TR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AR=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wR=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],RR=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],Wv=new dn,Al=new ae,cp=new ae;function CR(o,t,i){let s=new zl;const l=new ot,f=new ot,d=new sn,m=new B2,h=new I2,p={},_=i.maxTextureSize,g={[ws]:ci,[ci]:ws,[oi]:oi},v=new cr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:TR,fragmentShader:AR}),b=v.clone();b.defines.HORIZONTAL_PASS=1;const E=new ui;E.setAttribute("position",new rr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Gt(E,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let M=this.type;this.render=function(O,y,N){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;this.type===fE&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bu);const W=o.getRenderTarget(),H=o.getActiveCubeFace(),q=o.getActiveMipmapLevel(),J=o.state;J.setBlending(xo),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const L=M!==this.type;L&&y.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Z=>Z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Z=O.length;V<Z;V++){const Y=O[V],k=Y.shadow;if(k===void 0){ut("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;l.copy(k.mapSize);const ee=k.getFrameExtents();l.multiply(ee),f.copy(k.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(f.x=Math.floor(_/ee.x),l.x=f.x*ee.x,k.mapSize.x=f.x),l.y>_&&(f.y=Math.floor(_/ee.y),l.y=f.y*ee.y,k.mapSize.y=f.y));const $=o.state.buffers.depth.getReversed();if(k.camera._reversedDepth=$,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===wl){if(Y.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ga(l.x,l.y,{format:lr,type:xa,minFilter:li,magFilter:li,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new Mo(l.x,l.y,Zi),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=Wa,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=_n,k.map.depthTexture.magFilter=_n}else Y.isPointLight?(k.map=new _m(l.x),k.map.depthTexture=new Ly(l.x,_a)):(k.map=new ga(l.x,l.y),k.map.depthTexture=new Mo(l.x,l.y,_a)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=Wa,this.type===Bu?(k.map.depthTexture.compareFunction=$?yy:vy,k.map.depthTexture.minFilter=li,k.map.depthTexture.magFilter=li):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=_n,k.map.depthTexture.magFilter=_n);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==l.x||k.map.height!==l.y)&&k.map.setSize(l.x,l.y);const re=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,N);const Ae=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:N.layers;for(let Fe=0;Fe<re;Fe++){const it=k.getCamera(Fe);if(Y.isPointLight){const D=k.camera,ie=k.matrix,ve=Y.distance||D.far;ve!==D.far&&(D.far=ve,D.updateProjectionMatrix()),Al.setFromMatrixPosition(Y.matrixWorld),D.position.copy(Al),cp.copy(D.position),cp.add(wR[Fe]),D.up.copy(RR[Fe]),D.lookAt(cp),D.updateMatrixWorld(),ie.makeTranslation(-Al.x,-Al.y,-Al.z),Wv.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Wv,D.coordinateSystem,D.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)o.setRenderTarget(k.map,Fe),o.clear();else{Fe===0&&(o.setRenderTarget(k.map),o.clear());const D=k.getViewport(Fe);d.set(f.x*D.x,f.y*D.y,f.x*D.z,f.y*D.w),J.viewport(d)}s=k.getFrustum(Fe),F(y,N,it,Y,Ae,this.type)}k.isPointLightShadow!==!0&&this.type===wl&&U(k,N),k.needsUpdate=!1}M=this.type,S.needsUpdate=!1,o.setRenderTarget(W,H,q)};function U(O,y){const N=t.update(C);v.defines.VSM_SAMPLES!==O.blurSamples&&(v.defines.VSM_SAMPLES=O.blurSamples,b.defines.VSM_SAMPLES=O.blurSamples,v.needsUpdate=!0,b.needsUpdate=!0),O.mapPass===null?O.mapPass=new ga(l.x,l.y,{format:lr,type:xa}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),v.uniforms.shadow_pass.value=O.map.depthTexture,v.uniforms.resolution.value.set(O.map.width,O.map.height),v.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(y,null,N,v,C,null),b.uniforms.shadow_pass.value=O.mapPass.texture,b.uniforms.resolution.value.set(O.map.width,O.map.height),b.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(y,null,N,b,C,null)}function I(O,y,N,W){let H=null;const q=N.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(q!==void 0)H=q;else if(H=N.isPointLight===!0?h:m,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const J=H.uuid,L=y.uuid;let V=p[J];V===void 0&&(V={},p[J]=V);let Z=V[L];Z===void 0&&(Z=H.clone(),V[L]=Z,y.addEventListener("dispose",B)),H=Z}if(H.visible=y.visible,H.wireframe=y.wireframe,W===wl?H.side=y.shadowSide!==null?y.shadowSide:y.side:H.side=y.shadowSide!==null?y.shadowSide:g[y.side],H.alphaMap=y.alphaMap,H.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,H.map=y.map,H.clipShadows=y.clipShadows,H.clippingPlanes=y.clippingPlanes,H.clipIntersection=y.clipIntersection,H.displacementMap=y.displacementMap,H.displacementScale=y.displacementScale,H.displacementBias=y.displacementBias,H.wireframeLinewidth=y.wireframeLinewidth,H.linewidth=y.linewidth,N.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const J=o.properties.get(H);J.light=N}return H}function F(O,y,N,W,H,q){if(O.visible===!1)return;if(O.layers.test(H)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&q===wl)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,O.matrixWorld);const V=t.update(O),Z=O.material;if(Array.isArray(Z)){const Y=V.groups;for(let k=0,ee=Y.length;k<ee;k++){const $=Y[k],re=Z[$.materialIndex];if(re&&re.visible){const Ae=I(O,re,W,q);O.onBeforeShadow(o,O,y,N,V,Ae,$),o.renderBufferDirect(N,null,V,Ae,O,$),O.onAfterShadow(o,O,y,N,V,Ae,$)}}}else if(Z.visible){const Y=I(O,Z,W,q);O.onBeforeShadow(o,O,y,N,V,Y,null),o.renderBufferDirect(N,null,V,Y,O,null),O.onAfterShadow(o,O,y,N,V,Y,null)}}const L=O.children;for(let V=0,Z=L.length;V<Z;V++)F(L[V],y,N,W,H,q)}function B(O){O.target.removeEventListener("dispose",B);for(const N in p){const W=p[N],H=O.target.uuid;H in W&&(W[H].dispose(),delete W[H])}}}function NR(o,t){function i(){let G=!1;const pe=new sn;let Te=null;const we=new sn(0,0,0,0);return{setMask:function(Pe){Te!==Pe&&!G&&(o.colorMask(Pe,Pe,Pe,Pe),Te=Pe)},setLocked:function(Pe){G=Pe},setClear:function(Pe,Oe,Ze,ye,$e){$e===!0&&(Pe*=ye,Oe*=ye,Ze*=ye),pe.set(Pe,Oe,Ze,ye),we.equals(pe)===!1&&(o.clearColor(Pe,Oe,Ze,ye),we.copy(pe))},reset:function(){G=!1,Te=null,we.set(-1,0,0,0)}}}function s(){let G=!1,pe=!1,Te=null,we=null,Pe=null;return{setReversed:function(Oe){if(pe!==Oe){const Ze=t.get("EXT_clip_control");Oe?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),pe=Oe;const ye=Pe;Pe=null,this.setClear(ye)}},getReversed:function(){return pe},setTest:function(Oe){Oe?Me(o.DEPTH_TEST):Ge(o.DEPTH_TEST)},setMask:function(Oe){Te!==Oe&&!G&&(o.depthMask(Oe),Te=Oe)},setFunc:function(Oe){if(pe&&(Oe=XE[Oe]),we!==Oe){switch(Oe){case dp:o.depthFunc(o.NEVER);break;case hp:o.depthFunc(o.ALWAYS);break;case pp:o.depthFunc(o.LESS);break;case Ol:o.depthFunc(o.LEQUAL);break;case mp:o.depthFunc(o.EQUAL);break;case gp:o.depthFunc(o.GEQUAL);break;case _p:o.depthFunc(o.GREATER);break;case xp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}we=Oe}},setLocked:function(Oe){G=Oe},setClear:function(Oe){Pe!==Oe&&(Pe=Oe,pe&&(Oe=1-Oe),o.clearDepth(Oe))},reset:function(){G=!1,Te=null,we=null,Pe=null,pe=!1}}}function l(){let G=!1,pe=null,Te=null,we=null,Pe=null,Oe=null,Ze=null,ye=null,$e=null;return{setTest:function(Ke){G||(Ke?Me(o.STENCIL_TEST):Ge(o.STENCIL_TEST))},setMask:function(Ke){pe!==Ke&&!G&&(o.stencilMask(Ke),pe=Ke)},setFunc:function(Ke,He,mt){(Te!==Ke||we!==He||Pe!==mt)&&(o.stencilFunc(Ke,He,mt),Te=Ke,we=He,Pe=mt)},setOp:function(Ke,He,mt){(Oe!==Ke||Ze!==He||ye!==mt)&&(o.stencilOp(Ke,He,mt),Oe=Ke,Ze=He,ye=mt)},setLocked:function(Ke){G=Ke},setClear:function(Ke){$e!==Ke&&(o.clearStencil(Ke),$e=Ke)},reset:function(){G=!1,pe=null,Te=null,we=null,Pe=null,Oe=null,Ze=null,ye=null,$e=null}}}const f=new i,d=new s,m=new l;let h={};const p=new WeakMap;let _={},g={},v={},b=new WeakMap,E=[],C=null,S=!1,M=null,U=null,I=null,F=null,B=null,O=null,y=null,N=new vt(0,0,0),W=0,H=!1,q=null,J=null,L=null,V=null,Z=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ee=0;const $=o.getParameter(o.VERSION);$.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec($)[1]),k=ee>=1):$.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=ee>=2);let re=null,Ae={};const Fe=o.getParameter(o.SCISSOR_BOX),it=o.getParameter(o.VIEWPORT),D=new sn().fromArray(Fe),ie=new sn().fromArray(it);function ve(G,pe,Te,we){const Pe=new Uint8Array(4),Oe=o.createTexture();o.bindTexture(G,Oe),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ze=0;Ze<Te;Ze++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(pe,0,o.RGBA,1,1,we,0,o.RGBA,o.UNSIGNED_BYTE,Pe):o.texImage2D(pe+Ze,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Pe);return Oe}const be={};be[o.TEXTURE_2D]=ve(o.TEXTURE_2D,o.TEXTURE_2D,1),be[o.TEXTURE_CUBE_MAP]=ve(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[o.TEXTURE_2D_ARRAY]=ve(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),be[o.TEXTURE_3D]=ve(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),m.setClear(0),Me(o.DEPTH_TEST),d.setFunc(Ol),st(!1),hn(Wx),Me(o.CULL_FACE),Ot(xo);function Me(G){_[G]!==!0&&(o.enable(G),_[G]=!0)}function Ge(G){_[G]!==!1&&(o.disable(G),_[G]=!1)}function at(G,pe){return G===o.FRAMEBUFFER?v[o.DRAW_FRAMEBUFFER]===pe&&v[o.READ_FRAMEBUFFER]===pe?!1:(o.bindFramebuffer(o.FRAMEBUFFER,pe),v[o.DRAW_FRAMEBUFFER]=pe,v[o.READ_FRAMEBUFFER]=pe,!0):v[G]===pe?!1:(o.bindFramebuffer(G,pe),v[G]=pe,!0)}function Se(G){return G===o.FRAMEBUFFER&&(G=o.DRAW_FRAMEBUFFER),v[G]||null}function Ve(G,pe){let Te=E,we=!1;if(G){Te=b.get(pe),Te===void 0&&(Te=[],b.set(pe,Te));const Pe=G.textures;if(Te.length!==Pe.length||Te[0]!==o.COLOR_ATTACHMENT0){for(let Oe=0,Ze=Pe.length;Oe<Ze;Oe++)Te[Oe]=o.COLOR_ATTACHMENT0+Oe;Te.length=Pe.length,we=!0}}else Te[0]!==o.BACK&&(Te[0]=o.BACK,we=!0);we&&o.drawBuffers(Te)}function Dt(G){return C!==G?(o.useProgram(G),C=G,!0):!1}const yt={[mo]:o.FUNC_ADD,[hE]:o.FUNC_SUBTRACT,[pE]:o.FUNC_REVERSE_SUBTRACT};yt[mE]=o.MIN,yt[gE]=o.MAX;const rn={[_E]:o.ZERO,[xE]:o.ONE,[vE]:o.SRC_COLOR,[ny]:o.SRC_ALPHA,[TE]:o.SRC_ALPHA_SATURATE,[bE]:o.DST_COLOR,[SE]:o.DST_ALPHA,[yE]:o.ONE_MINUS_SRC_COLOR,[iy]:o.ONE_MINUS_SRC_ALPHA,[EE]:o.ONE_MINUS_DST_COLOR,[ME]:o.ONE_MINUS_DST_ALPHA,[AE]:o.CONSTANT_COLOR,[wE]:o.ONE_MINUS_CONSTANT_COLOR,[RE]:o.CONSTANT_ALPHA,[CE]:o.ONE_MINUS_CONSTANT_ALPHA};function Ot(G,pe,Te,we,Pe,Oe,Ze,ye,$e,Ke){if(G===xo){S===!0&&(Ge(o.BLEND),S=!1);return}if(S===!1&&(Me(o.BLEND),S=!0),G!==dE){if(G!==M||Ke!==H){if((U!==mo||B!==mo)&&(o.blendEquation(o.FUNC_ADD),U=mo,B=mo),Ke)switch(G){case Nl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Xx:o.blendFunc(o.ONE,o.ONE);break;case jx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case qx:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Bt("WebGLState: Invalid blending: ",G);break}else switch(G){case Nl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Xx:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case jx:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qx:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",G);break}I=null,F=null,O=null,y=null,N.set(0,0,0),W=0,M=G,H=Ke}return}Pe=Pe||pe,Oe=Oe||Te,Ze=Ze||we,(pe!==U||Pe!==B)&&(o.blendEquationSeparate(yt[pe],yt[Pe]),U=pe,B=Pe),(Te!==I||we!==F||Oe!==O||Ze!==y)&&(o.blendFuncSeparate(rn[Te],rn[we],rn[Oe],rn[Ze]),I=Te,F=we,O=Oe,y=Ze),(ye.equals(N)===!1||$e!==W)&&(o.blendColor(ye.r,ye.g,ye.b,$e),N.copy(ye),W=$e),M=G,H=!1}function zt(G,pe){G.side===oi?Ge(o.CULL_FACE):Me(o.CULL_FACE);let Te=G.side===ci;pe&&(Te=!Te),st(Te),G.blending===Nl&&G.transparent===!1?Ot(xo):Ot(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),d.setFunc(G.depthFunc),d.setTest(G.depthTest),d.setMask(G.depthWrite),f.setMask(G.colorWrite);const we=G.stencilWrite;m.setTest(we),we&&(m.setMask(G.stencilWriteMask),m.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),m.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),pn(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Me(o.SAMPLE_ALPHA_TO_COVERAGE):Ge(o.SAMPLE_ALPHA_TO_COVERAGE)}function st(G){q!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),q=G)}function hn(G){G!==cE?(Me(o.CULL_FACE),G!==J&&(G===Wx?o.cullFace(o.BACK):G===uE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ge(o.CULL_FACE),J=G}function ln(G){G!==L&&(k&&o.lineWidth(G),L=G)}function pn(G,pe,Te){G?(Me(o.POLYGON_OFFSET_FILL),(V!==pe||Z!==Te)&&(V=pe,Z=Te,d.getReversed()&&(pe=-pe,Te=-Te),o.polygonOffset(pe,Te))):Ge(o.POLYGON_OFFSET_FILL)}function Un(G){G?Me(o.SCISSOR_TEST):Ge(o.SCISSOR_TEST)}function On(G){G===void 0&&(G=o.TEXTURE0+Y-1),re!==G&&(o.activeTexture(G),re=G)}function K(G,pe,Te){Te===void 0&&(re===null?Te=o.TEXTURE0+Y-1:Te=re);let we=Ae[Te];we===void 0&&(we={type:void 0,texture:void 0},Ae[Te]=we),(we.type!==G||we.texture!==pe)&&(re!==Te&&(o.activeTexture(Te),re=Te),o.bindTexture(G,pe||be[G]),we.type=G,we.texture=pe)}function Vn(){const G=Ae[re];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Vt(){try{o.compressedTexImage2D(...arguments)}catch(G){Bt("WebGLState:",G)}}function Yt(){try{o.compressedTexImage3D(...arguments)}catch(G){Bt("WebGLState:",G)}}function Le(){try{o.texSubImage2D(...arguments)}catch(G){Bt("WebGLState:",G)}}function Zt(){try{o.texSubImage3D(...arguments)}catch(G){Bt("WebGLState:",G)}}function nt(){try{o.compressedTexSubImage2D(...arguments)}catch(G){Bt("WebGLState:",G)}}function lt(){try{o.compressedTexSubImage3D(...arguments)}catch(G){Bt("WebGLState:",G)}}function P(){try{o.texStorage2D(...arguments)}catch(G){Bt("WebGLState:",G)}}function w(){try{o.texStorage3D(...arguments)}catch(G){Bt("WebGLState:",G)}}function oe(){try{o.texImage2D(...arguments)}catch(G){Bt("WebGLState:",G)}}function Ee(){try{o.texImage3D(...arguments)}catch(G){Bt("WebGLState:",G)}}function _e(G){return g[G]!==void 0?g[G]:o.getParameter(G)}function Ce(G,pe){g[G]!==pe&&(o.pixelStorei(G,pe),g[G]=pe)}function Ue(G){D.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),D.copy(G))}function he(G){ie.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),ie.copy(G))}function me(G,pe){let Te=p.get(pe);Te===void 0&&(Te=new WeakMap,p.set(pe,Te));let we=Te.get(G);we===void 0&&(we=o.getUniformBlockIndex(pe,G.name),o.uniformBlockBinding(pe,we,we),Te.set(G,we))}function Ne(G,pe,Te){const Pe=p.get(pe).get(G);h[Pe]!==Te&&(o.bindBufferBase(o.UNIFORM_BUFFER,Pe,Te),h[Pe]=Te)}function je(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),_={},g={},re=null,Ae={},v={},h={},b=new WeakMap,E=[],C=null,S=!1,M=null,U=null,I=null,F=null,B=null,O=null,y=null,N=new vt(0,0,0),W=0,H=!1,q=null,J=null,L=null,V=null,Z=null,D.set(0,0,o.canvas.width,o.canvas.height),ie.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),m.reset()}return{buffers:{color:f,depth:d,stencil:m},enable:Me,disable:Ge,bindFramebuffer:at,getBoundFramebuffer:Se,drawBuffers:Ve,useProgram:Dt,setBlending:Ot,setMaterial:zt,setFlipSided:st,setCullFace:hn,setLineWidth:ln,setPolygonOffset:pn,setScissorTest:Un,activeTexture:On,bindTexture:K,unbindTexture:Vn,compressedTexImage2D:Vt,compressedTexImage3D:Yt,texImage2D:oe,texImage3D:Ee,pixelStorei:Ce,getParameter:_e,updateUBOMapping:me,uniformBlockBinding:Ne,texStorage2D:P,texStorage3D:w,texSubImage2D:Le,texSubImage3D:Zt,compressedTexSubImage2D:nt,compressedTexSubImage3D:lt,scissor:Ue,viewport:he,reset:je}}function DR(o,t,i,s,l,f,d){const m=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ot,_=new WeakMap,g=new Set;let v;const b=new WeakMap,E=new Set,C=new FinalizationRegistry(P=>E.delete(P));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,w){return S?new OffscreenCanvas(P,w):Qu("canvas")}function U(P,w,oe){let Ee=1;const _e=lt(P);if((_e.width>oe||_e.height>oe)&&(Ee=oe/Math.max(_e.width,_e.height)),Ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Ce=Math.floor(Ee*_e.width),Ue=Math.floor(Ee*_e.height);v===void 0&&(v=M(Ce,Ue));const he=w?M(Ce,Ue):v;return he.width=Ce,he.height=Ue,he.getContext("2d").drawImage(P,0,0,Ce,Ue),ut("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Ce+"x"+Ue+")."),he}else return"data"in P&&ut("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),P;return P}function I(P){return P.type===Zi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function F(P){o.generateMipmap(P)}function B(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(P,w,oe,Ee,_e,Ce=!1){if(P!==null){if(o[P]!==void 0)return o[P];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ue;Ee&&(Ue=t.get("EXT_texture_norm16"),Ue||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=w;if(w===o.RED&&(oe===o.FLOAT&&(he=o.R32F),oe===o.HALF_FLOAT&&(he=o.R16F),oe===o.UNSIGNED_BYTE&&(he=o.R8),oe===o.UNSIGNED_SHORT&&Ue&&(he=Ue.R16_EXT),oe===o.SHORT&&Ue&&(he=Ue.R16_SNORM_EXT)),w===o.RED_INTEGER&&(oe===o.UNSIGNED_BYTE&&(he=o.R8UI),oe===o.UNSIGNED_SHORT&&(he=o.R16UI),oe===o.UNSIGNED_INT&&(he=o.R32UI),oe===o.BYTE&&(he=o.R8I),oe===o.SHORT&&(he=o.R16I),oe===o.INT&&(he=o.R32I)),w===o.RG&&(oe===o.FLOAT&&(he=o.RG32F),oe===o.HALF_FLOAT&&(he=o.RG16F),oe===o.UNSIGNED_BYTE&&(he=o.RG8),oe===o.UNSIGNED_SHORT&&Ue&&(he=Ue.RG16_EXT),oe===o.SHORT&&Ue&&(he=Ue.RG16_SNORM_EXT)),w===o.RG_INTEGER&&(oe===o.UNSIGNED_BYTE&&(he=o.RG8UI),oe===o.UNSIGNED_SHORT&&(he=o.RG16UI),oe===o.UNSIGNED_INT&&(he=o.RG32UI),oe===o.BYTE&&(he=o.RG8I),oe===o.SHORT&&(he=o.RG16I),oe===o.INT&&(he=o.RG32I)),w===o.RGB_INTEGER&&(oe===o.UNSIGNED_BYTE&&(he=o.RGB8UI),oe===o.UNSIGNED_SHORT&&(he=o.RGB16UI),oe===o.UNSIGNED_INT&&(he=o.RGB32UI),oe===o.BYTE&&(he=o.RGB8I),oe===o.SHORT&&(he=o.RGB16I),oe===o.INT&&(he=o.RGB32I)),w===o.RGBA_INTEGER&&(oe===o.UNSIGNED_BYTE&&(he=o.RGBA8UI),oe===o.UNSIGNED_SHORT&&(he=o.RGBA16UI),oe===o.UNSIGNED_INT&&(he=o.RGBA32UI),oe===o.BYTE&&(he=o.RGBA8I),oe===o.SHORT&&(he=o.RGBA16I),oe===o.INT&&(he=o.RGBA32I)),w===o.RGB&&(oe===o.UNSIGNED_SHORT&&Ue&&(he=Ue.RGB16_EXT),oe===o.SHORT&&Ue&&(he=Ue.RGB16_SNORM_EXT),oe===o.UNSIGNED_INT_5_9_9_9_REV&&(he=o.RGB9_E5),oe===o.UNSIGNED_INT_10F_11F_11F_REV&&(he=o.R11F_G11F_B10F)),w===o.RGBA){const me=Ce?Ku:Nt.getTransfer(_e);oe===o.FLOAT&&(he=o.RGBA32F),oe===o.HALF_FLOAT&&(he=o.RGBA16F),oe===o.UNSIGNED_BYTE&&(he=me===qt?o.SRGB8_ALPHA8:o.RGBA8),oe===o.UNSIGNED_SHORT&&Ue&&(he=Ue.RGBA16_EXT),oe===o.SHORT&&Ue&&(he=Ue.RGBA16_SNORM_EXT),oe===o.UNSIGNED_SHORT_4_4_4_4&&(he=o.RGBA4),oe===o.UNSIGNED_SHORT_5_5_5_1&&(he=o.RGB5_A1)}return(he===o.R16F||he===o.R32F||he===o.RG16F||he===o.RG32F||he===o.RGBA16F||he===o.RGBA32F)&&t.get("EXT_color_buffer_float"),he}function y(P,w){let oe;return P?w===null||w===_a||w===So?oe=o.DEPTH24_STENCIL8:w===Zi?oe=o.DEPTH32F_STENCIL8:w===Pl&&(oe=o.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===_a||w===So?oe=o.DEPTH_COMPONENT24:w===Zi?oe=o.DEPTH_COMPONENT32F:w===Pl&&(oe=o.DEPTH_COMPONENT16),oe}function N(P,w){return I(P)===!0||P.isFramebufferTexture&&P.minFilter!==_n&&P.minFilter!==li?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function W(P){const w=new WeakRef(P);s.get(P).__ref=w,E.add(w),C.register(P,w,w)}function H(P){const w=s.get(P).__ref;w!==void 0&&(E.delete(w),C.unregister(w))}function q(P){L(P.target)}function J(P){V(P.target)}function L(P){P.removeEventListener("dispose",q),H(P),Y(P),P.isVideoTexture&&_.delete(P),P.isHTMLTexture&&g.delete(P)}function V(P){P.removeEventListener("dispose",J),H(P),ee(P)}function Z(){for(const P of E){const w=P.deref();w!==void 0&&(w.isRenderTarget===!0?V(w):L(w))}E.clear(),g.clear()}function Y(P){const w=s.get(P);if(w.__webglInit===void 0)return;const oe=P.source,Ee=b.get(oe);if(Ee){const _e=Ee[w.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&k(P),Object.keys(Ee).length===0&&b.delete(oe)}s.remove(P)}function k(P){const w=s.get(P);o.deleteTexture(w.__webglTexture);const oe=P.source,Ee=b.get(oe);delete Ee[w.__cacheKey],d.memory.textures--}function ee(P){const w=s.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();const oe=P.depthTexture;if(oe&&oe.renderTarget===P&&L(oe),P.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(w.__webglFramebuffer[_e]))for(let Ce=0;Ce<w.__webglFramebuffer[_e].length;Ce++)o.deleteFramebuffer(w.__webglFramebuffer[_e][Ce]);else o.deleteFramebuffer(w.__webglFramebuffer[_e]);w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer[_e])}else{if(Array.isArray(w.__webglFramebuffer))for(let _e=0;_e<w.__webglFramebuffer.length;_e++)o.deleteFramebuffer(w.__webglFramebuffer[_e]);else o.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&o.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let _e=0;_e<w.__webglColorRenderbuffer.length;_e++)w.__webglColorRenderbuffer[_e]&&o.deleteRenderbuffer(w.__webglColorRenderbuffer[_e]);w.__webglDepthRenderbuffer&&o.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Ee=P.textures;for(let _e=0,Ce=Ee.length;_e<Ce;_e++){const Ue=s.get(Ee[_e]);Ue.__webglTexture&&(o.deleteTexture(Ue.__webglTexture),d.memory.textures--),s.remove(Ee[_e])}s.remove(P)}let $=0;function re(){$=0}function Ae(){return $}function Fe(P){$=P}function it(){const P=$;return P>=l.maxTextures&&ut("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+l.maxTextures),$+=1,P}function D(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function ie(P,w){const oe=s.get(P);if(P.isVideoTexture&&Zt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&oe.__version!==P.version){const Ee=P.image;if(Ee===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(oe,P,w);return}}else P.isExternalTexture&&(oe.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,oe.__webglTexture,o.TEXTURE0+w)}function ve(P,w){const oe=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&oe.__version!==P.version){Ot(oe,P,w);return}else P.isExternalTexture&&(oe.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,oe.__webglTexture,o.TEXTURE0+w)}function be(P,w){const oe=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&oe.__version!==P.version){Ot(oe,P,w);return}i.bindTexture(o.TEXTURE_3D,oe.__webglTexture,o.TEXTURE0+w)}function Me(P,w){const oe=s.get(P);if(P.version>0&&oe.__version!==P.version){zt(oe,P,w);return}i.bindTexture(o.TEXTURE_CUBE_MAP,oe.__webglTexture,o.TEXTURE0+w)}const Ge={[Fl]:o.REPEAT,[Ga]:o.CLAMP_TO_EDGE,[vp]:o.MIRRORED_REPEAT},at={[_n]:o.NEAREST,[Ph]:o.NEAREST_MIPMAP_NEAREST,[Yx]:o.NEAREST_MIPMAP_LINEAR,[li]:o.LINEAR,[LE]:o.LINEAR_MIPMAP_NEAREST,[yo]:o.LINEAR_MIPMAP_LINEAR},Se={[PE]:o.NEVER,[Sy]:o.ALWAYS,[BE]:o.LESS,[vy]:o.LEQUAL,[IE]:o.EQUAL,[yy]:o.GEQUAL,[zE]:o.GREATER,[HE]:o.NOTEQUAL};function Ve(P,w){let oe=w.magFilter,Ee=w.minFilter;if(w.type===Zi&&w.format!==Wa&&w.format!==Ha&&t.has("OES_texture_float_linear")===!1&&((oe!==_n||Ee!==_n&&Ee!==Ph)&&Qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),oe=_n,Ee=Ee!==_n&&Ee!==li&&w.mipmaps.length>0?Ph:_n),o.texParameteri(P,o.TEXTURE_WRAP_S,Ge[w.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,Ge[w.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,Ge[w.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,at[oe]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,at[Ee]),w.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Se[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==Yx&&w.minFilter!==yo||w.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){const _e=t.get("EXT_texture_filter_anisotropic");o.texParameterf(P,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function Dt(P,w){let oe=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",q),W(w));const Ee=w.source;let _e=b.get(Ee);_e===void 0&&(_e={},b.set(Ee,_e));const Ce=D(w);if(Ce!==P.__cacheKey){_e[Ce]===void 0&&(_e[Ce]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,oe=!0),_e[Ce].usedTimes++;const Ue=_e[P.__cacheKey];Ue!==void 0&&(_e[P.__cacheKey].usedTimes--,Ue.usedTimes===0&&k(w)),P.__cacheKey=Ce,P.__webglTexture=_e[Ce].texture}return oe}function yt(P,w,oe){return Math.floor(Math.floor(P/oe)/w)}function rn(P,w,oe,Ee){const Ce=P.updateRanges;if(Ce.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,w.width,w.height,oe,Ee,w.data);else{Ce.sort((je,G)=>je.start-G.start);let Ue=0;for(let je=1;je<Ce.length;je++){const G=Ce[Ue],pe=Ce[je],Te=G.start+G.count,we=yt(pe.start,w.width,4),Pe=yt(G.start,w.width,4);pe.start<=Te+1&&we===Pe&&yt(pe.start+pe.count-1,w.width,4)===we?G.count=Math.max(G.count,pe.start+pe.count-G.start):(++Ue,Ce[Ue]=pe)}Ce.length=Ue+1;const he=i.getParameter(o.UNPACK_ROW_LENGTH),me=i.getParameter(o.UNPACK_SKIP_PIXELS),Ne=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,w.width);for(let je=0,G=Ce.length;je<G;je++){const pe=Ce[je],Te=Math.floor(pe.start/4),we=Math.ceil(pe.count/4),Pe=Te%w.width,Oe=Math.floor(Te/w.width),Ze=we,ye=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(o.UNPACK_SKIP_ROWS,Oe),i.texSubImage2D(o.TEXTURE_2D,0,Pe,Oe,Ze,ye,oe,Ee,w.data)}P.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,he),i.pixelStorei(o.UNPACK_SKIP_PIXELS,me),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ne)}}function Ot(P,w,oe){let Ee=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Ee=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Ee=o.TEXTURE_3D);const _e=Dt(P,w),Ce=w.source;i.bindTexture(Ee,P.__webglTexture,o.TEXTURE0+oe);const Ue=s.get(Ce);if(Ce.version!==Ue.__version||_e===!0){if(i.activeTexture(o.TEXTURE0+oe),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ye=Nt.getPrimaries(Nt.workingColorSpace),$e=w.colorSpace===Ts?null:Nt.getPrimaries(w.colorSpace),Ke=w.colorSpace===Ts||ye===$e?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}i.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment);let me=U(w.image,!1,l.maxTextureSize);me=nt(w,me);const Ne=f.convert(w.format,w.colorSpace),je=f.convert(w.type);let G=O(w.internalFormat,Ne,je,w.normalized,w.colorSpace,w.isVideoTexture);Ve(Ee,w);let pe;const Te=w.mipmaps,we=w.isVideoTexture!==!0,Pe=Ue.__version===void 0||_e===!0,Oe=Ce.dataReady,Ze=N(w,me);if(w.isDepthTexture)G=y(w.format===Ha,w.type),Pe&&(we?i.texStorage2D(o.TEXTURE_2D,1,G,me.width,me.height):i.texImage2D(o.TEXTURE_2D,0,G,me.width,me.height,0,Ne,je,null));else if(w.isDataTexture)if(Te.length>0){we&&Pe&&i.texStorage2D(o.TEXTURE_2D,Ze,G,Te[0].width,Te[0].height);for(let ye=0,$e=Te.length;ye<$e;ye++)pe=Te[ye],we?Oe&&i.texSubImage2D(o.TEXTURE_2D,ye,0,0,pe.width,pe.height,Ne,je,pe.data):i.texImage2D(o.TEXTURE_2D,ye,G,pe.width,pe.height,0,Ne,je,pe.data);w.generateMipmaps=!1}else we?(Pe&&i.texStorage2D(o.TEXTURE_2D,Ze,G,me.width,me.height),Oe&&rn(w,me,Ne,je)):i.texImage2D(o.TEXTURE_2D,0,G,me.width,me.height,0,Ne,je,me.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){we&&Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ze,G,Te[0].width,Te[0].height,me.depth);for(let ye=0,$e=Te.length;ye<$e;ye++)if(pe=Te[ye],w.format!==ma)if(Ne!==null)if(we){if(Oe)if(w.layerUpdates.size>0){const Ke=bv(pe.width,pe.height,w.format,w.type);for(const He of w.layerUpdates){const mt=pe.data.subarray(He*Ke/pe.data.BYTES_PER_ELEMENT,(He+1)*Ke/pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ye,0,0,He,pe.width,pe.height,1,Ne,mt)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ye,0,0,0,pe.width,pe.height,me.depth,Ne,pe.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ye,G,pe.width,pe.height,me.depth,0,pe.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Oe&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ye,0,0,0,pe.width,pe.height,me.depth,Ne,je,pe.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ye,G,pe.width,pe.height,me.depth,0,Ne,je,pe.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{we&&Pe&&i.texStorage2D(o.TEXTURE_2D,Ze,G,Te[0].width,Te[0].height);for(let ye=0,$e=Te.length;ye<$e;ye++)pe=Te[ye],w.format!==ma?Ne!==null?we?Oe&&i.compressedTexSubImage2D(o.TEXTURE_2D,ye,0,0,pe.width,pe.height,Ne,pe.data):i.compressedTexImage2D(o.TEXTURE_2D,ye,G,pe.width,pe.height,0,pe.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Oe&&i.texSubImage2D(o.TEXTURE_2D,ye,0,0,pe.width,pe.height,Ne,je,pe.data):i.texImage2D(o.TEXTURE_2D,ye,G,pe.width,pe.height,0,Ne,je,pe.data)}else if(w.isDataArrayTexture)if(we){if(Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ze,G,me.width,me.height,me.depth),Oe)if(w.layerUpdates.size>0){const ye=bv(me.width,me.height,w.format,w.type);for(const $e of w.layerUpdates){const Ke=me.data.subarray($e*ye/me.data.BYTES_PER_ELEMENT,($e+1)*ye/me.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,$e,me.width,me.height,1,Ne,je,Ke)}w.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ne,je,me.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,G,me.width,me.height,me.depth,0,Ne,je,me.data);else if(w.isData3DTexture)we?(Pe&&i.texStorage3D(o.TEXTURE_3D,Ze,G,me.width,me.height,me.depth),Oe&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ne,je,me.data)):i.texImage3D(o.TEXTURE_3D,0,G,me.width,me.height,me.depth,0,Ne,je,me.data);else if(w.isFramebufferTexture){if(Pe)if(we)i.texStorage2D(o.TEXTURE_2D,Ze,G,me.width,me.height);else{let ye=me.width,$e=me.height;for(let Ke=0;Ke<Ze;Ke++)i.texImage2D(o.TEXTURE_2D,Ke,G,ye,$e,0,Ne,je,null),ye>>=1,$e>>=1}}else if(w.isHTMLTexture){if(typeof o.texElementSubImage2D=="function"){const ye=o.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==ye){ye.appendChild(me),g.add(w),ye.onpaint=mt=>{const nn=mt.changedElements;for(const kn of g)nn.includes(kn.image)&&(kn.needsUpdate=!0)},ye.requestPaint();return}let $e;try{$e=ye.getElementImageDefaultSize(me)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;ye.requestPaint();return}const Ke=Math.ceil($e.width),He=Math.ceil($e.height);if(Ke===0||He===0)return;(Pe||P.__width!==Ke||P.__height!==He)&&(i.texImage2D(o.TEXTURE_2D,0,o.RGBA8,Ke,He,0,o.RGBA,o.UNSIGNED_BYTE,null),P.__width=Ke,P.__height=He),o.texElementSubImage2D(o.TEXTURE_2D,0,0,0,me,{width:Ke,height:He}),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Te.length>0){if(we&&Pe){const ye=lt(Te[0]);i.texStorage2D(o.TEXTURE_2D,Ze,G,ye.width,ye.height)}for(let ye=0,$e=Te.length;ye<$e;ye++)pe=Te[ye],we?Oe&&i.texSubImage2D(o.TEXTURE_2D,ye,0,0,Ne,je,pe):i.texImage2D(o.TEXTURE_2D,ye,G,Ne,je,pe);w.generateMipmaps=!1}else if(we){if(Pe){const ye=lt(me);i.texStorage2D(o.TEXTURE_2D,Ze,G,ye.width,ye.height)}Oe&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ne,je,me)}else i.texImage2D(o.TEXTURE_2D,0,G,Ne,je,me);I(w)&&w.mipmapsAutoUpdate===!0&&F(Ee),Ue.__version=Ce.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function zt(P,w,oe){if(w.image.length!==6)return;const Ee=Dt(P,w),_e=w.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+oe);const Ce=s.get(_e);if(_e.version!==Ce.__version||Ee===!0){i.activeTexture(o.TEXTURE0+oe);const Ue=Nt.getPrimaries(Nt.workingColorSpace),he=w.colorSpace===Ts?null:Nt.getPrimaries(w.colorSpace),me=w.colorSpace===Ts||Ue===he?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ne=w.isCompressedTexture||w.image[0].isCompressedTexture,je=w.image[0]&&w.image[0].isDataTexture,G=[];for(let He=0;He<6;He++)!Ne&&!je?G[He]=U(w.image[He],!0,l.maxCubemapSize):G[He]=je?w.image[He].image:w.image[He],G[He]=nt(w,G[He]);const pe=G[0],Te=f.convert(w.format,w.colorSpace),we=f.convert(w.type);let Pe=O(w.internalFormat,Te,we,w.normalized,w.colorSpace);const Oe=w.isVideoTexture!==!0,Ze=Ce.__version===void 0||Ee===!0,ye=_e.dataReady;let $e=N(w,pe);Ve(o.TEXTURE_CUBE_MAP,w);let Ke;if(w.isDepthTexture){if(Pe=y(w.format===Ha,w.type),Ze)if(Oe)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Pe,pe.width,pe.height);else for(let He=0;He<6;He++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Pe,pe.width,pe.height,0,Te,we,null)}else if(Ne){Oe&&Ze&&i.texStorage2D(o.TEXTURE_CUBE_MAP,$e,Pe,pe.width,pe.height);for(let He=0;He<6;He++){Ke=G[He].mipmaps;for(let mt=0;mt<Ke.length;mt++){const nn=Ke[mt];w.format!==ma?Te!==null?Oe?ye&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,mt,0,0,nn.width,nn.height,Te,nn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,mt,Pe,nn.width,nn.height,0,nn.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ye&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,mt,0,0,nn.width,nn.height,Te,we,nn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,mt,Pe,nn.width,nn.height,0,Te,we,nn.data)}}}else{if(Ke=w.mipmaps,Oe&&Ze){Ke.length>0&&$e++;const He=lt(G[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,$e,Pe,He.width,He.height)}for(let He=0;He<6;He++)if(je){Oe?ye&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,G[He].width,G[He].height,Te,we,G[He].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Pe,G[He].width,G[He].height,0,Te,we,G[He].data);for(let mt=0;mt<Ke.length;mt++){const kn=Ke[mt].image[He].image;Oe?ye&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,mt+1,0,0,kn.width,kn.height,Te,we,kn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,mt+1,Pe,kn.width,kn.height,0,Te,we,kn.data)}}else{Oe?ye&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Te,we,G[He]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Pe,Te,we,G[He]);for(let mt=0;mt<Ke.length;mt++){const nn=Ke[mt];Oe?ye&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,mt+1,0,0,Te,we,nn.image[He]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+He,mt+1,Pe,Te,we,nn.image[He])}}}I(w)&&w.mipmapsAutoUpdate===!0&&F(o.TEXTURE_CUBE_MAP),Ce.__version=_e.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function st(P,w,oe,Ee,_e,Ce){const Ue=f.convert(oe.format,oe.colorSpace),he=f.convert(oe.type),me=O(oe.internalFormat,Ue,he,oe.normalized,oe.colorSpace),Ne=s.get(w),je=s.get(oe);if(je.__renderTarget=w,!Ne.__hasExternalTextures){const G=Math.max(1,w.width>>Ce),pe=Math.max(1,w.height>>Ce);_e===o.TEXTURE_3D||_e===o.TEXTURE_2D_ARRAY?i.texImage3D(_e,Ce,me,G,pe,w.depth,0,Ue,he,null):i.texImage2D(_e,Ce,me,G,pe,0,Ue,he,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Le(w)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ee,_e,je.__webglTexture,0,Yt(w)):(_e===o.TEXTURE_2D||_e>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Ee,_e,je.__webglTexture,Ce),i.bindFramebuffer(o.FRAMEBUFFER,null)}function hn(P,w,oe){if(o.bindRenderbuffer(o.RENDERBUFFER,P),w.depthBuffer){const Ee=w.depthTexture,_e=Ee&&Ee.isDepthTexture?Ee.type:null,Ce=y(w.stencilBuffer,_e),Ue=w.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Le(w)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Yt(w),Ce,w.width,w.height):oe?o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt(w),Ce,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Ce,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ue,o.RENDERBUFFER,P)}else{const Ee=w.textures;for(let _e=0;_e<Ee.length;_e++){const Ce=Ee[_e],Ue=f.convert(Ce.format,Ce.colorSpace),he=f.convert(Ce.type),me=O(Ce.internalFormat,Ue,he,Ce.normalized,Ce.colorSpace);Le(w)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Yt(w),me,w.width,w.height):oe?o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt(w),me,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,me,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ln(P,w,oe){const Ee=w.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const _e=s.get(w.depthTexture);_e.__renderTarget=w;const Ce=Ee?w.depthTexture.image[0]:w.depthTexture.image;(!_e.__webglTexture||Ce.width!==w.width||Ce.height!==w.height)&&(Ce.width=w.width,Ce.height=w.height,w.depthTexture.needsUpdate=!0),Ee?Me(w.depthTexture,0):ie(w.depthTexture,0);const Ue=_e.__webglTexture,he=Yt(w),me=Ee?o.TEXTURE_CUBE_MAP_POSITIVE_X+oe:o.TEXTURE_2D,Ne=w.depthTexture.format===Ha?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(w.depthTexture.format===Wa)Le(w)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ne,me,Ue,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,Ne,me,Ue,0);else if(w.depthTexture.format===Ha)Le(w)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ne,me,Ue,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,Ne,me,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(P){const w=s.get(P),oe=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const Ee=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Ee){const _e=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Ee.removeEventListener("dispose",_e)};Ee.addEventListener("dispose",_e),w.__depthDisposeCallback=_e}w.__boundDepthTexture=Ee}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(oe)for(let Ee=0;Ee<6;Ee++)ln(w.__webglFramebuffer[Ee],P,Ee);else P.texture.mipmaps.length>0?ln(w.__webglFramebuffer[0],P,0):ln(w.__webglFramebuffer,P,0);else if(oe){w.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[Ee]),w.__webglDepthbuffer[Ee]===void 0)w.__webglDepthbuffer[Ee]=o.createRenderbuffer(),hn(w.__webglDepthbuffer[Ee],P,!1);else{const _e=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ce=w.__webglDepthbuffer[Ee];o.bindRenderbuffer(o.RENDERBUFFER,Ce),o.framebufferRenderbuffer(o.FRAMEBUFFER,_e,o.RENDERBUFFER,Ce)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=o.createRenderbuffer(),hn(w.__webglDepthbuffer,P,!1);else{const _e=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ce=w.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ce),o.framebufferRenderbuffer(o.FRAMEBUFFER,_e,o.RENDERBUFFER,Ce)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Un(P,w,oe){const Ee=s.get(P);w!==void 0&&st(Ee.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),oe!==void 0&&pn(P)}function On(P){const w=P.texture,oe=s.get(P),Ee=s.get(w);P.addEventListener("dispose",J),W(P);const _e=P.textures,Ce=P.isWebGLCubeRenderTarget===!0,Ue=_e.length>1;if(Ue||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=o.createTexture()),Ee.__version=w.version,d.memory.textures++),Ce){oe.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps.length>0){oe.__webglFramebuffer[he]=[];for(let me=0;me<w.mipmaps.length;me++)oe.__webglFramebuffer[he][me]=o.createFramebuffer()}else oe.__webglFramebuffer[he]=o.createFramebuffer()}else{if(w.mipmaps.length>0){oe.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)oe.__webglFramebuffer[he]=o.createFramebuffer()}else oe.__webglFramebuffer=o.createFramebuffer();if(Ue)for(let he=0,me=_e.length;he<me;he++){const Ne=s.get(_e[he]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=o.createTexture(),d.memory.textures++)}if(P.samples>0&&Le(P)===!1){oe.__webglMultisampledFramebuffer=o.createFramebuffer(),oe.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let he=0;he<_e.length;he++){const me=_e[he];oe.__webglColorRenderbuffer[he]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,oe.__webglColorRenderbuffer[he]);const Ne=f.convert(me.format,me.colorSpace),je=f.convert(me.type),G=O(me.internalFormat,Ne,je,me.normalized,me.colorSpace,P.isXRRenderTarget===!0),pe=Yt(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,pe,G,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+he,o.RENDERBUFFER,oe.__webglColorRenderbuffer[he])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(oe.__webglDepthRenderbuffer=o.createRenderbuffer(),hn(oe.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ce){i.bindTexture(o.TEXTURE_CUBE_MAP,Ee.__webglTexture),Ve(o.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)st(oe.__webglFramebuffer[he][me],P,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+he,me);else st(oe.__webglFramebuffer[he],P,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);I(w)?F(o.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}else if(Ue){for(let he=0,me=_e.length;he<me;he++){const Ne=_e[he],je=s.get(Ne);let G=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(G=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(G,je.__webglTexture),Ve(G,Ne),st(oe.__webglFramebuffer,P,Ne,o.COLOR_ATTACHMENT0+he,G,0),I(Ne)&&F(G)}i.unbindTexture()}else{let he=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(he,Ee.__webglTexture),Ve(he,w),w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)st(oe.__webglFramebuffer[me],P,w,o.COLOR_ATTACHMENT0,he,me);else st(oe.__webglFramebuffer,P,w,o.COLOR_ATTACHMENT0,he,0);I(w)?F(he):w.mipmaps.length>0&&o.texParameteri(he,o.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&pn(P)}function K(P){const w=P.textures;for(let oe=0,Ee=w.length;oe<Ee;oe++){const _e=w[oe];if(I(_e)&&_e.mipmapsAutoUpdate===!0){const Ce=B(P),Ue=s.get(_e).__webglTexture;i.bindTexture(Ce,Ue),F(Ce),i.unbindTexture()}}}const Vn=[];function Vt(P){if(P.samples>0){if(Le(P)===!1){const w=P.textures,oe=P.width,Ee=P.height;let _e=o.COLOR_BUFFER_BIT;const Ce=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ue=s.get(P),he=w.length>1;if(he)for(let Ne=0;Ne<w.length;Ne++)i.bindFramebuffer(o.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ue.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ne=0;Ne<w.length;Ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(_e|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(_e|=o.STENCIL_BUFFER_BIT)),he){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ne]);const je=s.get(w[Ne]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,je,0)}o.blitFramebuffer(0,0,oe,Ee,0,0,oe,Ee,_e,o.NEAREST),h===!0&&(Vn.length=0,Vn.push(o.COLOR_ATTACHMENT0+Ne),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Vn.push(Ce),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Vn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),he)for(let Ne=0;Ne<w.length;Ne++){i.bindFramebuffer(o.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ne]);const je=s.get(w[Ne]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ue.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.TEXTURE_2D,je,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&h){const w=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[w])}}}function Yt(P){return Math.min(l.maxSamples,P.samples)}function Le(P){const w=s.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Zt(P){const w=d.render.frame;_.get(P)!==w&&(_.set(P,w),P.update())}function nt(P,w){const oe=P.colorSpace,Ee=P.format,_e=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||oe!==Zu&&oe!==Ts&&(Nt.getTransfer(oe)===qt?(Ee!==ma||_e!==bi)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",oe)),w}function lt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=it,this.resetTextureUnits=re,this.getTextureUnits=Ae,this.setTextureUnits=Fe,this.setTexture2D=ie,this.setTexture2DArray=ve,this.setTexture3D=be,this.setTextureCube=Me,this.rebindTextures=Un,this.setupRenderTarget=On,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Le,this.dispose=Z}function LR(o,t){function i(s,l=Ts){let f;const d=Nt.getTransfer(l);if(s===bi)return o.UNSIGNED_BYTE;if(s===am)return o.UNSIGNED_SHORT_4_4_4_4;if(s===sm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===py)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===my)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===dy)return o.BYTE;if(s===hy)return o.SHORT;if(s===Pl)return o.UNSIGNED_SHORT;if(s===im)return o.INT;if(s===_a)return o.UNSIGNED_INT;if(s===Zi)return o.FLOAT;if(s===xa)return o.HALF_FLOAT;if(s===gy)return o.ALPHA;if(s===_y)return o.RGB;if(s===ma)return o.RGBA;if(s===Wa)return o.DEPTH_COMPONENT;if(s===Ha)return o.DEPTH_STENCIL;if(s===xy)return o.RED;if(s===rm)return o.RED_INTEGER;if(s===lr)return o.RG;if(s===om)return o.RG_INTEGER;if(s===lm)return o.RGBA_INTEGER;if(s===Hu||s===Gu||s===Vu||s===ku)if(d===qt)if(f=t.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Hu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Gu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Vu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ku)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=t.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Hu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Gu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Vu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ku)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===yp||s===Sp||s===Mp||s===bp)if(f=t.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===yp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Sp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Mp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===bp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ep||s===Tp||s===Ap||s===wp||s===Rp||s===qu||s===Cp)if(f=t.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Ep||s===Tp)return d===qt?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Ap)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===wp)return f.COMPRESSED_R11_EAC;if(s===Rp)return f.COMPRESSED_SIGNED_R11_EAC;if(s===qu)return f.COMPRESSED_RG11_EAC;if(s===Cp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Np||s===Dp||s===Lp||s===Up||s===Op||s===Fp||s===Pp||s===Bp||s===Ip||s===zp||s===Hp||s===Gp||s===Vp||s===kp)if(f=t.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Np)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Dp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Lp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Up)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Op)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Fp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Pp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Bp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ip)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===zp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Hp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Gp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Vp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===kp)return d===qt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Wp||s===Xp||s===jp)if(f=t.get("EXT_texture_compression_bptc"),f!==null){if(s===Wp)return d===qt?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Xp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===jp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===qp||s===Yp||s===Yu||s===Zp)if(f=t.get("EXT_texture_compression_rgtc"),f!==null){if(s===qp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Yp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Yu)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Zp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===So?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const UR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OR=`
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

}`;class FR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new Uy(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new cr({vertexShader:UR,fragmentShader:OR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Gt(new Vl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class PR extends Ds{constructor(t,i){super();const s=this;let l=null,f=1,d=null,m="local-floor",h=1,p=null,_=null,g=null,v=null,b=null,E=null;const C=typeof XRWebGLBinding<"u",S=new FR,M={},U=i.getContextAttributes();let I=null,F=null;const B=[],O=[],y=new ot;let N=null,W=null;const H=new Yi;H.viewport=new sn;const q=new Yi;q.viewport=new sn;const J=[H,q],L=new V2;let V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let ie=B[D];return ie===void 0&&(ie=new Xh,B[D]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(D){let ie=B[D];return ie===void 0&&(ie=new Xh,B[D]=ie),ie.getGripSpace()},this.getHand=function(D){let ie=B[D];return ie===void 0&&(ie=new Xh,B[D]=ie),ie.getHandSpace()};function Y(D){const ie=O.indexOf(D.inputSource);if(ie===-1)return;const ve=B[ie];ve!==void 0&&(ve.update(D.inputSource,D.frame,p||d),ve.dispatchEvent({type:D.type,data:D.inputSource}))}function k(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",k),l.removeEventListener("inputsourceschange",ee);for(let D=0;D<B.length;D++){const ie=O[D];ie!==null&&(O[D]=null,B[D].disconnect(ie))}V=null,Z=null,S.reset();for(const D in M)delete M[D];if(t.setRenderTarget(I),b=null,v=null,g=null,l=null,F=null,it.stop(),s.isPresenting=!1,t.setPixelRatio(N),t.setSize(y.width,y.height,!1),W!==null){const D=W.camera;D.fov=W.fov,D.zoom=W.zoom,D.updateProjectionMatrix(),W=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){f=D,s.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){m=D,s.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(D){p=D},this.getBaseLayer=function(){return v!==null?v:b},this.getBinding=function(){return g===null&&C&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(D){if(l=D,l!==null){if(I=t.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",k),l.addEventListener("inputsourceschange",ee),U.xrCompatible!==!0&&await i.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(y),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,be=null,Me=null;U.depth&&(Me=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ve=U.stencil?Ha:Wa,be=U.stencil?So:_a);const Ge={colorFormat:i.RGBA8,depthFormat:Me,scaleFactor:f};g=this.getBinding(),v=g.createProjectionLayer(Ge),l.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),F=new ga(v.textureWidth,v.textureHeight,{format:ma,type:bi,depthTexture:new Mo(v.textureWidth,v.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:U.stencil,colorSpace:t.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const ve={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:f};b=new XRWebGLLayer(l,i,ve),l.updateRenderState({baseLayer:b}),t.setPixelRatio(1),t.setSize(b.framebufferWidth,b.framebufferHeight,!1),F=new ga(b.framebufferWidth,b.framebufferHeight,{format:ma,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(h),p=null,d=await l.requestReferenceSpace(m),it.setContext(l),it.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ee(D){for(let ie=0;ie<D.removed.length;ie++){const ve=D.removed[ie],be=O.indexOf(ve);be>=0&&(O[be]=null,B[be].disconnect(ve))}for(let ie=0;ie<D.added.length;ie++){const ve=D.added[ie];let be=O.indexOf(ve);if(be===-1){for(let Ge=0;Ge<B.length;Ge++)if(Ge>=O.length){O.push(ve),be=Ge;break}else if(O[Ge]===null){O[Ge]=ve,be=Ge;break}if(be===-1)break}const Me=B[be];Me&&Me.connect(ve)}}function $(D,ie){ie===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(ie.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(l===null)return;let ie=D.near,ve=D.far;S.texture!==null&&(S.depthNear>0&&(ie=S.depthNear),S.depthFar>0&&(ve=S.depthFar)),L.near=q.near=H.near=ie,L.far=q.far=H.far=ve,(V!==L.near||Z!==L.far)&&(l.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,Z=L.far),L.layers.mask=D.layers.mask|6,H.layers.mask=L.layers.mask&-5,q.layers.mask=L.layers.mask&-3;const be=D.parent,Me=L.cameras;$(L,be);for(let Ge=0;Ge<Me.length;Ge++)$(Me[Ge],be);L.projectionMatrix.copy(H.projectionMatrix),L.projectionMatrixInverse.copy(H.projectionMatrixInverse),W===null&&D.isPerspectiveCamera&&(W={camera:D,fov:D.fov,zoom:D.zoom}),re(D,L,be)};function re(D,ie,ve){ve===null?D.matrix.copy(ie.matrixWorld):(D.matrix.copy(ve.matrixWorld),D.matrix.invert(),D.matrix.multiply(ie.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(ie.projectionMatrix),D.projectionMatrixInverse.copy(ie.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Il*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(v===null&&b===null))return h},this.setFoveation=function(D){h=D,v!==null&&(v.fixedFoveation=D),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=D)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(L)},this.getCameraTexture=function(D){return M[D]};let Ae=null;function Fe(D,ie){if(_=ie.getViewerPose(p||d),E=ie,_!==null){const ve=_.views;b!==null&&(t.setRenderTargetFramebuffer(F,b.framebuffer),t.setRenderTarget(F));let be=!1;ve.length!==L.cameras.length&&(L.cameras.length=0,be=!0);for(let Se=0;Se<ve.length;Se++){const Ve=ve[Se];let Dt=null;if(b!==null)Dt=b.getViewport(Ve);else{const rn=g.getViewSubImage(v,Ve);Dt=rn.viewport,Se===0&&(t.setRenderTargetTextures(F,rn.colorTexture,rn.depthStencilTexture),t.setRenderTarget(F))}let yt=J[Se];yt===void 0&&(yt=new Yi,yt.layers.enable(Se),yt.viewport=new sn,J[Se]=yt),yt.matrix.fromArray(Ve.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(Ve.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),Se===0&&(L.matrix.copy(yt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),be===!0&&L.cameras.push(yt)}const Me=l.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){g=s.getBinding();const Se=g.getDepthInformation(ve[0]);Se&&Se.isValid&&Se.texture&&S.init(Se,l.renderState)}if(Me&&Me.includes("camera-access")&&C){t.state.unbindTexture(),g=s.getBinding();for(let Se=0;Se<ve.length;Se++){const Ve=ve[Se].camera;if(Ve){let Dt=M[Ve];Dt||(Dt=new Uy,M[Ve]=Dt);const yt=g.getCameraImage(Ve);Dt.sourceTexture=yt}}}}for(let ve=0;ve<B.length;ve++){const be=O[ve],Me=B[ve];be!==null&&Me!==void 0&&Me.update(be,ie,p||d)}Ae&&Ae(D,ie),ie.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ie}),E=null}const it=new Iy;it.setAnimationLoop(Fe),this.setAnimationLoop=function(D){Ae=D},this.dispose=function(){}}}const BR=new dn,Zy=new dt;Zy.set(-1,0,0,0,1,0,0,0,1);function IR(o,t){function i(S,M){S.matrixAutoUpdate===!0&&S.updateMatrix(),M.value.copy(S.matrix)}function s(S,M){M.color.getRGB(S.fogColor.value,Oy(o)),M.isFog?(S.fogNear.value=M.near,S.fogFar.value=M.far):M.isFogExp2&&(S.fogDensity.value=M.density)}function l(S,M,U,I,F){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?f(S,M):M.isMeshLambertMaterial?(f(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(f(S,M),g(S,M)):M.isMeshPhongMaterial?(f(S,M),_(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(f(S,M),v(S,M),M.isMeshPhysicalMaterial&&b(S,M,F)):M.isMeshMatcapMaterial?(f(S,M),E(S,M)):M.isMeshDepthMaterial?f(S,M):M.isMeshDistanceMaterial?(f(S,M),C(S,M)):M.isMeshNormalMaterial?f(S,M):M.isLineBasicMaterial?(d(S,M),M.isLineDashedMaterial&&m(S,M)):M.isPointsMaterial?h(S,M,U,I):M.isSpriteMaterial?p(S,M):M.isShadowMaterial?(S.color.value.copy(M.color),S.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function f(S,M){S.opacity.value=M.opacity,M.color&&S.diffuse.value.copy(M.color),M.emissive&&S.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.bumpMap&&(S.bumpMap.value=M.bumpMap,i(M.bumpMap,S.bumpMapTransform),S.bumpScale.value=M.bumpScale,M.side===ci&&(S.bumpScale.value*=-1)),M.normalMap&&(S.normalMap.value=M.normalMap,i(M.normalMap,S.normalMapTransform),S.normalScale.value.copy(M.normalScale),M.side===ci&&S.normalScale.value.negate()),M.displacementMap&&(S.displacementMap.value=M.displacementMap,i(M.displacementMap,S.displacementMapTransform),S.displacementScale.value=M.displacementScale,S.displacementBias.value=M.displacementBias),M.emissiveMap&&(S.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,S.emissiveMapTransform)),M.specularMap&&(S.specularMap.value=M.specularMap,i(M.specularMap,S.specularMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest);const U=t.get(M),I=U.envMap,F=U.envMapRotation;I&&(S.envMap.value=I,S.envMapRotation.value.setFromMatrix4(BR.makeRotationFromEuler(F)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(Zy),S.reflectivity.value=M.reflectivity,S.ior.value=M.ior,S.refractionRatio.value=M.refractionRatio),M.lightMap&&(S.lightMap.value=M.lightMap,S.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,S.lightMapTransform)),M.aoMap&&(S.aoMap.value=M.aoMap,S.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,S.aoMapTransform))}function d(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform))}function m(S,M){S.dashSize.value=M.dashSize,S.totalSize.value=M.dashSize+M.gapSize,S.scale.value=M.scale}function h(S,M,U,I){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.size.value=M.size*U,S.scale.value=I*.5,M.map&&(S.map.value=M.map,i(M.map,S.uvTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function p(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.rotation.value=M.rotation,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function _(S,M){S.specular.value.copy(M.specular),S.shininess.value=Math.max(M.shininess,1e-4)}function g(S,M){M.gradientMap&&(S.gradientMap.value=M.gradientMap)}function v(S,M){S.metalness.value=M.metalness,M.metalnessMap&&(S.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,S.metalnessMapTransform)),S.roughness.value=M.roughness,M.roughnessMap&&(S.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,S.roughnessMapTransform)),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)}function b(S,M,U){S.ior.value=M.ior,M.diffuseRoughness>0&&(S.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),M.sheen>0&&(S.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),S.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(S.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,S.sheenColorMapTransform)),M.sheenRoughnessMap&&(S.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,S.sheenRoughnessMapTransform))),M.clearcoat>0&&(S.clearcoat.value=M.clearcoat,S.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(S.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,S.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(S.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===ci&&S.clearcoatNormalScale.value.negate())),M.dispersion>0&&(S.dispersion.value=M.dispersion),M.retroreflectivity>0&&(S.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(S.iridescence.value=M.iridescence,S.iridescenceIOR.value=M.iridescenceIOR,S.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(S.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,S.iridescenceMapTransform)),M.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),M.transmission>0&&(S.transmission.value=M.transmission,S.transmissionSamplerMap.value=U.texture,S.transmissionSamplerSize.value.set(U.width,U.height),M.transmissionMap&&(S.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,S.transmissionMapTransform)),S.thickness.value=M.thickness,M.thicknessMap&&(S.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=M.attenuationDistance,S.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(S.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(S.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=M.specularIntensity,S.specularColor.value.copy(M.specularColor),M.specularColorMap&&(S.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,S.specularColorMapTransform)),M.specularIntensityMap&&(S.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,M){M.matcap&&(S.matcap.value=M.matcap)}function C(S,M){const U=t.get(M).light;S.referencePosition.value.setFromMatrixPosition(U.matrixWorld),S.nearDistance.value=U.shadow.camera.near,S.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function zR(o,t,i,s){let l={},f={};function d(U,I){const F=I.program;s.uniformBlockBinding(U,F,l[U.id])}function m(U,I){let F=l[U.id];F===void 0&&(E(U),F=h(U),l[U.id]=F,U.addEventListener("dispose",S));const B=I.program;s.updateUBOMapping(U,B);const O=t.render.frame;f[U.id]!==O&&(p(U),f[U.id]=O)}function h(U){const I=o.createBuffer(),F=U.__size,B=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,I),o.bufferData(o.UNIFORM_BUFFER,F,B),o.bindBuffer(o.UNIFORM_BUFFER,null),I}function p(U){const I=l[U.id],F=U.uniforms,B=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,I);for(let O=0,y=F.length;O<y;O++){const N=F[O];if(Array.isArray(N))for(let W=0,H=N.length;W<H;W++)_(N[W],O,W,B);else _(N,O,0,B)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(U,I,F,B){if(v(U,I,F,B)===!0){const O=U.__offset,y=U.value;if(Array.isArray(y)){let N=0;for(let W=0;W<y.length;W++){const H=y[W],q=C(H,!0);g(H,U.__data,N),N+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else g(y,U.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,U.__data)}}function g(U,I,F){typeof U=="number"||typeof U=="boolean"?I[F]=U:U.isMatrix3?(I[F]=U.elements[0],I[F+1]=U.elements[1],I[F+2]=U.elements[2],I[F+3]=0,I[F+4]=U.elements[3],I[F+5]=U.elements[4],I[F+6]=U.elements[5],I[F+7]=0,I[F+8]=U.elements[6],I[F+9]=U.elements[7],I[F+10]=U.elements[8],I[F+11]=0):ArrayBuffer.isView(U)?I.set(U.subarray(0,I.length-F),F):U.toArray(I,F)}function v(U,I,F,B){const O=U.value,y=I+"_"+F;if(Array.isArray(O)){B[y]===void 0&&(B[y]=[]);const N=B[y];let W=!1;for(let H=0;H<O.length;H++)b(O[H],N,H)===!0&&(W=!0);return W}return b(O,B,y)}function b(U,I,F){if(I[F]===void 0)return typeof U=="number"||typeof U=="boolean"?I[F]=U:ArrayBuffer.isView(U)?I[F]=U.slice():I[F]=U.clone(),!0;{const B=I[F];if(typeof U=="number"||typeof U=="boolean"){if(B!==U)return I[F]=U,!0}else{if(ArrayBuffer.isView(U))return!0;if(B.equals(U)===!1)return B.copy(U),!0}}return!1}function E(U){const I=U.uniforms;let F=0;const B=16;for(let y=0,N=I.length;y<N;y++){const W=Array.isArray(I[y])?I[y]:[I[y]];for(let H=0,q=W.length;H<q;H++){const J=W[H],L=Array.isArray(J.value)?J.value:[J.value],V=Array.isArray(I[y])||Array.isArray(J.value);let Z=F;for(let k=0,ee=L.length;k<ee;k++){const $=L[k],re=C($,V),Ae=F%B,Fe=Ae%re.boundary,it=Ae+Fe;F+=Fe,it!==0&&B-it<re.storage&&(F+=B-it),k===0&&(Z=F),F+=re.storage}const Y=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new Y((F-Z)/Float32Array.BYTES_PER_ELEMENT),J.__offset=Z}}const O=F%B;return O>0&&(F+=B-O),U.__size=F,U.__cache={},this}function C(U,I){const F={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(F.boundary=4,F.storage=4):U.isVector2?(F.boundary=8,F.storage=8):U.isVector3||U.isColor?(F.boundary=16,F.storage=12):U.isVector4?(F.boundary=16,F.storage=16):U.isMatrix3?(F.boundary=16,F.storage=48):U.isMatrix4?(F.boundary=16,F.storage=64):U.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(U)?(F.boundary=16,F.storage=U.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",U),I===!0&&(F.boundary=16,F.storage=Math.ceil(F.storage/16)*16),F}function S(U){const I=U.target;I.removeEventListener("dispose",S),o.deleteBuffer(l[I.id]),delete l[I.id],delete f[I.id]}function M(){for(const U in l)o.deleteBuffer(l[U]);l={},f={}}return{bind:d,update:m,dispose:M}}const HR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let fa=null;function GR(){return fa===null&&(fa=new C2(HR,16,16,lr,xa),fa.name="DFG_LUT",fa.minFilter=li,fa.magFilter=li,fa.wrapS=Ga,fa.wrapT=Ga,fa.generateMipmaps=!1,fa.needsUpdate=!0),fa}class VR{constructor(t={}){const{canvas:i=kE(),context:s=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:m=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:b=bi}=t;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=d;const C=b,S=new Set([lm,om,rm]),M=new Set([bi,_a,Pl,So,am,sm]),U=new Uint32Array(4),I=new Int32Array(4),F={textures:[],min:[],max:[],resolution:[],intensity:[]};let B=null,O=null;const y=[],N=[];let W=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Va,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const H=this;let q=!1,J=null,L=null,V=null,Z=null;this._outputColorSpace=ri;let Y=0,k=0,ee=null,$=-1,re=null;const Ae=new sn,Fe=new sn;let it=null;const D=new vt(0);let ie=0,ve=i.width,be=i.height,Me=1,Ge=null,at=null;const Se=new sn(0,0,ve,be),Ve=new sn(0,0,ve,be);let Dt=!1;const yt=new zl,rn=new hm;let Ot=!1,zt=!1;const st=new dn,hn=new ae,ln=new sn,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Un=!1;function On(){return ee===null?Me:1}let K=s;function Vn(R,j){return i.getContext(R,j)}let Vt,Yt,Le,Zt,nt,lt,P,w,oe,Ee,_e,Ce,Ue,he,me,Ne,je,G,pe,Te,we,Pe,Oe;try{const R={alpha:!0,depth:l,stencil:f,antialias:m,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${tm}`),i.addEventListener("webglcontextlost",$e,!1),i.addEventListener("webglcontextrestored",Ke,!1),i.addEventListener("webglcontextcreationerror",He,!1),K===null){const j="webgl2";if(K=Vn(j,R),K===null)throw Vn(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(R){throw i.removeEventListener("webglcontextlost",$e,!1),i.removeEventListener("webglcontextrestored",Ke,!1),i.removeEventListener("webglcontextcreationerror",He,!1),Bt("WebGLRenderer: "+R.message),R}function Ze(){Vt=new X3(K),Vt.init(),we=new LR(K,Vt),Yt=new O3(K,Vt,t,we),Le=new NR(K,Vt),Yt.reversedDepthBuffer&&v&&Le.buffers.depth.setReversed(!0),L=K.createFramebuffer(),V=K.createFramebuffer(),Z=K.createFramebuffer(),Zt=new Y3(K),nt=new gR,lt=new DR(K,Vt,Le,nt,Yt,we,Zt),P=new W3(H),w=new j2(K),Pe=new L3(K,w),oe=new j3(K,w,Zt,Pe),Ee=new K3(K,oe,w,Pe,Zt),G=new Z3(K,Yt,lt),me=new F3(nt),_e=new mR(H,P,Vt,Yt,Pe,me),Ce=new IR(H,nt),Ue=new xR,he=new ER(Vt),je=new D3(H,P,Le,Ee,E,h),Ne=new CR(H,Ee,Yt),Oe=new zR(K,Zt,Yt,Le),pe=new U3(K,Vt,Zt),Te=new q3(K,Vt,Zt),Zt.programs=_e.programs,H.capabilities=Yt,H.extensions=Vt,H.properties=nt,H.renderLists=Ue,H.shadowMap=Ne,H.state=Le,H.info=Zt}C!==bi&&(W=new J3(C,i.width,i.height,m,l,f));const ye=new PR(H,K);this.xr=ye,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const R=Vt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Vt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(R){R===void 0||R===Me||(Me=R,this.setSize(ve,be,!1))},this.getSize=function(R){return R.set(ve,be)},this.setSize=function(R,j,de=!0){if(ye.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=R,be=j,i.width=Math.floor(R*Me),i.height=Math.floor(j*Me),de===!0&&(i.style.width=R+"px",i.style.height=j+"px"),W!==null&&W.setSize(i.width,i.height),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(ve*Me,be*Me).floor()},this.setDrawingBufferSize=function(R,j,de){ve=R,be=j,Me=de,i.width=Math.floor(R*de),i.height=Math.floor(j*de),W!==null&&W.setSize(i.width,i.height),this.setViewport(0,0,R,j)},this.setEffects=function(R){if(C===bi){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let j=0;j<R.length;j++)if(R[j].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Ae)},this.getViewport=function(R){return R.copy(Se)},this.setViewport=function(R,j,de,le){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,j,de,le),Le.viewport(Ae.copy(Se).multiplyScalar(On()).round())},this.getScissor=function(R){return R.copy(Ve)},this.setScissor=function(R,j,de,le){R.isVector4?Ve.set(R.x,R.y,R.z,R.w):Ve.set(R,j,de,le),Le.scissor(Fe.copy(Ve).multiplyScalar(On()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(R){Le.setScissorTest(Dt=R)},this.setOpaqueSort=function(R){Ge=R},this.setTransparentSort=function(R){at=R},this.getClearColor=function(R){return R.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,de=!0){let le=0;if(R){let ue=!1;if(ee!==null){const Re=ee.texture.format;ue=S.has(Re)}if(ue){const Re=ee.texture.type,We=M.has(Re),De=je.getClearColor(),Be=je.getClearAlpha(),Qe=De.r,et=De.g,ht=De.b;We?(U[0]=Qe,U[1]=et,U[2]=ht,U[3]=Be,K.clearBufferuiv(K.COLOR,0,U)):(I[0]=Qe,I[1]=et,I[2]=ht,I[3]=Be,K.clearBufferiv(K.COLOR,0,I))}else le|=K.COLOR_BUFFER_BIT}j&&(le|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(le|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&K.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),J=R},this.dispose=function(){i.removeEventListener("webglcontextlost",$e,!1),i.removeEventListener("webglcontextrestored",Ke,!1),i.removeEventListener("webglcontextcreationerror",He,!1),W!==null&&W.dispose(),je.dispose(),Ue.dispose(),he.dispose(),lt.dispose(),nt.dispose(),P.dispose(),Ee.dispose(),oe.dispose(),Pe.dispose(),Oe.dispose(),_e.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Xa),ye.removeEventListener("sessionend",wo),va.stop()};function $e(R){R.preventDefault(),Qx("WebGLRenderer: Context Lost."),q=!0}function Ke(){Qx("WebGLRenderer: Context Restored."),q=!1;const R=Zt.autoReset,j=Ne.enabled,de=Ne.autoUpdate,le=Ne.needsUpdate,ue=Ne.type;Ze(),Zt.autoReset=R,Ne.enabled=j,Ne.autoUpdate=de,Ne.needsUpdate=le,Ne.type=ue}function He(R){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function mt(R){const j=R.target;j.removeEventListener("dispose",mt),nn(j)}function nn(R){kn(R),nt.remove(R)}function kn(R){const j=nt.get(R).programs;j!==void 0&&(j.forEach(function(de){_e.releaseProgram(de)}),(R.isShaderMaterial||R.isNodeMaterial)&&_e.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,de,le,ue,Re){j===null&&(j=pn);const We=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,De=kl(R,j,de,le,ue);Le.setMaterial(le,We);let Be=de.index,Qe=1;if(le.wireframe===!0){if(Be=oe.getWireframeAttribute(de),Be===void 0)return;Qe=2}const et=de.drawRange,ht=de.attributes.position;let ze=et.start*Qe,xt=(et.start+et.count)*Qe;Re!==null&&(ze=Math.max(ze,Re.start*Qe),xt=Math.min(xt,(Re.start+Re.count)*Qe)),Be!==null?(ze=Math.max(ze,0),xt=Math.min(xt,Be.count)):ht!=null&&(ze=Math.max(ze,0),xt=Math.min(xt,ht.count));const an=xt-ze;if(an<0||an===1/0)return;Pe.setup(ue,le,De,de,Be);let kt,Ct=pe;if(Be!==null&&(kt=w.get(Be),Ct=Te,Ct.setIndex(kt)),ue.isMesh)le.wireframe===!0?(Le.setLineWidth(le.wireframeLinewidth*On()),Ct.setMode(K.LINES)):Ct.setMode(K.TRIANGLES);else if(ue.isLine){let cn=le.linewidth;cn===void 0&&(cn=1),Le.setLineWidth(cn*On()),ue.isLineSegments?Ct.setMode(K.LINES):ue.isLineLoop?Ct.setMode(K.LINE_LOOP):Ct.setMode(K.LINE_STRIP)}else ue.isPoints?Ct.setMode(K.POINTS):ue.isSprite&&Ct.setMode(K.TRIANGLES);if(ue.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{const cn=ue._multiDrawStarts,qe=ue._multiDrawCounts,Cn=ue._multiDrawCount,Lt=Be?w.get(Be).bytesPerElement:1,ya=nt.get(le).currentProgram.getUniforms();for(let ct=0;ct<Cn;ct++)ya.setValue(K,"_gl_DrawID",ct),Ct.render(cn[ct]/Lt,qe[ct])}else if(ue.isInstancedMesh)Ct.renderInstances(ze,an,ue.count);else if(de.isInstancedBufferGeometry){const cn=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,qe=Math.min(de.instanceCount,cn);Ct.renderInstances(ze,an,qe)}else Ct.render(ze,an)};function Ls(R,j,de,le){J!==null&&R.isNodeMaterial&&J.setObject(le,R),Ot===!0&&me.setState(R,de,!1),R.transparent===!0&&R.side===oi&&R.forceSinglePass===!1?(R.side=ci,R.needsUpdate=!0,qa(R,j,le),R.side=ws,R.needsUpdate=!0,qa(R,j,le),R.side=oi):qa(R,j,le)}this.compile=function(R,j,de=null){de===null&&(de=R),J!==null&&J.renderStart(R,j,de),O=he.get(de),O.init(j),N.push(O),de.traverseVisible(function(ue){ue.isLight&&ue.layers.test(j.layers)&&(O.pushLight(ue),ue.castShadow&&O.pushShadow(ue))}),R!==de&&R.traverseVisible(function(ue){ue.isLight&&ue.layers.test(j.layers)&&(O.pushLight(ue),ue.castShadow&&O.pushShadow(ue))}),O.setupLights(),J!==null&&J.updateLights(O.state.lightsArray),zt=this.localClippingEnabled,Ot=me.init(this.clippingPlanes,zt),Ot===!0&&me.setGlobalState(this.clippingPlanes,j),J!==null&&Ne.render(O.state.shadowsArray,de,j);const le=new Set;return R.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;const Re=ue.material;if(Re)if(Array.isArray(Re))for(let We=0;We<Re.length;We++){const De=Re[We];Ls(De,de,j,ue),le.add(De)}else Ls(Re,de,j,ue),le.add(Re)}),O=N.pop(),J!==null&&J.renderEnd(),le},this.compileAsync=function(R,j,de=null){const le=this.compile(R,j,de);return new Promise(ue=>{function Re(){if(le.forEach(function(We){const Be=nt.get(We).currentProgram;(Be===void 0||Be.isReady())&&le.delete(We)}),le.size===0){ue(R);return}setTimeout(Re,10)}Vt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Pi=null;function ur(R){Pi&&Pi(R)}function Xa(){va.stop()}function wo(){va.start()}const va=new Iy;va.setAnimationLoop(ur),typeof self<"u"&&va.setContext(self),this.setAnimationLoop=function(R){Pi=R,ye.setAnimationLoop(R),R===null?va.stop():va.start()},ye.addEventListener("sessionstart",Xa),ye.addEventListener("sessionend",wo),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;J!==null&&J.renderStart(R,j);const de=ye.enabled===!0&&ye.isPresenting===!0,le=W!==null&&(ee===null||de)&&W.begin(H,ee);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(j),j=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(H,R,j,ee),O=he.get(R,N.length),O.init(j),O.state.textureUnits=lt.getTextureUnits(),N.push(O),st.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?rn.setFromArrayCamera(j):yt.setFromProjectionMatrix(st,Ki,j.reversedDepth),zt=this.localClippingEnabled,Ot=me.init(this.clippingPlanes,zt),B=Ue.get(R,y.length),B.init(),y.push(B),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const We=H.xr.getDepthSensingMesh();We!==null&&fr(We,j,-1/0,H.sortObjects)}fr(R,j,0,H.sortObjects),B.finish(),J!==null&&J.updateLights(O.state.lightsArray),H.sortObjects===!0&&B.sort(Ge,at),Un=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Un&&je.addToRenderList(B,R),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&me.beginShadows();const ue=O.state.shadowsArray;if(Ne.render(ue,R,j),Ot===!0&&me.endShadows(),(le&&W.hasRenderPass())===!1){const We=B.opaque,De=B.transmissive;if(O.setupLights(),j.isArrayCamera){const Be=j.cameras;if(De.length>0)for(let Qe=0,et=Be.length;Qe<et;Qe++){const ht=Be[Qe];ja(We,De,R,ht)}Un&&je.render(R);for(let Qe=0,et=Be.length;Qe<et;Qe++){const ht=Be[Qe];dr(B,R,ht,ht.viewport)}}else De.length>0&&ja(We,De,R,j),Un&&je.render(R),dr(B,R,j)}ee!==null&&k===0&&(lt.updateMultisampleRenderTarget(ee),lt.updateRenderTargetMipmap(ee)),le&&W.end(H),R.isScene===!0&&R.onAfterRender(H,R,j),Pe.resetDefaultState(),$=-1,re=null,N.pop(),N.length>0?(O=N[N.length-1],lt.setTextureUnits(O.state.textureUnits),Ot===!0&&me.setGlobalState(H.clippingPlanes,O.state.camera)):O=null,y.pop(),y.length>0?B=y[y.length-1]:B=null,J!==null&&J.renderEnd()};function fr(R,j,de,le){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)de=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)O.pushLight(R),R.castShadow&&O.pushShadow(R);else if(R.isSprite){const We=j.isArrayCamera?rn:yt;if(!R.frustumCulled||R.intersectsFrustum(We)){le&&ln.setFromMatrixPosition(R.matrixWorld).applyMatrix4(st);const De=Ee.update(R),Be=R.material;Be.visible&&B.push(R,De,Be,de,ln.z,null,j)}}else if(R.isMesh||R.isLine||R.isPoints){const We=j.isArrayCamera?rn:yt;if(!R.frustumCulled||R.intersectsFrustum(We)){const De=Ee.update(R),Be=R.material;if(le&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ln.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ln.copy(De.boundingSphere.center)),ln.applyMatrix4(R.matrixWorld).applyMatrix4(st)),Array.isArray(Be)){const Qe=De.groups;for(let et=0,ht=Qe.length;et<ht;et++){const ze=Qe[et],xt=Be[ze.materialIndex];xt&&xt.visible&&B.push(R,De,xt,de,ln.z,ze,j)}}else Be.visible&&B.push(R,De,Be,de,ln.z,null,j)}}}const Re=R.children;for(let We=0,De=Re.length;We<De;We++)fr(Re[We],j,de,le)}function dr(R,j,de,le){const{opaque:ue,transmissive:Re,transparent:We}=R;O.setupLightsView(de),Ot===!0&&me.setGlobalState(H.clippingPlanes,de),le&&Le.viewport(Ae.copy(le)),ue.length>0&&hr(ue,j,de),Re.length>0&&hr(Re,j,de),We.length>0&&hr(We,j,de),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function ja(R,j,de,le){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[le.id]===void 0){const ze=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[le.id]=new ga(1,1,{generateMipmaps:!0,type:ze?xa:bi,minFilter:yo,samples:Math.max(4,Yt.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}const Re=O.state.transmissionRenderTarget[le.id],We=le.viewport||Ae;Re.setSize(We.z*H.transmissionResolutionScale,We.w*H.transmissionResolutionScale);const De=H.getRenderTarget(),Be=H.getActiveCubeFace(),Qe=H.getActiveMipmapLevel();H.setRenderTarget(Re),H.getClearColor(D),ie=H.getClearAlpha(),ie<1&&H.setClearColor(16777215,.5),H.clear(),Un&&je.render(de);const et=H.toneMapping;H.toneMapping=Va;const ht=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),O.setupLightsView(le),Ot===!0&&me.setGlobalState(H.clippingPlanes,le),hr(R,de,le),lt.updateMultisampleRenderTarget(Re),lt.updateRenderTargetMipmap(Re),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let xt=0,an=j.length;xt<an;xt++){const kt=j[xt],{object:Ct,geometry:cn,material:qe,group:Cn}=kt;if(qe.side===oi&&Ct.layers.test(le.layers)){const Lt=qe.side;qe.side=ci,qe.needsUpdate=!0,Ro(Ct,de,le,cn,qe,Cn),qe.side=Lt,qe.needsUpdate=!0,ze=!0}}ze===!0&&(lt.updateMultisampleRenderTarget(Re),lt.updateRenderTargetMipmap(Re))}H.setRenderTarget(De,Be,Qe),H.setClearColor(D,ie),ht!==void 0&&(le.viewport=ht),H.toneMapping=et}function hr(R,j,de){const le=j.isScene===!0?j.overrideMaterial:null;for(let ue=0,Re=R.length;ue<Re;ue++){const We=R[ue],{object:De,geometry:Be,group:Qe}=We;let et=We.material;et.allowOverride===!0&&le!==null&&(et=le),De.layers.test(de.layers)&&Ro(De,j,de,Be,et,Qe)}}function Ro(R,j,de,le,ue,Re){J!==null&&ue.isNodeMaterial&&J.setObject(R,ue),R.onBeforeRender(H,j,de,le,ue,Re),R.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ue.onBeforeRender(H,j,de,le,R,Re),ue.transparent===!0&&ue.side===oi&&ue.forceSinglePass===!1?(ue.side=ci,ue.needsUpdate=!0,H.renderBufferDirect(de,j,le,ue,R,Re),ue.side=ws,ue.needsUpdate=!0,H.renderBufferDirect(de,j,le,ue,R,Re),ue.side=oi):H.renderBufferDirect(de,j,le,ue,R,Re),R.onAfterRender(H,j,de,le,ue,Re)}function Co(R){let j=0;for(const de of R)de.texture!==null&&j++;return j}function qa(R,j,de){j.isScene!==!0&&(j=pn);const le=nt.get(R),ue=O.state.lights,Re=O.state.shadowsArray,We=ue.state.version,De=_e.getParameters(R,ue.state,Re,j,de,O.state.lightProbeGridArray),Be=_e.getProgramCacheKey(De);let Qe=le.programs;le.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?j.environment:null,le.fog=j.fog;const et=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;le.envMap=P.get(R.envMap||le.environment,et),le.envMapRotation=le.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,Qe===void 0&&(R.addEventListener("dispose",mt),Qe=new Map,le.programs=Qe,le.programVariants=new Map);let ht=Qe.get(Be);if(ht!==void 0){if(le.currentProgram===ht&&le.lightsStateVersion===We)return Do(R,De),ht}else De.uniforms=_e.getUniforms(R),J!==null&&R.isNodeMaterial&&J.build(R,de,De),R.onBeforeCompile(De,H),ht=_e.acquireProgram(De,Be),Qe.set(Be,ht),le.uniforms=De.uniforms;const ze=le.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=me.uniform),Do(R,De),le.needsLights=En(R),le.lightsStateVersion=We,le.needsLights&&(ze.ambientLightColor.value=ue.state.ambient,ze.sunLights.value=ue.state.sun,ze.sunLightShadows.value=ue.state.sunShadow,ze.directionalLights.value=ue.state.directional,ze.directionalLightShadows.value=ue.state.directionalShadow,ze.spotLights.value=ue.state.spot,ze.spotLightShadows.value=ue.state.spotShadow,ze.rectAreaLights.value=ue.state.rectArea,ze.ltc_1.value=ue.state.rectAreaLTC1,ze.ltc_2.value=ue.state.rectAreaLTC2,ze.pointLights.value=ue.state.point,ze.pointLightShadows.value=ue.state.pointShadow,ze.hemisphereLights.value=ue.state.hemi,ze.sunShadowMatrix.value=ue.state.sunShadowMatrix,ze.sunShadowCascade.value=ue.state.sunShadowCascade,ze.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,ze.spotLightMatrix.value=ue.state.spotLightMatrix,ze.spotLightMap.value=ue.state.spotLightMap,ze.pointShadowMatrix.value=ue.state.pointShadowMatrix),le.numLightProbeGrids=Co(O.state.lightProbeGridArray),le.currentProgram=ht,le.uniformsList=null,ht}function No(R,j,de,le,ue){const Re=nt.get(R),We=Re.currentProgram.id+","+le+","+ue;let De=Re.programVariants.get(We);return De===void 0?(De=qa(R,j,de),Re.programVariants.set(We,De)):(Re.currentProgram=De,Re.uniformsList=null,Re.outputColorSpace=le,Re.toneMapping=ue),De}function pr(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=Xu.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Do(R,j){const de=nt.get(R);de.outputColorSpace=j.outputColorSpace,de.batching=j.batching,de.batchingColor=j.batchingColor,de.instancing=j.instancing,de.instancingColor=j.instancingColor,de.instancingMorph=j.instancingMorph,de.skinning=j.skinning,de.morphTargets=j.morphTargets,de.morphNormals=j.morphNormals,de.morphColors=j.morphColors,de.morphTargetsCount=j.morphTargetsCount,de.numClippingPlanes=j.numClippingPlanes,de.numIntersection=j.numClipIntersection,de.vertexAlphas=j.vertexAlphas,de.vertexTangents=j.vertexTangents,de.toneMapping=j.toneMapping}function kl(R,j,de,le,ue){j.isScene!==!0&&(j=pn),lt.resetTextureUnits();const Re=j.fog,We=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?j.environment:null,De=ee===null?H.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Nt.workingColorSpace,Be=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,Qe=P.get(le.envMap||We,Be),et=le.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,ht=!!de.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),ze=!!de.morphAttributes.position,xt=!!de.morphAttributes.normal,an=!!de.morphAttributes.color;let kt=Va;le.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(kt=H.toneMapping);const Ct=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,cn=Ct!==void 0?Ct.length:0,qe=nt.get(le),Cn=O.state.lights;if(Ot===!0&&(zt===!0||R!==re)){const Qt=R===re&&le.id===$;me.setState(le,R,Qt)}let Lt=!1,ya=!1;le.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Cn.state.version||ue.isBatchedMesh&&qe.batching===!1||!ue.isBatchedMesh&&qe.batching===!0||ue.isBatchedMesh&&qe.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&qe.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&qe.instancing===!1||!ue.isInstancedMesh&&qe.instancing===!0||ue.isSkinnedMesh&&qe.skinning===!1||!ue.isSkinnedMesh&&qe.skinning===!0||ue.isInstancedMesh&&qe.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&qe.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&qe.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&qe.instancingMorph===!1&&ue.morphTexture!==null||qe.envMap!==Qe||le.fog===!0&&qe.fog!==Re||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==me.numPlanes||qe.numIntersection!==me.numIntersection)||qe.vertexAlphas!==et||qe.vertexTangents!==ht||qe.morphTargets!==ze||qe.morphNormals!==xt||qe.morphColors!==an||qe.morphTargetsCount!==cn||qe.numLightProbeGrids!==Co(O.state.lightProbeGridArray)?Lt=!0:(qe.outputColorSpace!==De||qe.toneMapping!==kt)&&(ya=!0):(Lt=!0,qe.__version=le.version);let ct=qe.currentProgram;(Lt===!0||ya===!0)&&(ct=ya===!0?No(le,j,ue,De,kt):qa(le,j,ue),J&&le.isNodeMaterial&&J.onUpdateProgram(le,ct,qe));let Us=!1,fi=!1,Ti=!1;const pt=ct.getUniforms(),Ft=qe.uniforms;if(Le.useProgram(ct.program)&&(Us=!0,fi=!0,Ti=!0),le.id!==$&&($=le.id,fi=!0),Us||re!==R){Le.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),pt.setValue(K,"projectionMatrix",R.projectionMatrix),pt.setValue(K,"viewMatrix",R.matrixWorldInverse);const un=pt.map.cameraPosition;un!==void 0&&un.setValue(K,hn.setFromMatrixPosition(R.matrixWorld)),Yt.logarithmicDepthBuffer&&pt.setValue(K,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&pt.setValue(K,"isOrthographic",R.isOrthographicCamera===!0),re!==R&&(re=R,fi=!0,Ti=!0)}if(qe.needsLights&&(Cn.state.sunShadowMap.length>0&&pt.setValue(K,"sunShadowMap",Cn.state.sunShadowMap,lt),Cn.state.directionalShadowMap.length>0&&pt.setValue(K,"directionalShadowMap",Cn.state.directionalShadowMap,lt),Cn.state.spotShadowMap.length>0&&pt.setValue(K,"spotShadowMap",Cn.state.spotShadowMap,lt),Cn.state.pointShadowMap.length>0&&pt.setValue(K,"pointShadowMap",Cn.state.pointShadowMap,lt)),ue.isSkinnedMesh){pt.setOptional(K,ue,"bindMatrix"),pt.setOptional(K,ue,"bindMatrixInverse");const Qt=ue.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),pt.setValue(K,"boneTexture",Qt.boneTexture,lt))}ue.isBatchedMesh&&(pt.setOptional(K,ue,"batchingTexture"),pt.setValue(K,"batchingTexture",ue._matricesTexture,lt),pt.setOptional(K,ue,"batchingIdTexture"),pt.setValue(K,"batchingIdTexture",ue._indirectTexture,lt),pt.setOptional(K,ue,"batchingColorTexture"),ue._colorsTexture!==null&&pt.setValue(K,"batchingColorTexture",ue._colorsTexture,lt));const $n=de.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&G.update(ue,de,ct),(fi||qe.receiveShadow!==ue.receiveShadow)&&(qe.receiveShadow=ue.receiveShadow,pt.setValue(K,"receiveShadow",ue.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&j.environment!==null&&(Ft.envMapIntensity.value=j.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=GR()),fi){if(pt.setValue(K,"toneMappingExposure",H.toneMappingExposure),qe.needsLights&&Bi(Ft,Ti),Re&&le.fog===!0&&Ce.refreshFogUniforms(Ft,Re),Ce.refreshMaterialUniforms(Ft,le,Me,be,O.state.transmissionRenderTarget[R.id]),qe.needsLights&&qe.numLightProbeGrids>0){const Qt=F;let un=0;for(const di of O.state.lightProbeGridArray)di.texture!==null&&(Qt.textures[un]=di.texture,Qt.min[un]=di.boundingBox.min,Qt.max[un]=di.boundingBox.max,Qt.resolution[un]=di.resolution,Qt.intensity[un]=di.intensity,un++);for(const di in Qt)Qt[di].length=un;Ft.probesSH.value=Qt.textures,Ft.probesMin.value=Qt.min,Ft.probesMax.value=Qt.max,Ft.probesResolution.value=Qt.resolution,Ft.probesIntensity.value=Qt.intensity}Xu.upload(K,pr(qe),Ft,lt)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Xu.upload(K,pr(qe),Ft,lt),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&pt.setValue(K,"center",ue.center),pt.setValue(K,"modelViewMatrix",ue.modelViewMatrix),pt.setValue(K,"normalMatrix",ue.normalMatrix),pt.setValue(K,"modelMatrix",ue.matrixWorld),le.uniformsGroups!==void 0){const Qt=le.uniformsGroups;for(let un=0,di=Qt.length;un<di;un++){const Wl=Qt[un];Oe.update(Wl,ct),Oe.bind(Wl,ct)}}return ct}function Bi(R,j){R.ambientLightColor.needsUpdate=j,R.sunLights.needsUpdate=j,R.sunLightShadows.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function En(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(R,j,de){const le=nt.get(R);le.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),nt.get(R.texture).__webglTexture=j,nt.get(R.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:de,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){const de=nt.get(R);de.__webglFramebuffer=j,de.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,de=0){ee=R,Y=j,k=de;let le=null,ue=!1,Re=!1;if(R){const De=nt.get(R);if(De.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(K.FRAMEBUFFER,De.__webglFramebuffer),Ae.copy(R.viewport),Fe.copy(R.scissor),it=R.scissorTest,Le.viewport(Ae),Le.scissor(Fe),Le.setScissorTest(it),$=-1;return}else if(De.__webglFramebuffer===void 0)lt.setupRenderTarget(R);else if(De.__hasExternalTextures)lt.rebindTextures(R,nt.get(R.texture).__webglTexture,nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const et=R.depthTexture;if(De.__boundDepthTexture!==et){if(et!==null&&nt.has(et)&&(R.width!==et.image.width||R.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(R)}}const Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Re=!0);const Qe=nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qe[j])?le=Qe[j][de]:le=Qe[j],ue=!0):R.samples>0&&lt.useMultisampledRTT(R)===!1?le=nt.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?le=Qe[de]:le=Qe,Ae.copy(R.viewport),Fe.copy(R.scissor),it=R.scissorTest}else Ae.copy(Se).multiplyScalar(Me).round(),Fe.copy(Ve).multiplyScalar(Me).round(),it=Dt;if(de!==0&&(le=L),Le.bindFramebuffer(K.FRAMEBUFFER,le)&&Le.drawBuffers(R,le),Le.viewport(Ae),Le.scissor(Fe),Le.setScissorTest(it),ue){const De=nt.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+j,De.__webglTexture,de)}else if(Re){const De=j;for(let Be=0;Be<R.textures.length;Be++){const Qe=nt.get(R.textures[Be]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Be,Qe.__webglTexture,de,De)}}else if(R!==null&&de!==0){const De=nt.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,De.__webglTexture,de)}$=-1};function Fn(R){const j=nt.get(R);return(j.__readFormat!==R.format||j.__readType!==R.type)&&(j.__readFormat=R.format,j.__readType=R.type,j.__formatReadable=Yt.textureFormatReadable(R.format),j.__typeReadable=Yt.textureTypeReadable(R.type)),j}this.readRenderTargetPixels=function(R,j,de,le,ue,Re,We,De=0){if(!(R&&R.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We]),Array.isArray(Be)&&(Be=Be[0]),Be){const Qe=Le.getBoundFramebuffer(K.READ_FRAMEBUFFER);Le.bindFramebuffer(K.READ_FRAMEBUFFER,Be);try{const et=R.textures[De],ht=et.format,ze=et.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+De);const xt=Fn(et);if(xt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-le&&de>=0&&de<=R.height-ue&&K.readPixels(j,de,le,ue,we.convert(ht),we.convert(ze),Re)}finally{Le.bindFramebuffer(K.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(R,j,de,le,ue,Re,We,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We]),Array.isArray(Be)&&(Be=Be[0]),Be)if(j>=0&&j<=R.width-le&&de>=0&&de<=R.height-ue){const Qe=Le.getBoundFramebuffer(K.READ_FRAMEBUFFER);Le.bindFramebuffer(K.READ_FRAMEBUFFER,Be);const et=R.textures[De],ht=et.format,ze=et.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+De);const xt=Fn(et);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const an=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,an),K.bufferData(K.PIXEL_PACK_BUFFER,Re.byteLength,K.STREAM_READ),K.readPixels(j,de,le,ue,we.convert(ht),we.convert(ze),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),Le.bindFramebuffer(K.READ_FRAMEBUFFER,Qe);const kt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await WE(K,kt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,an),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Re),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(an),K.deleteSync(kt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,de=0){const le=Math.pow(2,-de),ue=Math.floor(R.image.width*le),Re=Math.floor(R.image.height*le),We=j!==null?j.x:0,De=j!==null?j.y:0;lt.setTexture2D(R,0),Le.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,de,0,0,We,De,ue,Re),Le.unbindTexture()},this.copyTextureToTexture=function(R,j,de=null,le=null,ue=0,Re=0){let We,De,Be,Qe,et,ht,ze,xt,an;const kt=R.isCompressedTexture?R.mipmaps[Re]:R.image;if(de!==null)We=de.max.x-de.min.x,De=de.max.y-de.min.y,Be=de.isBox3?de.max.z-de.min.z:1,Qe=de.min.x,et=de.min.y,ht=de.isBox3?de.min.z:0;else{const pt=Math.pow(2,-ue);We=Math.floor(R.width*pt),De=Math.floor(R.height*pt),R.isDataArrayTexture?Be=kt.depth:R.isData3DTexture?Be=Math.floor(kt.depth*pt):Be=1,Qe=0,et=0,ht=0}le!==null?(ze=le.x,xt=le.y,an=le.z):(ze=0,xt=0,an=0);const Ct=we.convert(j.format),cn=we.convert(j.type);let qe;j.isData3DTexture?(lt.setTexture3D(j,0),qe=K.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(lt.setTexture2DArray(j,0),qe=K.TEXTURE_2D_ARRAY):(lt.setTexture2D(j,0),qe=K.TEXTURE_2D),Le.activeTexture(K.TEXTURE0),Le.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,j.flipY),Le.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Le.pixelStorei(K.UNPACK_ALIGNMENT,j.unpackAlignment);const Cn=Le.getParameter(K.UNPACK_ROW_LENGTH),Lt=Le.getParameter(K.UNPACK_IMAGE_HEIGHT),ya=Le.getParameter(K.UNPACK_SKIP_PIXELS),ct=Le.getParameter(K.UNPACK_SKIP_ROWS),Us=Le.getParameter(K.UNPACK_SKIP_IMAGES);Le.pixelStorei(K.UNPACK_ROW_LENGTH,kt.width),Le.pixelStorei(K.UNPACK_IMAGE_HEIGHT,kt.height),Le.pixelStorei(K.UNPACK_SKIP_PIXELS,Qe),Le.pixelStorei(K.UNPACK_SKIP_ROWS,et),Le.pixelStorei(K.UNPACK_SKIP_IMAGES,ht);const fi=R.isDataArrayTexture||R.isData3DTexture,Ti=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const pt=nt.get(R),Ft=nt.get(j),$n=nt.get(pt.__renderTarget),Qt=nt.get(Ft.__renderTarget);Le.bindFramebuffer(K.READ_FRAMEBUFFER,$n.__webglFramebuffer),Le.bindFramebuffer(K.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let un=0;un<Be;un++)fi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,nt.get(R).__webglTexture,ue,ht+un),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,nt.get(j).__webglTexture,Re,an+un)),K.blitFramebuffer(Qe,et,Qe+We,et+De,ze,xt,ze+We,xt+De,K.DEPTH_BUFFER_BIT,K.NEAREST);Le.bindFramebuffer(K.READ_FRAMEBUFFER,null),Le.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(ue!==0||R.isRenderTargetTexture||nt.has(R)){const pt=nt.get(R),Ft=nt.get(j);Le.bindFramebuffer(K.READ_FRAMEBUFFER,V),Le.bindFramebuffer(K.DRAW_FRAMEBUFFER,Z);for(let $n=0;$n<Be;$n++)fi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,pt.__webglTexture,ue,ht+$n):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,pt.__webglTexture,ue),Ti?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ft.__webglTexture,Re,an+$n):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ft.__webglTexture,Re),ue!==0?K.blitFramebuffer(Qe,et,Qe+We,et+De,ze,xt,ze+We,xt+De,K.COLOR_BUFFER_BIT,K.NEAREST):Ti?K.copyTexSubImage3D(qe,Re,ze,xt,an+$n,Qe,et,We,De):K.copyTexSubImage2D(qe,Re,ze,xt,Qe,et,We,De);Le.bindFramebuffer(K.READ_FRAMEBUFFER,null),Le.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Ti?R.isDataTexture||R.isData3DTexture?K.texSubImage3D(qe,Re,ze,xt,an,We,De,Be,Ct,cn,kt.data):j.isCompressedArrayTexture?K.compressedTexSubImage3D(qe,Re,ze,xt,an,kt.width,kt.height,Be,Ct,kt.data):K.texSubImage3D(qe,Re,ze,xt,an,We,De,Be,Ct,cn,kt):R.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Re,ze,xt,We,De,Ct,cn,kt.data):R.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Re,ze,xt,kt.width,kt.height,Ct,kt.data):K.texSubImage2D(K.TEXTURE_2D,Re,ze,xt,We,De,Ct,cn,kt);Le.pixelStorei(K.UNPACK_ROW_LENGTH,Cn),Le.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Lt),Le.pixelStorei(K.UNPACK_SKIP_PIXELS,ya),Le.pixelStorei(K.UNPACK_SKIP_ROWS,ct),Le.pixelStorei(K.UNPACK_SKIP_IMAGES,Us),Re===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&K.generateMipmap(qe),Le.unbindTexture()},this.initRenderTarget=function(R){nt.get(R).__webglFramebuffer===void 0&&lt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?lt.setTextureCube(R,0):R.isData3DTexture?lt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?lt.setTexture2DArray(R,0):lt.setTexture2D(R,0),Le.unbindTexture()},this.resetState=function(){Y=0,k=0,ee=null,Le.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(t),i.unpackColorSpace=Nt._getUnpackColorSpace()}}const Xv={type:"change"},xm={type:"start"},Ky={type:"end"},Ou=new Ny,jv=new za,kR=Math.cos(70*Mi.DEG2RAD),An=new ae,si=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},up=1e-6;class WR extends W2{constructor(t,i=null){super(t,i),this.state=It.NONE,this.target=new ae,this.cursor=new ae,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_o.ROTATE,MIDDLE:_o.DOLLY,RIGHT:_o.PAN},this.touches={ONE:go.ROTATE,TWO:go.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new ae,this._lastQuaternion=new Cs,this._lastTargetPosition=new ae,this._quat=new Cs().setFromUnitVectors(t.up,new ae(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mv,this._sphericalDelta=new Mv,this._scale=1,this._panOffset=new ae,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new ae,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jR.bind(this),this._onPointerDown=XR.bind(this),this._onPointerUp=qR.bind(this),this._onContextMenu=eC.bind(this),this._onMouseWheel=KR.bind(this),this._onKeyDown=QR.bind(this),this._onTouchStart=JR.bind(this),this._onTouchMove=$R.bind(this),this._onMouseDown=YR.bind(this),this._onMouseMove=ZR.bind(this),this._interceptControlDown=tC.bind(this),this._interceptControlUp=nC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=It.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Xv),this.update(),this.state=It.NONE}pan(t,i){this._pan(t,i),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const i=this.object.position;An.copy(i).sub(this.target),An.applyQuaternion(this._quat),this._spherical.setFromVector3(An),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=si:s>Math.PI&&(s-=si),l<-Math.PI?l+=si:l>Math.PI&&(l-=si),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=d!=this._spherical.radius}if(An.setFromSpherical(this._spherical),An.applyQuaternion(this._quatInverse),i.copy(this.target).add(An),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const m=An.length();d=this._clampDistance(m*this._scale);const h=m-d;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),f=!!h}else if(this.object.isOrthographicCamera){const m=new ae(this._mouse.x,this._mouse.y,0);m.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=h!==this.object.zoom;const p=new ae(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(m),this.object.updateMatrixWorld(),d=An.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(Ou.origin.copy(this.object.position),Ou.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ou.direction))<kR?this.object.lookAt(this.target):(jv.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ou.intersectPlane(jv,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>up||8*(1-this._lastQuaternion.dot(this.object.quaternion))>up||this._lastTargetPosition.distanceToSquared(this.target)>up?(this.dispatchEvent(Xv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?si/60*this.autoRotateSpeed*t:si/60/60*this.autoRotateSpeed}_getZoomScale(t){const i=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,i){An.setFromMatrixColumn(i,0),An.multiplyScalar(-t),this._panOffset.add(An)}_panUp(t,i){this.screenSpacePanning===!0?An.setFromMatrixColumn(i,1):(An.setFromMatrixColumn(i,0),An.crossVectors(this.object.up,An)),An.multiplyScalar(t),this._panOffset.add(An)}_pan(t,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;An.copy(l).sub(this.target);let f=An.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*f/s.clientHeight,this.object.matrix),this._panUp(2*i*f/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=t-s.left,f=i-s.top,d=s.width,m=s.height;this._mouse.x=l/d*2-1,this._mouse.y=-(f/m)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(si*this._rotateDelta.x/i.clientHeight),this._rotateUp(si*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let i=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),l=.5*(t.pageX+s.x),f=.5*(t.pageY+s.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(si*this._rotateDelta.x/i.clientHeight),this._rotateUp(si*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(t.pageX+i.x)*.5,m=(t.pageY+i.y)*.5;this._updateZoomParameters(d,m)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(t){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId)return!0;return!1}_trackPointer(t){let i=this._pointerPositions[t.pointerId];i===void 0&&(i=new ot,this._pointerPositions[t.pointerId]=i),i.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const i=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(t){const i=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function XR(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function jR(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function qR(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ky),this.state=It.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y});break}}function YR(o){let t;switch(o.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _o.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=It.DOLLY;break;case _o.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=It.ROTATE}break;case _o.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(xm)}function ZR(o){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function KR(o){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(o.preventDefault(),this.dispatchEvent(xm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Ky))}function QR(o){this.enabled!==!1&&this._handleKeyDown(o)}function JR(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case go.ROTATE:if(this.enableRotate===!1){this.state=It.NONE;break}this._handleTouchStartRotate(o),this.state=It.TOUCH_ROTATE;break;case go.PAN:if(this.enablePan===!1){this.state=It.NONE;break}this._handleTouchStartPan(o),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case go.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=It.TOUCH_DOLLY_PAN;break;case go.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(xm)}function $R(o){switch(this._trackPointer(o),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=It.NONE}}function eC(o){this.enabled!==!1&&o.preventDefault()}function tC(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nC(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iC(){const t=document.createElement("canvas");t.width=128,t.height=128;const i=t.getContext("2d");i.fillStyle="#808080",i.fillRect(0,0,128,128);const s=8;for(let f=0;f<128;f+=s)for(let d=0;d<128;d+=s){const m=f/s%2===0?0:s/2,h=(d+m)%128;i.fillStyle="#b4b4b4",i.beginPath(),i.ellipse(h,f+2,2.2,1.5,0,0,Math.PI*2),i.fill(),i.fillStyle="#525252",i.beginPath(),i.ellipse((h+4)%128,f+6,1.8,1.2,0,0,Math.PI*2),i.fill()}const l=new pm(t);return l.wrapS=Fl,l.wrapT=Fl,l.repeat.set(14,14),l.needsUpdate=!0,l}function aC(o,t,i,s,l){const d=document.createElement("canvas");d.width=512,d.height=512;const m=d.getContext("2d");m.clearRect(0,0,512,512);const h=()=>{m.clearRect(0,0,512,512);const _=o.trim().slice(0,6);if(!_)return;const g=new vt(i),b=.299*g.r+.587*g.g+.114*g.b>.58?"#0B1F3A":"#FFFFFF",E="#F26522";if(m.textAlign="center",m.textBaseline="middle",s==="embroidery"&&(m.shadowColor="rgba(0,0,0,0.28)",m.shadowBlur=4,m.shadowOffsetY=3),_.toUpperCase()==="WX")m.font="italic 900 170px Inter, Arial, sans-serif",m.fillStyle=b,m.fillText("W",512*.4,512*.46),m.fillStyle=E,m.fillText("X",512*.65,512*.46),m.font="700 34px Inter, Arial, sans-serif",m.fillStyle=b,m.letterSpacing="6px",m.fillText("WEARNEXT",512*.5,512*.72);else{const C=_.length<=2?175:_.length<=4?128:96;m.font=`800 ${C}px Inter, Arial, sans-serif`,m.fillStyle=b,m.fillText(_.toUpperCase(),512*.5,512*.48),m.fillStyle=E,m.fillRect(512*.26,512*.68,512*.48,12)}s==="embroidery"&&(m.shadowBlur=0,m.shadowOffsetY=0,m.strokeStyle="rgba(255,255,255,0.25)",m.lineWidth=2)},p=new pm(d);if(p.colorSpace=ri,p.anisotropy=4,t){const _=new Image;_.crossOrigin="anonymous",_.onload=()=>{m.clearRect(0,0,512,512);const g=Math.min(512*.8/_.width,512*.8/_.height),v=_.width*g,b=_.height*g;s==="embroidery"&&(m.shadowColor="rgba(0,0,0,0.22)",m.shadowBlur=5,m.shadowOffsetY=3),m.drawImage(_,(512-v)/2,(512-b)/2,v,b),p.needsUpdate=!0},_.onerror=()=>{h(),p.needsUpdate=!0},_.src=t}else h(),p.needsUpdate=!0;return p}function sC(o){const f=o==="slim"?.81:o==="relaxed"?.94:o==="athletic"?.85:.87,d=o==="slim"?.96:o==="relaxed"?1.07:o==="athletic"?1.08:1.01,m=o==="athletic"?1.14:o==="relaxed"?1.12:1.08,h=[],p=[],_=[];for(let v=0;v<=38;v++){const b=v/38,E=-1.42+b*2.65;let C,S;if(b<.35){const M=b/.35;C=Mi.lerp(.92*d,f,Math.sin(M*Math.PI/2)),S=Mi.lerp(.42,.39,M)}else if(b<.78){const M=(b-.35)/.43;C=Mi.lerp(f,d,M*M*(3-2*M)),S=Mi.lerp(.39,.49,Math.sin(M*Math.PI/2))}else{const M=(b-.78)/.22;C=Mi.lerp(d,.41,Math.pow(M,.85))*(1+(m-1.08)*(1-M)),S=Mi.lerp(.49,.34,M*M)}for(let M=0;M<=56;M++){const U=M/56,I=U*Math.PI*2,F=Math.sin(I),B=Math.cos(I),O=.015*(1-Math.pow(b,1.4)),y=Math.sin(I*7+b*2.5)*O+Math.cos(I*4-b*1.8)*(O*.6),N=B>0?1+.08*Math.sin(b*Math.PI)*B:.94,W=F*(C+y),H=B*(S*N+y*.7);let q=E;if(b>.84){const J=(b-.84)/.16,L=Math.max(0,B)*.16*J,V=Math.max(0,-B)*.04*J;q-=L+V}if(b<.08){const J=(.08-b)/.08;q-=.025*J*Math.cos(I*2)}h.push(W,q,H),p.push(U,b)}}for(let v=0;v<38;v++)for(let b=0;b<56;b++){const E=v*57+b,C=E+1,S=E+57,M=S+1;_.push(E,C,M),_.push(E,M,S)}const g=new ui;return g.setAttribute("position",new tn(h,3)),g.setAttribute("uv",new tn(p,2)),g.setIndex(_),g.computeVertexNormals(),g}function rC(o,t){const s=t?28:18,l=t?1.98:.86,f=[],d=[],m=[];for(let p=0;p<=s;p++){const _=p/s,g=_*l,v=Mi.lerp(.84,t?1.24:.96,Math.pow(_,.75)),b=o*(.85+Math.sin(v)*g*.88),E=.72-Math.cos(v)*g*.98-_*_*(t?.25:.08),C=t?_*_*.22-.02:-.02,S=Mi.lerp(.41,t?.2:.3,_),M=Mi.lerp(.39,t?.2:.29,_),U=new ae(o*Math.sin(v)*.88,-Math.cos(v)*.98-2*_*(t?.22:.06),t?.38*_:0).normalize(),I=new ae(0,0,1),F=new ae().crossVectors(U,I).normalize(),B=new ae().crossVectors(F,U).normalize();for(let O=0;O<=32;O++){const y=O/32*Math.PI*2,N=Math.sin(y*5+_*4)*.008*_,W=b+(F.x*Math.cos(y)*(S+N)+B.x*Math.sin(y)*(M+N)),H=E+(F.y*Math.cos(y)*(S+N)+B.y*Math.sin(y)*(M+N)),q=C+(F.z*Math.cos(y)*(S+N)+B.z*Math.sin(y)*(M+N));f.push(W,H,q),d.push(O/32,_)}}for(let p=0;p<s;p++)for(let _=0;_<32;_++){const g=p*33+_,v=g+1,b=g+33,E=b+1;o===1?(m.push(g,b,E),m.push(g,E,v)):(m.push(g,E,b),m.push(g,v,E))}const h=new ui;return h.setAttribute("position",new tn(f,3)),h.setAttribute("uv",new tn(d,2)),h.setIndex(m),h.computeVertexNormals(),h}function oC(o,t){const i=t?1.98:.86,s=t?1.24:.96,l=o*(.85+Math.sin(s)*i*.88),f=.72-Math.cos(s)*i*.98-(t?.25:.08),d=t?.22-.02:-.02,m=new ae(o*Math.sin(s)*.88,-Math.cos(s)*.98-2*(t?.22:.06),t?.38:0).normalize();return{center:new ae(l,f,d),dir:m,radius:t?.205:.302}}function po(o,t,i,s,l){const d=[],m=[],h=[],p=s,_=Math.PI*2-s;for(let v=0;v<=52;v++){const b=v/52,E=Mi.lerp(p,_,b),C=Math.sin(E),S=Math.cos(E),M=Math.max(0,S)*.14,U=o,I=t+l;d.push(C*U,i-M,S*(U*.84)),m.push(b,1),d.push(C*I,-M*1.15,S*(I*.84)),m.push(b,0)}for(let v=0;v<52;v++){const b=v*2,E=b+1,C=b+2,S=b+3;h.push(b,E,S),h.push(b,S,C)}const g=new ui;return g.setAttribute("position",new tn(d,3)),g.setAttribute("uv",new tn(m,2)),g.setIndex(h),g.computeVertexNormals(),g}function lC(){const i=[],s=[],l=[];for(let _=0;_<=12;_++){const g=_/12,v=.7+(g-.5)*.125,b=-1.42+v*2.65,E=Mi.lerp(.87,1.01,Math.min(1,Math.max(0,(v-.35)/.43))),C=Mi.lerp(.39,.49,Math.min(1,Math.max(0,(v-.35)/.43)));for(let S=0;S<=12;S++){const M=S/12,I=(.068+(M-.5)*.06)*Math.PI*2,F=Math.sin(I),B=Math.cos(I),O=1+.08*Math.sin(v*Math.PI)*B,y=F*E*1.015,N=B*C*O*1.015+.018;i.push(y,b,N),s.push(M,1-g)}}for(let _=0;_<12;_++)for(let g=0;g<12;g++){const v=_*13+g,b=v+1,E=v+13,C=E+1;l.push(v,b,C),l.push(v,C,E)}const p=new ui;return p.setAttribute("position",new tn(i,3)),p.setAttribute("uv",new tn(s,2)),p.setIndex(l),p.computeVertexNormals(),p}function cC({config:o}){const t=tt.useRef(null),i=tt.useRef(null),s=tt.useRef(null),l=tt.useRef(null),f=tt.useRef(null),d=tt.useRef(null),m=tt.useRef(null),[h,p]=tt.useState(!0),[_,g]=tt.useState("front"),v=tt.useRef(h);tt.useEffect(()=>{v.current=h,i.current&&(i.current.autoRotate=h)},[h]),tt.useEffect(()=>{const E=t.current;if(!E)return;const C=new y2,S=E.clientWidth||460,M=E.clientHeight||500,U=new Yi(34,S/M,.1,100);U.position.set(0,.35,6.2),s.current=U;const I=new VR({antialias:!0,alpha:!0,powerPreference:"high-performance"});I.setPixelRatio(Math.min(window.devicePixelRatio,2)),I.setSize(S,M),I.toneMapping=nm,I.toneMappingExposure=1.08,I.outputColorSpace=ri,E.appendChild(I.domElement);const F=new WR(U,I.domElement);F.enableDamping=!0,F.dampingFactor=.06,F.enablePan=!1,F.minDistance=3.8,F.maxDistance=8.4,F.minPolarAngle=Math.PI*.22,F.maxPolarAngle=Math.PI*.78,F.autoRotate=v.current,F.autoRotateSpeed=1.05,F.target.set(0,-.05,0),F.addEventListener("start",()=>{f.current=null}),i.current=F;const B=new z2(16777215,13293286,1.35);C.add(B);const O=new op(16775922,1.9);O.position.set(4.5,5.5,6),C.add(O);const y=new op(14478079,.9);y.position.set(-5,2.5,4),C.add(y);const N=new op(16772320,.75);N.position.set(0,4,-5.5),C.add(N);const W=document.createElement("canvas");W.width=256,W.height=256;const H=W.getContext("2d"),q=H.createRadialGradient(128,128,10,128,128,120);q.addColorStop(0,"rgba(11, 31, 58, 0.26)"),q.addColorStop(.55,"rgba(11, 31, 58, 0.10)"),q.addColorStop(1,"rgba(11, 31, 58, 0)"),H.fillStyle=q,H.fillRect(0,0,256,256);const J=new pm(W),L=new Gt(new Vl(3.2,1.3),new Qp({map:J,transparent:!0,depthWrite:!1}));L.rotation.x=-Math.PI/2,L.position.y=-1.78,C.add(L);const V=iC();d.current=V;const Z=new Rl;C.add(Z),l.current=Z;const Y=new ResizeObserver(()=>{if(!E)return;const re=E.clientWidth||460,Ae=E.clientHeight||500;U.aspect=re/Ae,U.updateProjectionMatrix(),I.setSize(re,Ae)});Y.observe(E);let k=0;const ee=new k2,$=()=>{k=requestAnimationFrame($);const re=ee.getElapsedTime();Z.position.y=Math.sin(re*1.4)*.045,f.current&&(U.position.lerp(f.current,.09),U.position.distanceTo(f.current)<.04&&(f.current=null)),F.update(),I.render(C,U)};return $(),()=>{cancelAnimationFrame(k),Y.disconnect(),F.dispose(),V.dispose(),J.dispose(),m.current&&m.current.dispose(),Z.traverse(re=>{re instanceof Gt&&(re.geometry.dispose(),Array.isArray(re.material)?re.material.forEach(Ae=>Ae.dispose()):re.material.dispose())}),I.dispose(),I.domElement.parentNode===E&&E.removeChild(I.domElement)}},[]),tt.useEffect(()=>{const E=l.current,C=d.current;if(!E||!C)return;for(;E.children.length>0;){const ee=E.children[0];E.remove(ee),ee instanceof Gt&&(ee.geometry.dispose(),Array.isArray(ee.material)?ee.material.forEach($=>$.dispose()):ee.material.dispose())}const S=(ee,$=ws)=>new P2({color:new vt(ee),roughness:.84,metalness:.02,sheen:.38,sheenRoughness:.72,sheenColor:new vt(ee).lerp(new vt("#ffffff"),.35),bumpMap:C,bumpScale:.012,side:$}),M=S(o.bodyColor,oi),U=S(o.sleevesColor,oi),I=S(o.collarColor,oi),F=S(o.cuffsColor,oi),B=S(o.innerColor,oi),O=sC(o.fitStyle),y=new Gt(O,M);E.add(y);const N=new $u(.915,.022,10,56),W=new Gt(N,M);W.rotation.x=Math.PI/2,W.scale.set(1.01,.455,1),W.position.y=-1.41,E.add(W);const H=new Ul(.395,.42,.34,40,1,!0),q=new Gt(H,B);q.scale.set(1,1,.82),q.position.set(0,1.07,-.02),E.add(q);const J=o.sleeveStyle==="full"||o.sleeveStyle==="full-rib",L=o.sleeveStyle==="half-tipping"||o.sleeveStyle==="full-rib"||o.sleeveStyle==="raglan";if([-1,1].forEach(ee=>{const $=rC(ee,J),re=new Gt($,U);E.add(re);const Ae=new Gt(new mm(.38,24,18),U);if(Ae.scale.set(o.sleeveStyle==="raglan"?1.18:.94,.88,.96),Ae.position.set(ee*.84,.74,-.01),E.add(Ae),L){const Fe=oC(ee,J),it=new Ul(Fe.radius*1.03,Fe.radius*1.01,J?.16:.125,32,1,!0),D=new Gt(it,F);D.position.copy(Fe.center),D.quaternion.setFromUnitVectors(new ae(0,1,0),Fe.dir),E.add(D)}}),o.collarStyle==="polo"||o.collarStyle==="zip-polo"){const ee=new Gt(po(.4,.425,.18,.22,.01),I);ee.position.set(0,1.14,0),E.add(ee);const $=new Gt(po(.42,.565,.14,.26,.055),I);$.position.set(0,1.19,0),E.add($);const re=new Gt(po(.555,.59,.028,.27,.06),F);re.position.set(0,1.18,0),E.add(re)}else if(o.collarStyle==="mandarin"){const ee=new Gt(po(.4,.415,.22,.18,.005),I);ee.position.set(0,1.12,0),E.add(ee);const $=new Gt(po(.4,.418,.03,.18,.005),F);$.position.set(0,1.32,0),E.add($)}else if(o.collarStyle==="crew"){const ee=new $u(.405,.052,16,48),$=new Gt(ee,I);$.rotation.x=Math.PI/2+.18,$.scale.set(1,.84,1),$.position.set(0,1.14,.01),E.add($)}else if(o.collarStyle==="vneck"){const ee=new Gt(po(.405,.44,.075,.55,.01),I);ee.position.set(0,1.13,0),E.add(ee);const $=new Gt(new pa(.065,.36,.045),I);$.position.set(-.11,.9,.38),$.rotation.z=-.52,$.rotation.x=-.18,E.add($);const re=new Gt(new pa(.065,.36,.045),I);re.position.set(.11,.9,.38),re.rotation.z=.52,re.rotation.x=-.18,E.add(re)}if(o.collarStyle==="polo"||o.collarStyle==="mandarin"||o.collarStyle==="zip-polo"){const ee=new pa(.155,.58,.045),$=new Gt(ee,o.buttonStyle==="concealed"?I:M);if($.position.set(0,.78,.445),$.rotation.x=-.14,E.add($),o.collarStyle==="zip-polo"){const re=new Gt(new pa(.022,.52,.022),new Wu({color:"#CBD5E1",metalness:.85,roughness:.25}));re.position.set(0,.79,.472),re.rotation.x=-.14,E.add(re);const Ae=new Gt(new pa(.045,.095,.024),new Wu({color:"#94A3B8",metalness:.9,roughness:.2}));Ae.position.set(0,.96,.456),E.add(Ae)}else{const re=o.buttonStyle==="3-button"?3:o.buttonStyle==="concealed"?0:2,Ae=o.buttonStyle==="contrast"?"#F26522":o.buttonStyle==="3-button"?"#1E293B":"#0B1F3A",Fe=new Wu({color:Ae,roughness:.28,metalness:.15});for(let it=0;it<re;it++){const D=new Ul(.032,.032,.018,20),ie=new Gt(D,Fe),ve=.94-it*(re===3?.165:.22);ie.position.set(0,ve,.454+it*.016),ie.rotation.x=Math.PI/2-.14,E.add(ie)}}}m.current&&m.current.dispose();const V=aC(o.logoText,o.logoImageUrl,o.bodyColor,o.logoMethod);m.current=V;const Z=lC(),Y=new Qp({map:V,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),k=new Gt(Z,Y);E.add(k)},[o]);const b=E=>{g(E),p(!1),E==="front"&&(f.current=new ae(0,.35,6.2)),E==="back"&&(f.current=new ae(0,.35,-6.2)),E==="side"&&(f.current=new ae(5.9,.35,1.4))};return T.jsxs("div",{className:"relative flex h-full w-full flex-col",children:[T.jsx("div",{ref:t,className:"relative min-h-[320px] w-full flex-1 cursor-grab active:cursor-grabbing","aria-label":"Interactive 3D customizable T-shirt preview"}),T.jsxs("div",{className:"pointer-events-none relative z-10 flex flex-col items-center gap-1.5 pb-3 pt-1",children:[T.jsxs("div",{className:"pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#0B1F3A]/10 bg-white/80 p-1 shadow-[0_6px_24px_rgba(11,31,58,0.08)] backdrop-blur-md",children:[["front","side","back"].map(E=>T.jsx("button",{type:"button",onClick:()=>b(E),className:`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-all duration-200 ${_===E?"bg-[#0B1F3A] text-white shadow-sm":"text-[#4B5C70] hover:bg-[#F1F5FA] hover:text-[#0B1F3A]"}`,children:E},E)),T.jsx("span",{className:"mx-0.5 h-4 w-px bg-[#0B1F3A]/12","aria-hidden":"true"}),T.jsxs("button",{type:"button",onClick:()=>p(E=>!E),className:"inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] transition-colors hover:bg-[#F1F5FA]",children:[h?T.jsx(w1,{className:"h-3 w-3 text-[#F26522]"}):T.jsx(D1,{className:"h-3 w-3 text-[#F26522]"}),h?"Spin":"Paused"]}),T.jsx("button",{type:"button",onClick:()=>{b("front"),p(!0)},"aria-label":"Reset camera view",className:"inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#0B1F3A] transition-colors hover:bg-[#F1F5FA]",children:T.jsx(ey,{className:"h-3.5 w-3.5"})})]}),T.jsx("p",{className:"text-[10px] font-medium tracking-wide text-[#4B5C70]/75",children:"Drag 360° · Scroll to zoom"})]})]})}const uC=[{id:"colors",label:"Shades",icon:T1},{id:"collar",label:"Collar",icon:G1},{id:"sleeves",label:"Sleeves",icon:_1},{id:"buttons",label:"Buttons",icon:e1},{id:"fabric",label:"Fabric",icon:p1},{id:"logo",label:"Logo",icon:$v},{id:"fit",label:"Fit",icon:O1},{id:"labels",label:"Labels",icon:q1}],fC=[{name:"WearNEXT",colors:{bodyColor:"#F5F6F8",sleevesColor:"#0B1F3A",collarColor:"#0B1F3A",cuffsColor:"#F26522",innerColor:"#F26522"}},{name:"Navy",colors:{bodyColor:"#0B1F3A",sleevesColor:"#0B1F3A",collarColor:"#173A63",cuffsColor:"#F26522",innerColor:"#F26522"}},{name:"Royal",colors:{bodyColor:"#1E5AA8",sleevesColor:"#0B1F3A",collarColor:"#0B1F3A",cuffsColor:"#FFFFFF",innerColor:"#F4B400"}},{name:"Charcoal",colors:{bodyColor:"#32373F",sleevesColor:"#212327",collarColor:"#212327",cuffsColor:"#B4885A",innerColor:"#B4885A"}},{name:"Orange",colors:{bodyColor:"#F26522",sleevesColor:"#0B1F3A",collarColor:"#0B1F3A",cuffsColor:"#FFFFFF",innerColor:"#FFFFFF"}}],dC=new Set(["#FFFFFF","#FAFAFC","#F5F6F8","#F0F1F4","#F8F6F0","#F3EFE6","#F0E9DA","#ECE4D2","#EDF2F7","#ECF5F2","#F8EFF0","#FDE000","#F6E642","#E4F030","#D8EC2B","#F6E59D","#EAD498","#E9E3D5","#E6DCC9","#EAECEF","#D4E6F6","#E1DAF2","#F6DEE3"]);function hC({onGoHome:o,onGoQuote:t}){var N,W,H,q,J;const[i,s]=tt.useState(Vx),[l,f]=tt.useState("colors"),[d,m]=tt.useState("body"),[h,p]=tt.useState("All"),[_,g]=tt.useState(""),[v,b]=tt.useState(null),E=tt.useRef(null);tt.useEffect(()=>{window.scrollTo({top:0,behavior:"auto"})},[]);const C=L=>{switch(L){case"body":return i.bodyColor;case"sleeves":return i.sleevesColor;case"collar":return i.collarColor;case"cuffs":return i.cuffsColor;case"inner":return i.innerColor}},S=(L,V)=>{s(Z=>({...Z,...L==="body"&&{bodyColor:V},...L==="sleeves"&&{sleevesColor:V},...L==="collar"&&{collarColor:V},...L==="cuffs"&&{cuffsColor:V},...L==="inner"&&{innerColor:V}}))},M=tt.useMemo(()=>{const L=_.trim().toLowerCase();return Ix.filter(V=>{const Z=h==="All"||V.family===h,Y=!L||V.name.toLowerCase().includes(L)||V.code.toLowerCase().includes(L)||V.hex.toLowerCase().includes(L);return Z&&Y})},[h,_]),U=C(d),I=Ix.find(L=>L.hex.toLowerCase()===U.toLowerCase())??null,F=L=>{var Y;const V=(Y=L.target.files)==null?void 0:Y[0];if(!V)return;const Z=new FileReader;Z.onload=()=>{typeof Z.result=="string"&&s(k=>({...k,logoImageUrl:Z.result}))},Z.readAsDataURL(V)},B=zx.find(L=>L.id===i.collarStyle),O=Gx.find(L=>L.id===i.sleeveStyle),y=Hx.find(L=>L.id===i.fabricId);return T.jsxs("div",{className:"flex w-full flex-col bg-[#F5F8FC] text-[#0B1F3A] lg:h-full lg:flex-row lg:overflow-hidden",children:[T.jsxs("div",{className:"relative flex min-h-[54vh] flex-1 flex-col overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#EBF1F8_100%)] lg:h-full lg:min-h-0",children:[T.jsxs("div",{className:"relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pt-3 sm:px-6 sm:pt-4",children:[T.jsxs("div",{className:"flex items-center gap-3",children:[T.jsxs("button",{type:"button",onClick:o,className:"inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0B1F3A]/12 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] shadow-sm backdrop-blur-md transition-all hover:border-[#0B1F3A]/30 hover:bg-white",children:[T.jsx(em,{className:"h-3.5 w-3.5"}),"Home"]}),T.jsx("div",{className:"leading-none",children:T.jsxs("h1",{className:"font-serif text-2xl tracking-tight text-[#0B1F3A] sm:text-3xl",children:["3D ",T.jsx("span",{className:"italic text-[#F26522]",children:"Customizer"})]})})]}),T.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-0.5",children:fC.map(L=>T.jsxs("button",{type:"button",onClick:()=>s(V=>({...V,...L.colors})),className:"inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#0B1F3A]/12 bg-white/85 px-2.5 py-1 text-[11px] font-medium text-[#0B1F3A] backdrop-blur-md transition-all hover:border-[#F26522]/55 hover:bg-white",children:[T.jsxs("span",{className:"flex -space-x-1",children:[T.jsx("span",{className:"h-2.5 w-2.5 rounded-full border border-black/20",style:{backgroundColor:L.colors.bodyColor}}),T.jsx("span",{className:"h-2.5 w-2.5 rounded-full border border-black/20",style:{backgroundColor:L.colors.sleevesColor}}),T.jsx("span",{className:"h-2.5 w-2.5 rounded-full border border-black/20",style:{backgroundColor:L.colors.cuffsColor}})]}),T.jsx("span",{className:"hidden sm:inline",children:L.name})]},L.name))})]}),T.jsx("div",{className:"relative z-10 flex flex-wrap items-center justify-center gap-1.5 px-4 pt-2 xl:absolute xl:top-1/2 xl:left-5 xl:-translate-y-1/2 xl:flex-col xl:items-start xl:pt-0",children:kx.map(L=>{const V=d===L.id;return T.jsxs("button",{type:"button",onClick:()=>{m(L.id),f("colors")},className:`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md transition-all ${V?"border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-md xl:translate-x-1":"border-[#0B1F3A]/12 bg-white/80 text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white"}`,children:[T.jsx("span",{className:"h-3 w-3 rounded-full border border-black/20",style:{backgroundColor:C(L.id)}}),L.label]},L.id)})}),T.jsx("div",{className:"relative flex-1 min-h-0",children:T.jsx(cC,{config:i})})]}),T.jsxs("aside",{className:"flex w-full shrink-0 flex-col border-t border-[#0B1F3A]/10 bg-white lg:h-full lg:w-[410px] lg:border-t-0 lg:border-l xl:w-[450px]",children:[T.jsx("div",{className:"grid grid-cols-4 gap-1.5 border-b border-[#0B1F3A]/8 bg-[#FAFCFF] p-3",children:uC.map(({id:L,label:V,icon:Z})=>{const Y=l===L;return T.jsxs("button",{type:"button",onClick:()=>f(L),className:`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-semibold transition-all duration-150 ${Y?"border-[#F26522] bg-[#0B1F3A] text-white shadow-sm":"border-transparent bg-white text-[#4B5C70] hover:border-[#0B1F3A]/12 hover:text-[#0B1F3A]"}`,children:[T.jsx(Z,{className:"h-4 w-4 text-[#F26522]",strokeWidth:2}),T.jsx("span",{children:V})]},L)})}),T.jsxs("div",{className:"flex-1 overflow-y-auto p-4 sm:p-5",children:[l==="colors"&&T.jsxs("div",{className:"space-y-3.5",children:[T.jsxs("div",{className:"flex items-center justify-between gap-2",children:[T.jsxs("div",{children:[T.jsxs("h2",{className:"font-serif text-2xl leading-none text-[#0B1F3A]",children:["Shade Card ",T.jsx("span",{className:"italic text-[#F26522]",children:"(108)"})]}),T.jsxs("p",{className:"mt-1 text-[11px] text-[#4B5C70]",children:["Painting:"," ",T.jsx("strong",{className:"text-[#0B1F3A]",children:(N=kx.find(L=>L.id===d))==null?void 0:N.label})]})]}),T.jsxs("div",{className:"inline-flex items-center gap-2 rounded-full border border-[#0B1F3A]/10 bg-[#F5F8FC] px-3 py-1 text-[11px]",children:[T.jsx("span",{className:"h-4 w-4 rounded-full border border-black/15",style:{backgroundColor:((W=v??I)==null?void 0:W.hex)??U}}),T.jsx("span",{className:"font-bold text-[#0B1F3A]",children:((H=v??I)==null?void 0:H.code)??U})]})]}),T.jsxs("div",{className:"relative",children:[T.jsx(P1,{className:"pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#4B5C70]"}),T.jsx("input",{type:"text",placeholder:"Search shade name, code or hex...",value:_,onChange:L=>g(L.target.value),className:"w-full rounded-full border border-[#0B1F3A]/12 bg-[#F5F8FC] py-2 pr-8 pl-9 text-xs text-[#0B1F3A] placeholder:text-[#4B5C70]/70 focus:border-[#F26522] focus:bg-white focus:outline-none"}),_&&T.jsx("button",{type:"button",onClick:()=>g(""),"aria-label":"Clear search",className:"absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[#4B5C70] hover:text-[#0B1F3A]",children:T.jsx(ju,{className:"h-3.5 w-3.5"})})]}),T.jsx("div",{className:"flex flex-wrap gap-1.5",children:aE.map(L=>{const V=h===L,Z=L==="All"?"All":L.split(" ")[0];return T.jsx("button",{type:"button",onClick:()=>p(L),className:`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-semibold transition-all ${V?"bg-[#F26522] text-white":"bg-[#F2F5F9] text-[#4B5C70] hover:bg-[#E5EBF3] hover:text-[#0B1F3A]"}`,children:Z},L)})}),T.jsxs("div",{className:"flex items-center justify-between rounded-xl bg-[#F5F8FC] px-3 py-2 text-xs",children:[T.jsx("span",{className:"font-semibold text-[#0B1F3A]",children:((q=v??I)==null?void 0:q.name)??"Custom Color"}),T.jsx("span",{className:"font-mono text-[11px] text-[#4B5C70]",children:((J=v??I)==null?void 0:J.hex)??U})]}),T.jsx("div",{className:"grid grid-cols-6 gap-2",children:M.map(L=>{const V=U.toLowerCase()===L.hex.toLowerCase();return T.jsx("button",{type:"button",title:`${L.name} (${L.code}) — ${L.hex}`,onMouseEnter:()=>b(L),onMouseLeave:()=>b(null),onClick:()=>S(d,L.hex),className:`group flex aspect-square cursor-pointer items-center justify-center rounded-lg border transition-all duration-100 hover:scale-110 ${V?"border-[#F26522] ring-2 ring-[#F26522]/60 ring-offset-1":"border-black/12"}`,style:{backgroundColor:L.hex},children:V&&T.jsx(eo,{className:"h-4 w-4",style:{color:dC.has(L.hex)?"#0B1F3A":"#FFFFFF"},strokeWidth:3})},L.code)})})]}),l==="collar"&&T.jsxs("div",{className:"space-y-3",children:[T.jsxs("h2",{className:"font-serif text-2xl text-[#0B1F3A]",children:["Collar ",T.jsx("span",{className:"italic text-[#F26522]",children:"Styles"})]}),T.jsx("div",{className:"space-y-2",children:zx.map(L=>{const V=i.collarStyle===L.id;return T.jsxs("button",{type:"button",onClick:()=>s(Z=>({...Z,collarStyle:L.id})),className:`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${V?"border-[#F26522] bg-[#0B1F3A] text-white shadow-sm":"border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white"}`,children:[T.jsxs("div",{children:[T.jsx("p",{className:"text-sm font-bold",children:L.label}),T.jsx("p",{className:`mt-0.5 text-xs ${V?"text-white/75":"text-[#4B5C70]"}`,children:L.detail})]}),V&&T.jsx(eo,{className:"h-4 w-4 shrink-0 text-[#F26522]"})]},L.id)})})]}),l==="sleeves"&&T.jsxs("div",{className:"space-y-3",children:[T.jsxs("h2",{className:"font-serif text-2xl text-[#0B1F3A]",children:["Sleeve ",T.jsx("span",{className:"italic text-[#F26522]",children:"Options"})]}),T.jsx("div",{className:"space-y-2",children:Gx.map(L=>{const V=i.sleeveStyle===L.id;return T.jsxs("button",{type:"button",onClick:()=>s(Z=>({...Z,sleeveStyle:L.id})),className:`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${V?"border-[#F26522] bg-[#0B1F3A] text-white shadow-sm":"border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white"}`,children:[T.jsxs("div",{children:[T.jsx("p",{className:"text-sm font-bold",children:L.label}),T.jsx("p",{className:`mt-0.5 text-xs ${V?"text-white/75":"text-[#4B5C70]"}`,children:L.detail})]}),V&&T.jsx(eo,{className:"h-4 w-4 shrink-0 text-[#F26522]"})]},L.id)})})]}),l==="buttons"&&T.jsxs("div",{className:"space-y-3",children:[T.jsxs("h2",{className:"font-serif text-2xl text-[#0B1F3A]",children:["Buttons & ",T.jsx("span",{className:"italic text-[#F26522]",children:"Placket"})]}),T.jsx("div",{className:"space-y-2.5",children:sE.map(L=>{const V=i.buttonStyle===L.id;return T.jsxs("button",{type:"button",onClick:()=>s(Z=>({...Z,buttonStyle:L.id})),className:`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${V?"border-[#F26522] bg-[#0B1F3A] text-white shadow-sm":"border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white"}`,children:[T.jsxs("div",{className:"flex items-center gap-3",children:[T.jsx("span",{className:"h-7 w-7 rounded-full border-2 border-black/15 shadow-inner",style:{backgroundColor:L.color}}),T.jsxs("div",{children:[T.jsx("p",{className:"text-sm font-bold",children:L.label}),T.jsx("p",{className:`text-xs ${V?"text-white/70":"text-[#4B5C70]"}`,children:L.count===0?"Concealed clean finish":`${L.count} buttons`})]})]}),V&&T.jsx(eo,{className:"h-4 w-4 shrink-0 text-[#F26522]"})]},L.id)})})]}),l==="fabric"&&T.jsxs("div",{className:"space-y-3",children:[T.jsxs("h2",{className:"font-serif text-2xl text-[#0B1F3A]",children:["Fabrics & ",T.jsx("span",{className:"italic text-[#F26522]",children:"GSM"})]}),T.jsx("div",{className:"space-y-2",children:Hx.map(L=>{const V=i.fabricId===L.id;return T.jsxs("button",{type:"button",onClick:()=>s(Z=>({...Z,fabricId:L.id})),className:`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${V?"border-[#F26522] bg-[#0B1F3A] text-white shadow-sm":"border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white"}`,children:[T.jsxs("div",{children:[T.jsx("p",{className:"text-sm font-bold",children:L.label}),T.jsx("p",{className:`mt-0.5 text-xs ${V?"text-white/75":"text-[#4B5C70]"}`,children:L.finish})]}),T.jsx("span",{className:`rounded-full px-2.5 py-1 text-[10px] font-bold ${V?"bg-[#F26522] text-white":"bg-[#F26522]/10 text-[#D95316]"}`,children:L.gsm})]},L.id)})})]}),l==="logo"&&T.jsxs("div",{className:"space-y-4",children:[T.jsxs("h2",{className:"font-serif text-2xl text-[#0B1F3A]",children:["Logo ",T.jsx("span",{className:"italic text-[#F26522]",children:"Branding"})]}),T.jsxs("div",{className:"space-y-2.5",children:[T.jsx("label",{className:"block text-[11px] font-bold uppercase tracking-wider text-[#4B5C70]",children:"Chest Monogram Text"}),T.jsx("input",{type:"text",maxLength:6,placeholder:"e.g. WX",value:i.logoText,onChange:L=>s(V=>({...V,logoText:L.target.value,logoImageUrl:null})),className:"w-full rounded-xl border border-[#0B1F3A]/15 bg-[#F8FAFC] px-4 py-2.5 text-sm font-bold uppercase text-[#0B1F3A] focus:border-[#F26522] focus:bg-white focus:outline-none"}),T.jsx("input",{ref:E,type:"file",accept:"image/png,image/jpeg,image/svg+xml,image/webp",onChange:F,className:"hidden"}),T.jsxs("div",{className:"flex items-center gap-2",children:[T.jsxs("button",{type:"button",onClick:()=>{var L;return(L=E.current)==null?void 0:L.click()},className:"inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F26522] px-4 py-2.5 text-xs font-semibold text-white transition-transform hover:scale-[1.02]",children:[T.jsx($v,{className:"h-4 w-4"}),"Upload Logo Image"]}),i.logoImageUrl&&T.jsxs("button",{type:"button",onClick:()=>s(L=>({...L,logoImageUrl:null})),className:"inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#0B1F3A]/15 px-3 py-2.5 text-xs font-semibold text-[#0B1F3A]",children:[T.jsx(ju,{className:"h-3.5 w-3.5"}),"Clear"]})]})]}),T.jsxs("div",{className:"space-y-2",children:[T.jsx("p",{className:"text-[11px] font-bold uppercase tracking-wider text-[#4B5C70]",children:"Finish Method"}),T.jsx("div",{className:"grid grid-cols-2 gap-2",children:oE.map(L=>{const V=i.logoMethod===L.id;return T.jsxs("button",{type:"button",onClick:()=>s(Z=>({...Z,logoMethod:L.id})),className:`cursor-pointer rounded-xl border p-3 text-left transition-all ${V?"border-[#F26522] bg-[#0B1F3A] text-white":"border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45"}`,children:[T.jsx("p",{className:"text-xs font-bold",children:L.label}),T.jsx("p",{className:`mt-0.5 text-[10px] ${V?"text-white/70":"text-[#4B5C70]"}`,children:L.detail})]},L.id)})})]})]}),l==="fit"&&T.jsxs("div",{className:"space-y-3",children:[T.jsxs("h2",{className:"font-serif text-2xl text-[#0B1F3A]",children:["Stitching & ",T.jsx("span",{className:"italic text-[#F26522]",children:"Fit"})]}),T.jsx("div",{className:"space-y-2",children:lE.map(L=>{const V=i.fitStyle===L.id;return T.jsxs("button",{type:"button",onClick:()=>s(Z=>({...Z,fitStyle:L.id})),className:`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${V?"border-[#F26522] bg-[#0B1F3A] text-white shadow-sm":"border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white"}`,children:[T.jsxs("div",{children:[T.jsx("p",{className:"text-sm font-bold",children:L.label}),T.jsx("p",{className:`mt-0.5 text-xs ${V?"text-white/75":"text-[#4B5C70]"}`,children:L.detail})]}),V&&T.jsx(eo,{className:"h-4 w-4 shrink-0 text-[#F26522]"})]},L.id)})})]}),l==="labels"&&T.jsxs("div",{className:"space-y-3",children:[T.jsxs("h2",{className:"font-serif text-2xl text-[#0B1F3A]",children:["Labels & ",T.jsx("span",{className:"italic text-[#F26522]",children:"Branding"})]}),T.jsx("div",{className:"space-y-2",children:rE.map(L=>{const V=i.labelType===L;return T.jsxs("button",{type:"button",onClick:()=>s(Z=>({...Z,labelType:L})),className:`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left text-sm font-semibold transition-all ${V?"border-[#F26522] bg-[#0B1F3A] text-white shadow-sm":"border-[#0B1F3A]/10 bg-[#F8FAFC] text-[#0B1F3A] hover:border-[#F26522]/45 hover:bg-white"}`,children:[T.jsx("span",{children:L}),V&&T.jsx(eo,{className:"h-4 w-4 shrink-0 text-[#F26522]"})]},L)})})]})]}),T.jsxs("div",{className:"border-t border-[#0B1F3A]/10 bg-[#FAFCFF] px-4 py-3.5",children:[T.jsxs("p",{className:"mb-2.5 truncate text-[11px] font-medium text-[#4B5C70]",children:[B==null?void 0:B.label," · ",O==null?void 0:O.label," · ",y==null?void 0:y.label," (",y==null?void 0:y.gsm,")"]}),T.jsxs("div",{className:"flex items-center gap-2",children:[T.jsx("button",{type:"button",onClick:()=>s(Vx),title:"Reset design",className:"inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0B1F3A]/15 bg-white text-[#0B1F3A] transition-colors hover:border-[#0B1F3A]/40",children:T.jsx(ey,{className:"h-4 w-4"})}),T.jsxs("button",{type:"button",onClick:t,className:"shimmer-bar relative inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F26522] px-5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#D95316]",children:[T.jsx(ty,{className:"h-4 w-4"}),"Request Quote"]})]})]})]})]})}const qv=["Custom Manufacturing","Bulk Orders","15+ Years Experience"];function pC({onExploreProducts:o}){return T.jsxs("section",{id:"home",className:"relative z-10 flex flex-col items-center justify-center px-6 pb-32 text-center",style:{paddingTop:"calc(8rem - 75px)"},children:[T.jsxs("div",{className:"animate-fade-rise mb-6 inline-flex items-center gap-2 rounded-full border border-[#0B1F3A]/12 bg-white/45 px-4 py-1.5 text-xs font-medium tracking-wide text-[#0B1F3A] uppercase backdrop-blur-md",children:[T.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#F26522]","aria-hidden":"true"}),"Your Trusted Partner in Uniform & Corporate Wear"]}),T.jsxs("h1",{className:"animate-fade-rise max-w-7xl font-serif text-5xl font-normal leading-[0.95] tracking-[-2.46px] text-[#0B1F3A] sm:text-7xl md:text-8xl",children:["Dress Your Team",T.jsx("br",{}),T.jsx("span",{className:"italic text-[#F26522]",children:"for Success."})]}),T.jsx("p",{className:"animate-fade-rise-delay mt-6 max-w-3xl text-lg font-medium tracking-tight text-[#0B1F3A] sm:text-xl",children:"Premium Uniforms & Corporate Apparel, Made for Your Brand."}),T.jsxs("div",{className:"animate-fade-rise-delay-2 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row",children:[T.jsx("a",{href:"#products",onClick:t=>{o&&(t.preventDefault(),o())},className:"inline-flex w-full items-center justify-center rounded-full bg-[#0B1F3A] px-10 py-4 text-base font-medium text-[#FFFFFF] shadow-sm transition-all duration-200 hover:scale-[1.03] hover:bg-[#07162A] sm:w-auto",children:"Explore Our Products"}),T.jsx("a",{href:"#quote",className:"inline-flex w-full items-center justify-center rounded-full bg-[#F26522] px-10 py-4 text-base font-medium text-[#FFFFFF] shadow-sm transition-all duration-200 hover:scale-[1.03] hover:bg-[#D95316] sm:w-auto",children:"Get a Free Quote"})]}),T.jsx("div",{className:"animate-fade-rise-delay-3 mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-full border border-[#0B1F3A]/12 bg-white/45 px-6 py-3 text-xs font-medium text-[#0B1F3A] shadow-[0_4px_20px_rgba(11,31,58,0.06)] backdrop-blur-md sm:text-sm",children:qv.map((t,i)=>T.jsxs("span",{className:"inline-flex items-center gap-5",children:[T.jsx("span",{children:t}),i<qv.length-1&&T.jsx("span",{className:"h-1 w-1 rounded-full bg-[#F26522]","aria-hidden":"true"})]},t))}),T.jsx("p",{className:"animate-fade-rise-delay-3 mt-4 text-xs tracking-wide text-[#0B1F3A]/75 sm:text-sm",children:"Quality uniforms. Professional identity. Perfect fit."})]})}const Yv=[{label:"Home",key:"home",href:"#home"},{label:"Products",key:"products",href:"#products"},{label:"Customization",key:"customization",href:"#/customization"},{label:"Industries",key:"industries",href:"#industries"},{label:"About",key:"about",href:"#about"},{label:"Contact",key:"contact",href:"#contact"}];function fp({activeRoute:o="home",onGoHome:t,onGoProducts:i,onGoCustomization:s,onGoSection:l}){const[f,d]=tt.useState(!1),m=(p,_)=>{_==="home"&&t?(p.preventDefault(),t()):_==="products"&&i?(p.preventDefault(),i()):_==="customization"&&s?(p.preventDefault(),s()):l&&(p.preventDefault(),l(_)),d(!1)},h=p=>{l&&(p.preventDefault(),l("quote")),d(!1)};return T.jsxs("header",{className:"relative z-20 w-full",children:[T.jsxs("nav",{"aria-label":"Primary",className:"mx-auto flex max-w-7xl items-center justify-between px-8 py-6",children:[T.jsxs("a",{href:"#home",onClick:p=>m(p,"home"),className:"font-serif text-3xl tracking-tight text-[#0B1F3A] whitespace-nowrap",children:["WearNEXT ",T.jsx("span",{className:"italic text-[#F26522]",children:"Fabs"})]}),T.jsx("div",{className:"hidden items-center gap-7 lg:flex",children:Yv.map(p=>{const _=p.key==="home"&&o==="home"||p.key==="products"&&o==="products"||p.key==="customization"&&o==="customization";return T.jsx("a",{href:p.href,onClick:g=>m(g,p.key),className:`text-sm font-medium whitespace-nowrap transition-colors duration-200 ${_?"text-[#0B1F3A]":"text-[#4B5C70] hover:text-[#F26522]"}`,children:p.label},p.label)})}),T.jsx("div",{className:"hidden lg:block",children:T.jsx("a",{href:"#quote",onClick:h,className:"inline-flex items-center justify-center rounded-full bg-[#0B1F3A] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] whitespace-nowrap transition-all duration-200 hover:scale-[1.03] hover:bg-[#07162A]",children:"Get a Free Quote"})}),T.jsx("button",{type:"button",onClick:()=>d(p=>!p),"aria-expanded":f,"aria-label":"Toggle navigation menu",className:"inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1F3A]/15 bg-white/80 text-[#0B1F3A] backdrop-blur-md transition-colors hover:bg-white lg:hidden",children:f?T.jsx(ju,{className:"h-5 w-5"}):T.jsx(b1,{className:"h-5 w-5"})})]}),f&&T.jsx("div",{className:"mx-6 mb-4 rounded-2xl border border-[#0B1F3A]/12 bg-white/75 p-6 shadow-sm backdrop-blur-xl lg:hidden",children:T.jsxs("div",{className:"flex flex-col gap-4",children:[Yv.map(p=>{const _=p.key==="home"&&o==="home"||p.key==="products"&&o==="products"||p.key==="customization"&&o==="customization";return T.jsx("a",{href:p.href,onClick:g=>m(g,p.key),className:`text-sm font-medium transition-colors duration-200 ${_?"text-[#0B1F3A]":"text-[#4B5C70] hover:text-[#F26522]"}`,children:p.label},p.label)}),T.jsx("a",{href:"#quote",onClick:h,className:"mt-2 inline-flex items-center justify-center rounded-full bg-[#F26522] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] transition-all duration-200 hover:scale-[1.03] hover:bg-[#D95316]",children:"Get a Free Quote"})]})})]})}const mC=["All","Uniforms","Apparel","Fabrics & Extras"],ha=[{id:1,slug:"school-uniforms",name:"School Uniforms",ghostText:"SCHOOL UNIFORMS",category:"Uniforms",image:"/products/01-school-uniforms.png",bg:"#16325B",panel:"#1E4174",shortDescription:"Durable, breathable school shirts, pinafores, trousers, and ties tailored for all-day student comfort and wash-after-wash crispness.",fullDescription:"Crafted from colorfast cotton-poly blends that withstand daily classroom wear and frequent washing. We manufacture complete institutional sets—including shirts, skirts, pinafores, trousers, blazers, belts, and house ties—with custom school crest embroidery.",specs:["Colorfast Twill & Poplin","Custom Crest Embroidery","Full Size Range","Bulk Ready"],sectors:["Schools","Colleges"]},{id:2,slug:"corporate-shirts",name:"Corporate Shirts",ghostText:"CORPORATE SHIRTS",category:"Uniforms",image:"/products/02-corporate-shirts.png",bg:"#244B7A",panel:"#2F5E96",shortDescription:"Sharp, tailored formal office shirts in breathable cotton poplin and easy-care blends—finished with crisp collars and subtle brand embroidery.",fullDescription:"Designed to give teams a cohesive, executive presence from front desk to boardroom. Our corporate shirts feature precision stitching, wrinkle-resistant finishes, custom sleeve and collar options, and clean monogram or logo embroidery.",specs:["100% Cotton / PC Blends","Wrinkle-Resistant","Men & Women Cuts","Logo Embroidery"],sectors:["Corporate Offices","Banks & Showrooms"]},{id:3,slug:"corporate-t-shirts",name:"Corporate T-Shirts",ghostText:"CORPORATE T-SHIRTS",category:"Apparel",image:"/products/03-corporate-tshirts.png",bg:"#E86222",panel:"#F07B42",shortDescription:"Premium pique polo and round-neck team T-shirts with custom collar tipping, breathable knit fabric, and high-precision brand printing.",fullDescription:"Ideal for daily smart-casual uniforms, onboarding kits, trade shows, and corporate events. Choose from rich cotton pique, dry-fit polyester, or honeycomb knits customized with Pantone-matched trims, piping, embroidery, or DTF/screen prints.",specs:["Cotton Pique & Dry-Fit","Custom Collar Tipping","180–240 GSM","Print & Embroidery"],sectors:["Corporate Teams","Events & Retail"]},{id:4,slug:"workwear-industrial-uniforms",name:"Workwear & Industrial Uniforms",ghostText:"WORKWEAR",category:"Uniforms",image:"/products/04-workwear-industrial.png",bg:"#1B3A34",panel:"#264E46",shortDescription:"Heavy-duty high-visibility safety shirts, coveralls, and factory uniforms engineered with reinforced seams and reflective safety bands.",fullDescription:"Built for demanding shop floors, logistics hubs, and construction sites. Our industrial workwear combines tough cotton drill and fire/stain-resistant options with 3M-grade reflective taping, utility pockets, and triple-stitched durability.",specs:["Hi-Vis Reflective Tape","Heavy-Duty Twill Drill","Reinforced Stitching","Safety Compliant"],sectors:["Factories","Construction & Logistics"]},{id:5,slug:"hoodies-sweatshirts",name:"Hoodies & Sweatshirts",ghostText:"HOODIES",category:"Apparel",image:"/products/05-hoodies-sweatshirts.png",bg:"#2E3B6E",panel:"#3B4C8A",shortDescription:"Plush brushed-fleece hoodies and crew-neck sweatshirts designed for campus wear, tech teams, and winter corporate branding.",fullDescription:"Warm, structured, and built to hold their shape after repeated washes. Manufactured in heavy 300–380 GSM cotton fleece with double-lined hoods, sturdy ribbing, kangaroo pockets, and custom chest or back branding.",specs:["300–380 GSM Fleece","Pre-Shrunk Cotton","Double-Layer Hood","Custom Branding"],sectors:["Colleges","Corporate & Tech Teams"]},{id:6,slug:"jackets-wind-cheaters",name:"Jackets & Wind-Cheaters",ghostText:"JACKETS",category:"Apparel",image:"/products/06-jackets-windcheaters.png",bg:"#1F2D3D",panel:"#2C3F54",shortDescription:"Weather-ready softshell jackets and lightweight zip-up wind-cheaters with clean corporate silhouettes and water-repellent shells.",fullDescription:"Keep outdoor staff, field teams, and executives comfortable in wind and light rain without compromising brand identity. Available in padded, fleece-lined, and breathable mesh-lined variants with concealed pockets and custom zippers.",specs:["Water-Repellent Shell","Wind-Resistant","Zippered Pockets","Breathable Lining"],sectors:["Field Teams","Corporate & Logistics"]},{id:7,slug:"scrubs-healthcare-uniforms",name:"Scrubs & Healthcare Uniforms",ghostText:"HEALTHCARE",category:"Uniforms",image:"/products/07-scrubs-healthcare.png",bg:"#0E6B8A",panel:"#1884A8",shortDescription:"Hygienic, breathable medical scrubs, lab coats, and nursing tunics with functional pockets and optional antimicrobial finishes.",fullDescription:"Engineered for long hospital shifts with four-way comfort, easy stain release, and soft skin-friendly weaves. We supply color-coded department scrubs, doctor coats, ward uniforms, and patient gowns with crisp institutional embroidery.",specs:["Antimicrobial Option","Breathable Weave","Utility Pockets","Color-Coded Sets"],sectors:["Hospitals","Clinics & Labs"]},{id:8,slug:"chef-hospitality-wear",name:"Chef & Hospitality Wear",ghostText:"CHEF WEAR",category:"Uniforms",image:"/products/08-chef-hospitality.png",bg:"#8C3B2B",panel:"#A84B39",shortDescription:"Crisp double-breasted chef coats, aprons, housekeeping sets, and front-office attire crafted for luxury hotels and culinary kitchens.",fullDescription:"Heat-tolerant, stain-resistant, and tailored for effortless movement during peak service hours. From classic knotted-button chef coats and pleated toques to banquet waistcoats and spa attire, every piece elevates guest impressions.",specs:["Heat-Tolerant Cotton","Stain-Release Finish","Double-Breasted Cut","Apron & Hat Sets"],sectors:["Hotels","Restaurants & Catering"]},{id:9,slug:"caps-promotional-wear",name:"Caps & Promotional Wear",ghostText:"PROMO WEAR",category:"Apparel",image:"/products/09-caps-promotional.png",bg:"#C86D2D",panel:"#DC8243",shortDescription:"Custom-embroidered baseball caps, canvas tote bags, and event merchandise built to amplify brand visibility at scale.",fullDescription:"Complete your promotional campaigns, product launches, and corporate gifting kits with coordinated caps, eco-friendly canvas totes, drawstring bags, and event wear—all Pantone-matched and branded with clean embroidery or printing.",specs:["6-Panel Structured Caps","Heavy Canvas Totes","3D & Flat Embroidery","Campaign Bulk Packs"],sectors:["Events","Corporate & Retail"]},{id:10,slug:"ready-to-use-fabric",name:"Ready to Use Fabric",ghostText:"READY FABRIC",category:"Fabrics & Extras",image:"/products/10-ready-to-use-fabric.png",bg:"#3B4D70",panel:"#4C628C",shortDescription:"Stocked bulk rolls of premium cotton, poly-viscose, twill, suiting, and shirting fabrics ready for immediate stitching and dispatch.",fullDescription:"Skip long mill lead times with our ready-stock uniform fabric library. Available in rich solids, checks, stripes, and custom corporate shades—ideal for garment units, institutions, and repeat uniform replenishment programs.",specs:["Ready Bulk Stock","Shirting & Suiting","Shade Consistency","Fast Mill Dispatch"],sectors:["Institutions","Tailors & Garment Units"]},{id:11,slug:"special-finish",name:"Special Finish",ghostText:"SPECIAL FINISH",category:"Fabrics & Extras",image:"/products/11-special-finish.png",bg:"#0D2B4E",panel:"#173E6D",shortDescription:"Performance-treated textiles featuring water-repellent, stain-resistant, wrinkle-free, UV-protective, and antimicrobial finishes.",fullDescription:"Upgrade standard uniforms with engineered textile protection tailored to your environment. Our special finishing treatments extend garment lifespan, boost wearer hygiene and comfort, and reduce daily maintenance across high-usage teams.",specs:["Water & Stain Repellent","Antimicrobial Shield","Easy-Iron Wrinkle Free","Lab-Tested Durability"],sectors:["Healthcare","Hospitality & Industry"]},{id:12,slug:"customised-stationery",name:"Customised Stationery",ghostText:"STATIONERY",category:"Fabrics & Extras",image:"/products/12-customised-stationery.png",bg:"#D95A2B",panel:"#E57147",shortDescription:"Branded diaries, lanyards, ID holders, presentation folders, and corporate pens crafted to complete your onboarding and event kits.",fullDescription:"Deliver a cohesive brand experience beyond apparel. We design and supply custom-branded leatherette notebooks, satin/woven lanyards, ID badges, welcome folders, and executive pens matching your uniform colors and logo.",specs:["Branded Diaries & Pens","Woven ID Lanyards","Welcome Kit Bundling","Custom Logo Foil/Print"],sectors:["Corporate Onboarding","Schools & Conferences"]}],gC=`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E")`,sr="cubic-bezier(0.4, 0, 0.2, 1)",Es=650,Zv=3e3;function _C({onOpenProducts:o}){const[t,i]=tt.useState(0),[s,l]=tt.useState(!1),[f,d]=tt.useState(()=>typeof window<"u"?window.innerWidth<640:!1),m=tt.useRef(null),h=ha.length,p=ha[t];tt.useEffect(()=>{ha.forEach(({image:C})=>{const S=new Image;S.src=C})},[]),tt.useEffect(()=>{const C=()=>{d(window.innerWidth<640)};return window.addEventListener("resize",C),()=>window.removeEventListener("resize",C)},[]),tt.useEffect(()=>()=>{m.current!==null&&clearTimeout(m.current)},[]);const _=C=>{s||(l(!0),i(S=>C==="next"?(S+1)%h:(S-1+h)%h),m.current!==null&&clearTimeout(m.current),m.current=setTimeout(()=>{l(!1)},Es))};tt.useEffect(()=>{const C=setTimeout(()=>{i(S=>(S+1)%h)},Zv);return()=>clearTimeout(C)},[t,h]);const g=C=>C===t?"center":C===(t-1+h)%h?"left":C===(t+1)%h?"right":C===(t+2)%h?"back":"hidden",v=C=>{const S={position:"absolute",aspectRatio:"0.68 / 1",transition:`transform ${Es}ms ${sr}, filter ${Es}ms ${sr}, opacity ${Es}ms ${sr}, left ${Es}ms ${sr}, height ${Es}ms ${sr}, bottom ${Es}ms ${sr}`,willChange:"transform, filter, opacity"};switch(C){case"center":return{...S,transform:`translateX(-50%) scale(${f?1.15:1.18})`,filter:"blur(0px)",opacity:1,zIndex:20,left:"50%",height:f?"54%":"76%",bottom:f?"22%":"0%",cursor:"pointer"};case"left":return{...S,transform:"translateX(-50%) scale(1)",filter:"blur(2px)",opacity:.78,zIndex:10,left:f?"16%":"22%",height:f?"20%":"36%",bottom:f?"34%":"14%",cursor:"pointer"};case"right":return{...S,transform:"translateX(-50%) scale(1)",filter:"blur(2px)",opacity:.78,zIndex:10,left:f?"84%":"78%",height:f?"20%":"36%",bottom:f?"34%":"14%",cursor:"pointer"};case"back":return{...S,transform:"translateX(-50%) scale(0.92)",filter:"blur(4px)",opacity:.45,zIndex:5,left:"50%",height:f?"16%":"28%",bottom:f?"36%":"16%",cursor:"pointer"};case"hidden":return{...S,transform:"translateX(-50%) scale(0.75)",filter:"blur(6px)",opacity:0,zIndex:1,left:"50%",height:"20%",bottom:"16%",pointerEvents:"none"}}},b=p.ghostText.length,E=b>14?"clamp(42px, 11vw, 185px)":b>10?"clamp(50px, 14vw, 225px)":"clamp(64px, 18vw, 290px)";return T.jsx("section",{id:"products","aria-label":"Our Products",className:"relative w-full overflow-hidden",style:{backgroundColor:p.bg,transition:`background-color ${Es}ms ${sr}`,fontFamily:"'Inter', sans-serif"},children:T.jsxs("div",{className:"relative w-full",style:{height:"100vh",minHeight:"640px",overflow:"hidden"},children:[T.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0",style:{zIndex:50,opacity:.4,backgroundImage:gC,backgroundSize:"200px 200px",backgroundRepeat:"repeat"}}),T.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-x-0 flex select-none items-center justify-center px-4 text-center",style:{zIndex:2,top:"14%"},children:T.jsx("span",{className:"animate-fade-rise",style:{fontFamily:"'Anton', sans-serif",fontSize:E,fontWeight:900,color:"#FFFFFF",opacity:.96,lineHeight:.95,textTransform:"uppercase",letterSpacing:"-0.02em",whiteSpace:"nowrap"},children:p.ghostText},p.slug)}),T.jsxs("div",{className:"absolute top-6 right-4 left-4 flex items-center justify-between sm:right-8 sm:left-8",style:{zIndex:60},children:[T.jsx("span",{className:"text-xs font-semibold uppercase text-white",style:{opacity:.92,letterSpacing:"0.18em"},children:"OUR PRODUCTS"}),T.jsxs("span",{className:"inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm",style:{letterSpacing:"0.08em"},children:[T.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#F26522]","aria-hidden":"true"}),String(t+1).padStart(2,"0")," / ",String(h).padStart(2,"0")]})]}),T.jsx("div",{className:"absolute inset-0",style:{zIndex:3},children:ha.map((C,S)=>{const M=g(S);return T.jsx("button",{type:"button","aria-label":`View ${C.name} in products catalog`,onClick:()=>o(C.slug),style:v(M),className:"border-0 bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80",children:T.jsx("img",{src:C.image,alt:C.name,draggable:!1,style:{width:"100%",height:"100%",objectFit:"contain",objectPosition:"bottom center",display:"block",filter:"drop-shadow(0 20px 35px rgba(0, 0, 0, 0.25))"}})},C.slug)})}),T.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/40 via-black/15 to-transparent",style:{zIndex:25}}),T.jsxs("div",{className:"absolute bottom-6 left-4 sm:bottom-16 sm:left-16 md:left-20",style:{zIndex:60,maxWidth:"370px"},children:[T.jsxs("div",{className:"animate-fade-rise",children:[T.jsx("span",{className:"mb-1.5 inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white/95 backdrop-blur-sm",children:p.category}),T.jsx("p",{className:"mb-2 text-lg font-bold uppercase text-white sm:mb-2.5 sm:text-[24px]",style:{opacity:.98,letterSpacing:"0.02em",lineHeight:1.15},children:p.name}),T.jsx("p",{className:"mb-4 text-xs text-white/90 sm:mb-5 sm:text-sm",style:{lineHeight:1.6},children:p.shortDescription})]},p.slug),T.jsxs("div",{className:"flex items-center gap-3 sm:gap-4",children:[T.jsx("button",{type:"button",onClick:()=>_("prev"),"aria-label":"Previous product",className:"flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-transparent text-white transition-[transform,background-color] duration-150 hover:scale-[1.08] hover:bg-[rgba(255,255,255,0.14)] sm:h-14 sm:w-14",children:T.jsx(em,{size:24,strokeWidth:2.25})}),T.jsx("button",{type:"button",onClick:()=>_("next"),"aria-label":"Next product",className:"flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-transparent text-white transition-[transform,background-color] duration-150 hover:scale-[1.08] hover:bg-[rgba(255,255,255,0.14)] sm:h-14 sm:w-14",children:T.jsx(Px,{size:24,strokeWidth:2.25})})]})]}),T.jsxs("button",{type:"button",onClick:()=>o(p.slug),className:"group absolute right-4 bottom-6 flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-white opacity-95 transition-opacity duration-200 hover:opacity-100 sm:right-10 sm:bottom-16 sm:gap-3",style:{zIndex:60,fontFamily:"'Anton', sans-serif",fontSize:"clamp(20px, 3.8vw, 52px)",fontWeight:400,letterSpacing:"-0.02em",lineHeight:1,textTransform:"uppercase"},children:[T.jsx("span",{children:"DISCOVER ALL"}),T.jsx(Px,{className:"h-5 w-5 transition-transform duration-200 group-hover:translate-x-1.5 sm:h-8 sm:w-8",strokeWidth:2.25})]}),T.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-white/15",style:{zIndex:60},children:T.jsx("div",{className:"h-full bg-[#F26522]",style:{animation:`carousel-progress ${Zv}ms linear forwards`}},t)})]})})}function xC({highlightSlug:o,onGoHome:t,onGoQuote:i}){const[s,l]=tt.useState("All"),[f,d]=tt.useState(null);tt.useEffect(()=>{if(o){const h=ha.find(p=>p.slug===o)??null;if(h){const p=document.getElementById(`product-card-${h.slug}`);if(p){setTimeout(()=>{p.scrollIntoView({behavior:"smooth",block:"center"})},180);return}}}window.scrollTo({top:0,behavior:"auto"})},[o]),tt.useEffect(()=>{const h=p=>{p.key==="Escape"&&d(null)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[]);const m=s==="All"?ha:ha.filter(h=>h.category===s);return T.jsxs("div",{className:"min-h-screen w-full bg-[#FFFFFF] text-[#0B1F3A]",children:[T.jsxs("section",{className:"relative overflow-hidden border-b border-[#0B1F3A]/10 bg-gradient-to-b from-[#F6F9FC] via-[#FFFFFF] to-[#FFFFFF] px-6 pt-10 pb-14 sm:pt-14 sm:pb-16",children:[T.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F26522]/10 blur-3xl"}),T.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#0B1F3A]/8 blur-3xl"}),T.jsxs("div",{className:"relative mx-auto max-w-7xl",children:[T.jsxs("button",{type:"button",onClick:t,className:"animate-fade-rise mb-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#0B1F3A]/12 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[#0B1F3A] transition-all duration-200 hover:-translate-x-0.5 hover:border-[#0B1F3A]/30 hover:bg-[#F6F9FC]",children:[T.jsx(em,{className:"h-3.5 w-3.5"}),"Back to Home"]}),T.jsxs("div",{className:"flex flex-col justify-between gap-8 lg:flex-row lg:items-end",children:[T.jsxs("div",{className:"max-w-3xl",children:[T.jsxs("div",{className:"animate-fade-rise mb-4 inline-flex items-center gap-2 rounded-full border border-[#F26522]/25 bg-[#F26522]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#D95316]",children:[T.jsx(X1,{className:"h-3.5 w-3.5"}),"WearNEXT Fabs Catalog · 12 Collections"]}),T.jsxs("h1",{className:"animate-fade-rise font-serif text-5xl font-normal leading-[0.98] tracking-[-1.8px] text-[#0B1F3A] sm:text-6xl md:text-7xl",children:["Our Complete ",T.jsx("span",{className:"italic text-[#F26522]",children:"Product Range."})]}),T.jsx("p",{className:"animate-fade-rise-delay mt-5 max-w-2xl text-base leading-relaxed text-[#4B5C70] sm:text-lg",children:"Custom-manufactured uniforms, corporate apparel, ready-to-use textiles, performance finishes, and branded stationery built for schools, colleges, hospitals, industries, hotels, and corporate teams."})]}),T.jsx("div",{className:"animate-fade-rise-delay-2 flex flex-wrap gap-2",children:mC.map(h=>{const p=s===h,_=h==="All"?ha.length:ha.filter(g=>g.category===h).length;return T.jsxs("button",{type:"button",onClick:()=>l(h),className:`cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${p?"bg-[#0B1F3A] text-white shadow-sm":"border border-[#0B1F3A]/12 bg-white text-[#4B5C70] hover:border-[#F26522]/40 hover:text-[#0B1F3A]"}`,children:[h,T.jsx("span",{className:`ml-2 text-xs ${p?"text-[#F26522]":"text-[#4B5C70]/70"}`,children:_})]},h)})})]})]})]}),T.jsx("section",{className:"mx-auto max-w-7xl px-6 py-16 sm:py-20",children:T.jsx("div",{className:"grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3",children:m.map((h,p)=>{const _=o===h.slug;return T.jsxs("article",{id:`product-card-${h.slug}`,style:{animationDelay:`${Math.min(p*55,550)}ms`},className:`product-card-reveal group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(11,31,58,0.12)] ${_?"border-[#F26522] ring-2 ring-[#F26522]/30 shadow-[0_18px_45px_rgba(242,101,34,0.14)]":"border-[#0B1F3A]/10 shadow-[0_6px_24px_rgba(11,31,58,0.05)]"}`,children:[T.jsxs("button",{type:"button",onClick:()=>d(h),className:"relative flex h-80 w-full cursor-pointer items-end justify-center overflow-hidden border-0 p-6 pb-0 text-left focus:outline-none",style:{background:`radial-gradient(circle at 50% 35%, ${h.panel} 0%, ${h.bg} 100%)`},children:[T.jsx("span",{"aria-hidden":"true",className:"pointer-events-none absolute top-4 left-5 select-none font-bold text-white/15",style:{fontFamily:"'Anton', sans-serif",fontSize:"4.5rem",lineHeight:.85},children:String(h.id).padStart(2,"0")}),T.jsx("span",{className:"absolute top-5 right-5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md",children:h.category}),T.jsx("img",{src:h.image,alt:h.name,loading:"lazy",className:"relative z-10 h-[92%] w-auto max-w-[90%] object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.06]",style:{filter:"drop-shadow(0 16px 28px rgba(0, 0, 0, 0.28))"}})]}),T.jsxs("div",{className:"flex flex-1 flex-col p-7",children:[T.jsxs("div",{className:"mb-3 flex items-start justify-between gap-3",children:[T.jsx("h2",{className:"font-serif text-3xl leading-[1.05] tracking-tight text-[#0B1F3A]",children:h.name}),T.jsx("button",{type:"button",onClick:()=>d(h),"aria-label":`Inspect ${h.name}`,className:"inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0B1F3A]/12 text-[#0B1F3A] transition-all duration-200 group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",children:T.jsx(Jv,{className:"h-4 w-4"})})]}),T.jsx("p",{className:"text-sm leading-relaxed text-[#4B5C70]",children:h.fullDescription}),T.jsx("div",{className:"mt-5 flex flex-wrap gap-2",children:h.specs.map(g=>T.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full bg-[#F2F5F9] px-3 py-1 text-xs font-medium text-[#0B1F3A]",children:[T.jsx("span",{className:"h-1 w-1 rounded-full bg-[#F26522]","aria-hidden":"true"}),g]},g))}),T.jsxs("div",{className:"mt-6 flex items-center justify-between border-t border-[#0B1F3A]/8 pt-5",children:[T.jsxs("span",{className:"text-xs font-medium text-[#4B5C70]",children:["Ideal for: ",T.jsx("strong",{className:"font-semibold text-[#0B1F3A]",children:h.sectors.join(", ")})]}),T.jsx("button",{type:"button",onClick:()=>d(h),className:"cursor-pointer text-xs font-semibold uppercase tracking-wider text-[#F26522] transition-colors hover:text-[#D95316]",children:"Details →"})]})]})]},h.slug)})})}),T.jsx("section",{className:"mx-auto max-w-7xl px-6 pb-20",children:T.jsxs("div",{className:"relative overflow-hidden rounded-[2rem] bg-[#0B1F3A] px-8 py-14 text-center text-white sm:px-14 sm:py-16",children:[T.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#F26522]/25 blur-3xl"}),T.jsx("p",{className:"relative text-xs font-semibold uppercase tracking-[0.2em] text-[#F26522]",children:"Bulk Orders · Custom Manufacturing · 15+ Years Experience"}),T.jsxs("h2",{className:"relative mx-auto mt-4 max-w-3xl font-serif text-4xl font-normal leading-[1.02] tracking-tight sm:text-6xl",children:["Need custom uniforms tailored for your"," ",T.jsx("span",{className:"italic text-[#F26522]",children:"organization?"})]}),T.jsx("p",{className:"relative mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base",children:"From sample kits and fabric swatches to pan-India bulk delivery, WearNEXT Fabs partners with schools, colleges, hospitals, industries, hotels, and corporate offices."}),T.jsxs("div",{className:"relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row",children:[T.jsx("a",{href:"#quote",onClick:h=>{h.preventDefault(),i?i():d(ha[0])},className:"inline-flex w-full items-center justify-center rounded-full bg-[#F26522] px-9 py-4 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.03] hover:bg-[#D95316] sm:w-auto",children:"Request a Free Quote"}),T.jsx("button",{type:"button",onClick:t,className:"inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 px-9 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20 sm:w-auto",children:"Return to Home"})]})]})}),f&&T.jsx("div",{role:"dialog","aria-modal":"true","aria-label":f.name,onClick:()=>d(null),className:"fixed inset-0 z-50 flex items-center justify-center bg-[#07162A]/65 p-4 backdrop-blur-md",children:T.jsxs("div",{onClick:h=>h.stopPropagation(),className:"animate-fade-rise relative grid w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2",children:[T.jsx("button",{type:"button",onClick:()=>d(null),"aria-label":"Close product details",className:"absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#0B1F3A] shadow-sm transition-transform hover:scale-105",children:T.jsx(ju,{className:"h-5 w-5"})}),T.jsx("div",{className:"flex h-72 items-end justify-center p-6 pb-0 md:h-auto md:min-h-[460px]",style:{background:`radial-gradient(circle at 50% 35%, ${f.panel} 0%, ${f.bg} 100%)`},children:T.jsx("img",{src:f.image,alt:f.name,className:"h-[92%] w-auto max-w-[90%] object-contain object-bottom",style:{filter:"drop-shadow(0 20px 34px rgba(0,0,0,0.3))"}})}),T.jsxs("div",{className:"flex flex-col justify-center p-8 sm:p-10",children:[T.jsxs("span",{className:"mb-3 inline-flex w-fit items-center rounded-full bg-[#F26522]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#D95316]",children:[f.category," · #",String(f.id).padStart(2,"0")]}),T.jsx("h3",{className:"font-serif text-4xl leading-[1.02] text-[#0B1F3A]",children:f.name}),T.jsx("p",{className:"mt-4 text-sm leading-relaxed text-[#4B5C70] sm:text-base",children:f.fullDescription}),T.jsx("ul",{className:"mt-6 space-y-2.5",children:f.specs.map(h=>T.jsxs("li",{className:"flex items-center gap-2.5 text-sm font-medium text-[#0B1F3A]",children:[T.jsx(Pu,{className:"h-4 w-4 shrink-0 text-[#F26522]"}),h]},h))}),T.jsxs("p",{className:"mt-6 text-xs text-[#4B5C70]",children:["Recommended for:"," ",T.jsx("span",{className:"font-semibold text-[#0B1F3A]",children:f.sectors.join(" · ")})]}),T.jsx("button",{type:"button",onClick:()=>d(null),className:"mt-7 inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[#0B1F3A] px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-[#07162A]",children:"Close Preview"})]})]})})]})}const vC="/assets/landingpage-BX5Yqswy.mp4",yC=vC,Fu=.5,SC=100;function MC(){const o=tt.useRef(null);return tt.useEffect(()=>{const t=o.current;if(!t)return;let i=null,s=null,l=!1,f=!1;t.style.opacity="0";const d=()=>{if(!f){if(!l&&t.duration&&Number.isFinite(t.duration)){const{currentTime:h,duration:p}=t;let _=1;h<Fu?_=Math.max(0,Math.min(1,h/Fu)):p-h<Fu&&(_=Math.max(0,Math.min(1,(p-h)/Fu))),t.style.opacity=String(_)}i=requestAnimationFrame(d)}},m=()=>{l=!0,t.style.opacity="0",s!==null&&clearTimeout(s),s=setTimeout(()=>{if(f)return;t.currentTime=0;const h=t.play();h!==void 0?h.then(()=>{l=!1}).catch(()=>{l=!1}):l=!1},SC)};return t.addEventListener("ended",m),t.play().catch(()=>{}),i=requestAnimationFrame(d),()=>{f=!0,t.removeEventListener("ended",m),i!==null&&cancelAnimationFrame(i),s!==null&&clearTimeout(s)}},[]),T.jsxs("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 z-0 overflow-hidden",children:[T.jsx("video",{ref:o,src:yC,autoPlay:!0,muted:!0,playsInline:!0,preload:"auto",className:"h-full w-full object-cover transition-none will-change-[opacity]",style:{opacity:0}}),T.jsx("div",{className:"pointer-events-none absolute inset-0",style:{background:"linear-gradient(to top, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0) 50%, rgba(255, 255, 255, 1) 100%)"}})]})}function Kv(){const o=window.location.hash;if(o.startsWith("#/customization"))return{page:"customization"};if(o.startsWith("#/products")){const t=o.split("?")[1];return t?{page:"products",highlightSlug:new URLSearchParams(t).get("item")||void 0}:{page:"products"}}return{page:"home"}}function bC(){const[o,t]=tt.useState(()=>Kv());tt.useEffect(()=>{const d=()=>{t(Kv())};return window.addEventListener("hashchange",d),()=>window.removeEventListener("hashchange",d)},[]);const i=tt.useCallback(()=>{window.location.hash="",t({page:"home"}),window.scrollTo({top:0,behavior:"smooth"})},[]),s=tt.useCallback(d=>{t({page:"home"}),window.location.hash="",setTimeout(()=>{const m=document.getElementById(d);m&&m.scrollIntoView({behavior:"smooth",block:"start"})},80)},[]),l=tt.useCallback(d=>{const m=d?`#/products?item=${encodeURIComponent(d)}`:"#/products";window.location.hash=m,t({page:"products",highlightSlug:d})},[]),f=tt.useCallback(()=>{window.location.hash="#/customization",t({page:"customization"})},[]);return o.page==="customization"?T.jsxs("div",{className:"flex min-h-screen w-full flex-col bg-background lg:h-screen lg:overflow-hidden",children:[T.jsx(fp,{activeRoute:"customization",onGoHome:i,onGoProducts:()=>l(),onGoCustomization:f,onGoSection:s}),T.jsx("main",{className:"flex-1 lg:min-h-0 lg:overflow-hidden",children:T.jsx(hC,{onGoHome:i,onGoQuote:()=>s("quote")})})]}):o.page==="products"?T.jsxs("div",{className:"min-h-screen w-full bg-background",children:[T.jsx(fp,{activeRoute:"products",onGoHome:i,onGoProducts:()=>l(),onGoCustomization:f,onGoSection:s}),T.jsx("main",{children:T.jsx(xC,{highlightSlug:o.highlightSlug,onGoHome:i,onGoQuote:()=>s("quote")})})]}):T.jsxs("div",{className:"w-full bg-background",children:[T.jsxs("div",{className:"relative min-h-screen w-full overflow-hidden bg-background",children:[T.jsx(MC,{}),T.jsx(fp,{activeRoute:"home",onGoHome:i,onGoProducts:()=>l(),onGoCustomization:f,onGoSection:s}),T.jsx("main",{children:T.jsx(pC,{onExploreProducts:()=>l()})})]}),T.jsx(_C,{onOpenProducts:l}),T.jsx(iE,{})]})}Ib.createRoot(document.getElementById("root")).render(T.jsx(tt.StrictMode,{children:T.jsx(bC,{})}));
