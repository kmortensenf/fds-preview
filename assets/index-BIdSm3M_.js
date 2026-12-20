(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();function AE(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Th={exports:{}},_l={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tv;function RE(){if(Tv)return _l;Tv=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var h in l)h!=="key"&&(f[h]=l[h])}else f=l;return l=f.ref,{$$typeof:s,type:r,key:d,ref:l!==void 0?l:null,props:f}}return _l.Fragment=e,_l.jsx=i,_l.jsxs=i,_l}var Av;function CE(){return Av||(Av=1,Th.exports=RE()),Th.exports}var z=CE(),Ah={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rv;function wE(){if(Rv)return ce;Rv=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),E=Symbol.iterator;function T(N){return N===null||typeof N!="object"?null:(N=E&&N[E]||N["@@iterator"],typeof N=="function"?N:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,M={};function w(N,$,xt){this.props=N,this.context=$,this.refs=M,this.updater=xt||D}w.prototype.isReactComponent={},w.prototype.setState=function(N,$){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,$,"setState")},w.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function O(){}O.prototype=w.prototype;function L(N,$,xt){this.props=N,this.context=$,this.refs=M,this.updater=xt||D}var B=L.prototype=new O;B.constructor=L,x(B,w.prototype),B.isPureReactComponent=!0;var P=Array.isArray;function y(){}var b={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function k(N,$,xt){var Et=xt.ref;return{$$typeof:s,type:N,key:$,ref:Et!==void 0?Et:null,props:xt}}function Y(N,$){return k(N.type,$,N.props)}function J(N){return typeof N=="object"&&N!==null&&N.$$typeof===s}function ht(N){var $={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(xt){return $[xt]})}var X=/\/+/g;function et(N,$){return typeof N=="object"&&N!==null&&N.key!=null?ht(""+N.key):$.toString(36)}function Z(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(y,y):(N.status="pending",N.then(function($){N.status==="pending"&&(N.status="fulfilled",N.value=$)},function($){N.status==="pending"&&(N.status="rejected",N.reason=$)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function V(N,$,xt,Et,bt){var Ht=typeof N;(Ht==="undefined"||Ht==="boolean")&&(N=null);var ae=!1;if(N===null)ae=!0;else switch(Ht){case"bigint":case"string":case"number":ae=!0;break;case"object":switch(N.$$typeof){case s:case e:ae=!0;break;case S:return ae=N._init,V(ae(N._payload),$,xt,Et,bt)}}if(ae)return bt=bt(N),ae=Et===""?"."+et(N,0):Et,P(bt)?(xt="",ae!=null&&(xt=ae.replace(X,"$&/")+"/"),V(bt,$,xt,"",function(ye){return ye})):bt!=null&&(J(bt)&&(bt=Y(bt,xt+(bt.key==null||N&&N.key===bt.key?"":(""+bt.key).replace(X,"$&/")+"/")+ae)),$.push(bt)),1;ae=0;var yt=Et===""?".":Et+":";if(P(N))for(var Gt=0;Gt<N.length;Gt++)Et=N[Gt],Ht=yt+et(Et,Gt),ae+=V(Et,$,xt,Ht,bt);else if(Gt=T(N),typeof Gt=="function")for(N=Gt.call(N),Gt=0;!(Et=N.next()).done;)Et=Et.value,Ht=yt+et(Et,Gt++),ae+=V(Et,$,xt,Ht,bt);else if(Ht==="object"){if(typeof N.then=="function")return V(Z(N),$,xt,Et,bt);throw $=String(N),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.")}return ae}function ct(N,$,xt){if(N==null)return N;var Et=[],bt=0;return V(N,Et,"","",function(Ht){return $.call(xt,Ht,bt++)}),Et}function at(N){if(N._status===-1){var $=N._result,xt=$();xt.then(function(Et){(N._status===0||N._status===-1)&&(N._status=1,N._result=Et,xt.status===void 0&&(xt.status="fulfilled",xt.value=Et))},function(Et){(N._status===0||N._status===-1)&&(N._status=2,N._result=Et,xt.status===void 0&&(xt.status="rejected",xt.reason=Et))}),N._status===-1&&(N._status=0,N._result=xt)}if(N._status===1)return N._result.default;throw N._result}var ot=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var $=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent($))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function Mt(N){var $=b.T,xt={};xt.types=$!==null?$.types:null,b.T=xt;try{var Et=N(),bt=b.S;bt!==null&&bt(xt,Et),typeof Et=="object"&&Et!==null&&typeof Et.then=="function"&&Et.then(y,ot)}catch(Ht){ot(Ht)}finally{$!==null&&xt.types!==null&&($.types=xt.types),b.T=$}}function Xt(N){var $=b.T;if($!==null){var xt=$.types;xt===null?$.types=[N]:xt.indexOf(N)===-1&&xt.push(N)}else Mt(Xt.bind(null,N))}var ie={map:ct,forEach:function(N,$,xt){ct(N,function(){$.apply(this,arguments)},xt)},count:function(N){var $=0;return ct(N,function(){$++}),$},toArray:function(N){return ct(N,function($){return $})||[]},only:function(N){if(!J(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return ce.Activity=_,ce.Children=ie,ce.Component=w,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=L,ce.StrictMode=r,ce.Suspense=m,ce.ViewTransition=v,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=b,ce.__COMPILER_RUNTIME={__proto__:null,c:function(N){return b.H.useMemoCache(N)}},ce.addTransitionType=Xt,ce.cache=function(N){return function(){return N.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(N,$,xt){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var Et=x({},N.props),bt=N.key;if($!=null)for(Ht in $.key!==void 0&&(bt=""+$.key),$)!W.call($,Ht)||Ht==="key"||Ht==="__self"||Ht==="__source"||Ht==="ref"&&$.ref===void 0||(Et[Ht]=$[Ht]);var Ht=arguments.length-2;if(Ht===1)Et.children=xt;else if(1<Ht){for(var ae=Array(Ht),yt=0;yt<Ht;yt++)ae[yt]=arguments[yt+2];Et.children=ae}return k(N.type,bt,Et)},ce.createContext=function(N){return N={$$typeof:d,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:f,_context:N},N},ce.createElement=function(N,$,xt){var Et,bt={},Ht=null;if($!=null)for(Et in $.key!==void 0&&(Ht=""+$.key),$)W.call($,Et)&&Et!=="key"&&Et!=="__self"&&Et!=="__source"&&(bt[Et]=$[Et]);var ae=arguments.length-2;if(ae===1)bt.children=xt;else if(1<ae){for(var yt=Array(ae),Gt=0;Gt<ae;Gt++)yt[Gt]=arguments[Gt+2];bt.children=yt}if(N&&N.defaultProps)for(Et in ae=N.defaultProps,ae)bt[Et]===void 0&&(bt[Et]=ae[Et]);return k(N,Ht,bt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(N){return{$$typeof:h,render:N}},ce.isValidElement=J,ce.lazy=function(N){return{$$typeof:S,_payload:{_status:-1,_result:N},_init:at}},ce.memo=function(N,$){return{$$typeof:p,type:N,compare:$===void 0?null:$}},ce.startTransition=Mt,ce.unstable_useCacheRefresh=function(){return b.H.useCacheRefresh()},ce.use=function(N){return b.H.use(N)},ce.useActionState=function(N,$,xt){return b.H.useActionState(N,$,xt)},ce.useCallback=function(N,$){return b.H.useCallback(N,$)},ce.useContext=function(N){return b.H.useContext(N)},ce.useDebugValue=function(){},ce.useDeferredValue=function(N,$){return b.H.useDeferredValue(N,$)},ce.useEffect=function(N,$){return b.H.useEffect(N,$)},ce.useEffectEvent=function(N){return b.H.useEffectEvent(N)},ce.useId=function(){return b.H.useId()},ce.useImperativeHandle=function(N,$,xt){return b.H.useImperativeHandle(N,$,xt)},ce.useInsertionEffect=function(N,$){return b.H.useInsertionEffect(N,$)},ce.useLayoutEffect=function(N,$){return b.H.useLayoutEffect(N,$)},ce.useMemo=function(N,$){return b.H.useMemo(N,$)},ce.useOptimistic=function(N,$){return b.H.useOptimistic(N,$)},ce.useReducer=function(N,$,xt){return b.H.useReducer(N,$,xt)},ce.useRef=function(N){return b.H.useRef(N)},ce.useState=function(N){return b.H.useState(N)},ce.useSyncExternalStore=function(N,$,xt){return b.H.useSyncExternalStore(N,$,xt)},ce.useTransition=function(){return b.H.useTransition()},ce.version="19.3.1",ce}var Cv;function em(){return Cv||(Cv=1,Ah.exports=wE()),Ah.exports}var Jt=em();const Rh=AE(Jt);var Ch={exports:{}},vl={},wh={exports:{}},Nh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wv;function NE(){return wv||(wv=1,(function(s){function e(Z,V){var ct=Z.length;Z.push(V);t:for(;0<ct;){var at=ct-1>>>1,ot=Z[at];if(0<l(ot,V))Z[at]=V,Z[ct]=ot,ct=at;else break t}}function i(Z){return Z.length===0?null:Z[0]}function r(Z){if(Z.length===0)return null;var V=Z[0],ct=Z.pop();if(ct!==V){Z[0]=ct;t:for(var at=0,ot=Z.length,Mt=ot>>>1;at<Mt;){var Xt=2*(at+1)-1,ie=Z[Xt],N=Xt+1,$=Z[N];if(0>l(ie,ct))N<ot&&0>l($,ie)?(Z[at]=$,Z[N]=ct,at=N):(Z[at]=ie,Z[Xt]=ct,at=Xt);else if(N<ot&&0>l($,ct))Z[at]=$,Z[N]=ct,at=N;else break t}}return V}function l(Z,V){var ct=Z.sortIndex-V.sortIndex;return ct!==0?ct:Z.id-V.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;s.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();s.unstable_now=function(){return d.now()-h}}var m=[],p=[],S=1,_=null,v=3,E=!1,T=!1,D=!1,x=!1,M=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function L(Z){for(var V=i(p);V!==null;){if(V.callback===null)r(p);else if(V.startTime<=Z)r(p),V.sortIndex=V.expirationTime,e(m,V);else break;V=i(p)}}function B(Z){if(D=!1,L(Z),!T)if(i(m)!==null)T=!0,P||(P=!0,J());else{var V=i(p);V!==null&&et(B,V.startTime-Z)}}var P=!1,y=-1,b=5,W=-1;function k(){return x?!0:!(s.unstable_now()-W<b)}function Y(){if(x=!1,P){var Z=s.unstable_now();W=Z;var V=!0;try{t:{T=!1,D&&(D=!1,w(y),y=-1),E=!0;var ct=v;try{e:{for(L(Z),_=i(m);_!==null&&!(_.expirationTime>Z&&k());){var at=_.callback;if(typeof at=="function"){_.callback=null,v=_.priorityLevel;var ot=at(_.expirationTime<=Z);if(Z=s.unstable_now(),typeof ot=="function"){_.callback=ot,L(Z),V=!0;break e}_===i(m)&&r(m),L(Z)}else r(m);_=i(m)}if(_!==null)V=!0;else{var Mt=i(p);Mt!==null&&et(B,Mt.startTime-Z),V=!1}}break t}finally{_=null,v=ct,E=!1}V=void 0}}finally{V?J():P=!1}}}var J;if(typeof O=="function")J=function(){O(Y)};else if(typeof MessageChannel<"u"){var ht=new MessageChannel,X=ht.port2;ht.port1.onmessage=Y,J=function(){X.postMessage(null)}}else J=function(){M(Y,0)};function et(Z,V){y=M(function(){Z(s.unstable_now())},V)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(Z){Z.callback=null},s.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<Z?Math.floor(1e3/Z):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_next=function(Z){switch(v){case 1:case 2:case 3:var V=3;break;default:V=v}var ct=v;v=V;try{return Z()}finally{v=ct}},s.unstable_requestPaint=function(){x=!0},s.unstable_runWithPriority=function(Z,V){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var ct=v;v=Z;try{return V()}finally{v=ct}},s.unstable_scheduleCallback=function(Z,V,ct){var at=s.unstable_now();switch(typeof ct=="object"&&ct!==null?(ct=ct.delay,ct=typeof ct=="number"&&0<ct?at+ct:at):ct=at,Z){case 1:var ot=-1;break;case 2:ot=250;break;case 5:ot=1073741823;break;case 4:ot=1e4;break;default:ot=5e3}return ot=ct+ot,Z={id:S++,callback:V,priorityLevel:Z,startTime:ct,expirationTime:ot,sortIndex:-1},ct>at?(Z.sortIndex=ct,e(p,Z),i(m)===null&&Z===i(p)&&(D?(w(y),y=-1):D=!0,et(B,ct-at))):(Z.sortIndex=ot,e(m,Z),T||E||(T=!0,P||(P=!0,J()))),Z},s.unstable_shouldYield=k,s.unstable_wrapCallback=function(Z){var V=v;return function(){var ct=v;v=V;try{return Z.apply(this,arguments)}finally{v=ct}}}})(Nh)),Nh}var Nv;function DE(){return Nv||(Nv=1,wh.exports=NE()),wh.exports}var Dh={exports:{}},Fn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dv;function LE(){if(Dv)return Fn;Dv=1;var s=em();function e(S){var _="https://react.dev/errors/"+S;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+S+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(S,_,v){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===d?d:""+E,children:S,containerInfo:_,implementation:v}}var m=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(S,_){if(S==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Fn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Fn.browser=function(S){return{$$typeof:f,_reason:S}},Fn.createPortal=function(S,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(S,_,null,v)},Fn.flushSync=function(S){var _=m.T,v=r.p;try{if(m.T=null,r.p=2,S)return S()}finally{m.T=_,r.p=v,r.d.f()}},Fn.preconnect=function(S,_){typeof S=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,r.d.C(S,_))},Fn.prefetchDNS=function(S){typeof S=="string"&&r.d.D(S)},Fn.preinit=function(S,_){if(typeof S=="string"&&_&&typeof _.as=="string"){var v=_.as,E=p(v,_.crossOrigin),T=typeof _.integrity=="string"?_.integrity:void 0,D=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?r.d.S(S,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:E,integrity:T,fetchPriority:D}):v==="script"&&r.d.X(S,{crossOrigin:E,integrity:T,fetchPriority:D,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Fn.preinitModule=function(S,_){if(typeof S=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=p(_.as,_.crossOrigin);r.d.M(S,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&r.d.M(S)},Fn.preload=function(S,_){if(typeof S=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,E=p(v,_.crossOrigin);r.d.L(S,v,{crossOrigin:E,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Fn.preloadModule=function(S,_){if(typeof S=="string")if(_){var v=p(_.as,_.crossOrigin);r.d.m(S,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else r.d.m(S)},Fn.requestFormReset=function(S){r.d.r(S)},Fn.unstable_batchedUpdates=function(S,_){return S(_)},Fn.useFormState=function(S,_,v){return m.H.useFormState(S,_,v)},Fn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Fn.version="19.3.1",Fn}var Lv;function UE(){if(Lv)return Dh.exports;Lv=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Dh.exports=LE(),Dh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uv;function OE(){if(Uv)return vl;Uv=1;var s=DE(),e=em(),i=UE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return m(u),t;if(c===o)return m(u),n;c=c.sibling}throw Error(r(188))}if(a.return!==o.return)a=u,o=c;else{for(var g=!1,R=u.child;R;){if(R===a){g=!0,a=u,o=c;break}if(R===o){g=!0,o=u,a=c;break}R=R.sibling}if(!g){for(R=c.child;R;){if(R===a){g=!0,a=c,o=u;break}if(R===o){g=!0,o=c,a=u;break}R=R.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function S(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=S(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,o,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,o,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,o,u,c))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=v(t);return a===null||D(n,t,a.child,{foundSelf:!1}),n}function D(t,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&D(t,n,a.child,o))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var M=null,w=null;function O(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function L(t,n,a){return t===a?(w=t,!1):t===n?(w!==null&&(M=t),!0):!1}function B(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,a){for(var o=0,u=t;u;u=a(u))o++;u=0;for(var c=n;c;c=a(c))u++;for(;0<o-u;)t=a(t),o--;for(;0<u-o;)n=a(n),u--;for(;o--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var y=Object.assign,b=Symbol.for("react.element"),W=Symbol.for("react.transitional.element"),k=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),ht=Symbol.for("react.profiler"),X=Symbol.for("react.consumer"),et=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),ct=Symbol.for("react.suspense_list"),at=Symbol.for("react.memo"),ot=Symbol.for("react.lazy"),Mt=Symbol.for("react.activity"),Xt=Symbol.for("react.legacy_hidden"),ie=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),$=Symbol.for("react.recoverable"),xt=Symbol.iterator;function Et(t){return t===null||typeof t!="object"?null:(t=xt&&t[xt]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function Ht(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Y:return"Fragment";case ht:return"Profiler";case J:return"StrictMode";case V:return"Suspense";case ct:return"SuspenseList";case Mt:return"Activity";case N:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case k:return"Portal";case et:return t.displayName||"Context";case X:return(t._context.displayName||"Context")+".Consumer";case Z:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case at:return n=t.displayName||null,n!==null?n:Ht(t.type)||"Memo";case ot:n=t._payload,t=t._init;try{return Ht(t(n))}catch{}}return null}var ae=Array.isArray,yt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ye={pending:!1,data:null,method:null,action:null},ve=[],tn=-1;function ze(t){return{current:t}}function Oe(t){0>tn||(t.current=ve[tn],ve[tn]=null,tn--)}function se(t,n){tn++,ve[tn]=t.current,t.current=n}var hn=ze(null),en=ze(null),pn=ze(null),Nn=ze(null);function Dn(t,n){switch(se(pn,n),se(en,t),se(hn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?O_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=O_(n),t=P_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Oe(hn),se(hn,t)}function q(){Oe(hn),Oe(en),Oe(pn)}function Gn(t){var n=t.memoizedState;n!==null&&(Yr._currentValue=n.memoizedState,se(Nn,t)),n=hn.current;var a=P_(n,t.type);n!==a&&(se(en,t),se(hn,a))}function Ge(t){en.current===t&&(Oe(hn),Oe(en)),Nn.current===t&&(Oe(Nn),Yr._currentValue=ye)}var Ye,It;function Ze(t){if(Ye===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ye=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ye+t+It}var te=!1;function le(t,n){if(!t||te)return"";te=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Ft){var K=Ft}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(Ft){K=Ft}vt=!1;try{var rt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(rt!==void 0?Object.defineProperty(t.prototype,"props",rt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ft){K=Ft}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Ft){if(Ft&&K&&typeof Ft.stack=="string")return[Ft.stack,K.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=o.DetermineComponentFrameRoot(),g=c[0],R=c[1];if(g&&R){var I=g.split(`
`),Q=R.split(`
`);for(u=o=0;o<I.length&&!I[o].includes("DetermineComponentFrameRoot");)o++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(o===I.length||u===Q.length)for(o=I.length-1,u=Q.length-1;1<=o&&0<=u&&I[o]!==Q[u];)u--;for(;1<=o&&0<=u;o--,u--)if(I[o]!==Q[u]){if(o!==1||u!==1)do if(o--,u--,0>u||I[o]!==Q[u]){var lt=`
`+I[o].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=o&&0<=u);break}}}finally{te=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ze(a):""}function U(t,n){switch(t.tag){case 26:case 27:case 5:return Ze(t.type);case 16:return Ze("Lazy");case 13:return t.child!==n&&n!==null?Ze("Suspense Fallback"):Ze("Suspense");case 19:return Ze("SuspenseList");case 0:case 15:return le(t.type,!1);case 11:return le(t.type.render,!1);case 1:return le(t.type,!0);case 31:return Ze("Activity");case 30:return Ze("ViewTransition");default:return""}}function A(t){try{var n="",a=null;do n+=U(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var nt=Object.prototype.hasOwnProperty,At=s.unstable_scheduleCallback,St=s.unstable_cancelCallback,Nt=s.unstable_shouldYield,Ot=s.unstable_requestPaint,dt=s.unstable_now,gt=s.unstable_getCurrentPriorityLevel,Dt=s.unstable_ImmediatePriority,F=s.unstable_UserBlockingPriority,mt=s.unstable_NormalPriority,pt=s.unstable_LowPriority,Lt=s.unstable_IdlePriority,Rt=s.log,Ut=s.unstable_setDisableYieldValue,Qt=null,ee=null;function Tt(t){if(typeof Rt=="function"&&Ut(t),ee&&typeof ee.setStrictMode=="function")try{ee.setStrictMode(Qt,t)}catch{}}var qt=Math.clz32?Math.clz32:Pe,he=Math.log,zt=Math.LN2;function Pe(t){return t>>>=0,t===0?32:31-(he(t)/zt|0)|0}var an=256,oi=262144,Cs=4194304;function Li(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function rr(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var R=o&134217727;return R!==0?(o=R&~c,o!==0?u=Li(o):(g&=R,g!==0?u=Li(g):a||(a=R&~t,a!==0&&(u=Li(a))))):(R=o&~c,R!==0?u=Li(R):g!==0?u=Li(g):a||(a=o&~t,a!==0&&(u=Li(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Ha(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function bo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var o=31-qt(a),u=1<<o;n|=t[o],a&=~u}return n}function ha(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function or(){var t=Cs;return Cs<<=1,(Cs&62914560)===0&&(Cs=4194304),t}function lr(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ga(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ur(t,n,a,o,u,c){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var R=t.entanglements,I=t.expirationTimes,Q=t.hiddenUpdates;for(a=g&~a;0<a;){var lt=31-qt(a),vt=1<<lt;R[lt]=0,I[lt]=-1;var K=Q[lt];if(K!==null)for(Q[lt]=null,lt=0;lt<K.length;lt++){var rt=K[lt];rt!==null&&(rt.lane&=-536870913)}a&=~vt}o!==0&&To(t,o,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~n))}function To(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-qt(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function Ao(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-qt(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function Va(t,n){var a=n&-n;return a=(a&42)!==0?1:Ro(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ro(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function cr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Co(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:vv(t.type))}function kl(t,n){var a=Gt.p;try{return Gt.p=t,n()}finally{Gt.p=a}}var Ui=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Ui,Ln="__reactProps$"+Ui,C="__reactContainer$"+Ui,H="__reactEvents$"+Ui,ut="__reactListeners$"+Ui,it="__reactHandles$"+Ui,st="__reactResources$"+Ui,Ct="__reactMarker$"+Ui,Wt="__reactLoad$"+Ui;function wt(t){delete t[Mn],delete t[Ln],delete t[ut],delete t[it]}function Bt(t){var n;if(n=t[Mn])return n;for(var a=t.parentNode;a;){if(n=a[C]||a[Mn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=J_(t);t!==null;){if(a=t[Mn])return a;t=J_(t)}return n}t=a,a=t.parentNode}return null}function Zt(t){if(t=t[Mn]||t[C]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function re(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function pe(t){var n=t[st];return n||(n=t[st]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Pt(t){t[Ct]=!0}function xe(t){t[Wt]=void 0}var sn=new Set,Ve={};function Re(t,n){rn(t,n),rn(t+"Capture",n)}function rn(t,n){for(Ve[t]=n,t=0;t<n.length;t++)sn.add(n[t])}var Kt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Tn={},Ne={};function pa(t){return nt.call(Ne,t)?!0:nt.call(Tn,t)?!1:Kt.test(t)?Ne[t]=!0:(Tn[t]=!0,!1)}var ue=!1;function ws(){var t=ue;return ue=!1,t}function li(t,n,a){if(pa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Si(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function me(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,o)}}function Ie(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function $n(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $e(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,c=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(g){a=""+g,c.call(this,g)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function cn(t){if(!t._valueTracker){var n=$n(t)?"checked":"value";t._valueTracker=$e(t,n,""+t[n])}}function xi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=$n(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}var Xl=/[\n"\\]/g;function Mi(t){return t.replace(Xl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ef(t,n,a,o,u,c,g,R){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Ie(n)):t.value!==""+Ie(n)&&(t.value=""+Ie(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?nf(t,Ie(t.value)):nf(t,Ie(n)):a!=null?nf(t,Ie(a)):o!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?t.name=""+Ie(R):t.removeAttribute("name")}function Em(t,n,a,o,u,c,g,R){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){cn(t);return}a=a!=null?""+Ie(a):"",n=n!=null?""+Ie(n):a,R||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=R?t.checked:!!o,t.defaultChecked=!!o,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),cn(t)}function nf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function fr(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+Ie(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function bm(t,n,a){if(n!=null&&(n=""+Ie(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Ie(a):""}function Tm(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(ae(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=Ie(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),cn(t)}function dr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Zx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Am(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||Zx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Rm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",ue=!0);for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&(Am(t,u,o),ue=!0)}else for(var c in n)n.hasOwnProperty(c)&&Am(t,c,n[c])}function af(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),jx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Wl(t){return jx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zi(){}var sf=null;function rf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var hr=null,pr=null;function Cm(t){var n=Zt(t);if(n&&(t=n.stateNode)){var a=t[Ln]||null;t:switch(t=n.stateNode,n.type){case"input":if(ef(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Mi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[Ln]||null;if(!u)throw Error(r(90));ef(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&xi(o)}break t;case"textarea":bm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&fr(t,!!a.multiple,n,!1)}}}var of=!1;function wm(t,n,a){if(of)return t(n,a);of=!0;try{var o=t(n);return o}finally{if(of=!1,(hr!==null||pr!==null)&&(Wu(),hr&&(n=hr,t=pr,pr=hr=null,Cm(n),t)))for(n=0;n<t.length;n++)Cm(t[n])}}function wo(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Ln]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ma=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),lf=!1;if(ma)try{var No={};Object.defineProperty(No,"passive",{get:function(){lf=!0}}),window.addEventListener("test",No,No),window.removeEventListener("test",No,No)}catch{lf=!1}var ka=null,uf=null,ql=null;function Nm(){if(ql)return ql;var t,n=uf,a=n.length,o,u="value"in ka?ka.value:ka.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var g=a-t;for(o=1;o<=g&&n[a-o]===u[c-o];o++);return ql=u.slice(t,1<o?1-o:void 0)}function Yl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Zl(){return!0}function Dm(){return!1}function qn(t){function n(a,o,u,c,g){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var R in t)t.hasOwnProperty(R)&&(a=t[R],this[R]=a?a(c):c[R]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Zl:Dm,this.isPropagationStopped=Dm,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Zl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Zl)},persist:function(){},isPersistent:Zl}),n}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kl=qn(Xa),Do=y({},Xa,{view:0,detail:0}),Qx=qn(Do),cf,ff,Lo,jl=y({},Do,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Lo&&(Lo&&t.type==="mousemove"?(cf=t.screenX-Lo.screenX,ff=t.screenY-Lo.screenY):ff=cf=0,Lo=t),cf)},movementY:function(t){return"movementY"in t?t.movementY:ff}}),Lm=qn(jl),Jx=y({},jl,{dataTransfer:0}),$x=qn(Jx),tM=y({},Do,{relatedTarget:0}),df=qn(tM),eM=y({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),nM=qn(eM),iM=y({},Xa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),aM=qn(iM),sM=y({},Xa,{data:0}),Um=qn(sM),rM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},oM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uM(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=lM[t])?!!n[t]:!1}function hf(){return uM}var cM=y({},Do,{key:function(t){if(t.key){var n=rM[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Yl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?oM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hf,charCode:function(t){return t.type==="keypress"?Yl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Yl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),fM=qn(cM),dM=y({},jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Om=qn(dM),hM=y({},Xa,{submitter:0}),pM=qn(hM),mM=y({},Do,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hf}),gM=qn(mM),_M=y({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),vM=qn(_M),SM=y({},jl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),xM=qn(SM),MM=y({},Xa,{newState:0,oldState:0,source:0}),yM=qn(MM),EM=[9,13,27,32],pf=ma&&"CompositionEvent"in window,Uo=null;ma&&"documentMode"in document&&(Uo=document.documentMode);var bM=ma&&"TextEvent"in window&&!Uo,Pm=ma&&(!pf||Uo&&8<Uo&&11>=Uo),Im=" ",Bm=!1;function Fm(t,n){switch(t){case"keyup":return EM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var mr=!1;function TM(t,n){switch(t){case"compositionend":return zm(n);case"keypress":return n.which!==32?null:(Bm=!0,Im);case"textInput":return t=n.data,t===Im&&Bm?null:t;default:return null}}function AM(t,n){if(mr)return t==="compositionend"||!pf&&Fm(t,n)?(t=Nm(),ql=uf=ka=null,mr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Pm&&n.locale!=="ko"?null:n.data;default:return null}}var RM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!RM[t.type]:n==="textarea"}function Gm(t,n,a,o){hr?pr?pr.push(o):pr=[o]:hr=o,n=Qu(n,"onChange"),0<n.length&&(a=new Kl("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var Oo=null,Po=null;function CM(t){C_(t,0)}function Ql(t){var n=re(t);if(xi(n))return t}function Vm(t,n){if(t==="change")return n}var km=!1;if(ma){var mf;if(ma){var gf="oninput"in document;if(!gf){var Xm=document.createElement("div");Xm.setAttribute("oninput","return;"),gf=typeof Xm.oninput=="function"}mf=gf}else mf=!1;km=mf&&(!document.documentMode||9<document.documentMode)}function Wm(){Oo&&(Oo.detachEvent("onpropertychange",qm),Po=Oo=null)}function qm(t){if(t.propertyName==="value"&&Ql(Po)){var n=[];Gm(n,Po,t,rf(t)),wm(CM,n)}}function wM(t,n,a){t==="focusin"?(Wm(),Oo=n,Po=a,Oo.attachEvent("onpropertychange",qm)):t==="focusout"&&Wm()}function NM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ql(Po)}function DM(t,n){if(t==="click")return Ql(n)}function LM(t,n){if(t==="input"||t==="change")return Ql(n)}function UM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ui=typeof Object.is=="function"?Object.is:UM;function Io(t,n){if(ui(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!nt.call(n,u)||!ui(t[u],n[u]))return!1}return!0}function _f(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ym(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Zm(t,n){var a=Ym(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Ym(a)}}function Km(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Km(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function jm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=_f(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=_f(t.document)}return n}function vf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var OM=ma&&"documentMode"in document&&11>=document.documentMode,gr=null,Sf=null,Bo=null,xf=!1;function Qm(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;xf||gr==null||gr!==_f(o)||(o=gr,"selectionStart"in o&&vf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Bo&&Io(Bo,o)||(Bo=o,o=Qu(Sf,"onSelect"),0<o.length&&(n=new Kl("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=gr)))}function Ns(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var _r={animationend:Ns("Animation","AnimationEnd"),animationiteration:Ns("Animation","AnimationIteration"),animationstart:Ns("Animation","AnimationStart"),transitionrun:Ns("Transition","TransitionRun"),transitionstart:Ns("Transition","TransitionStart"),transitioncancel:Ns("Transition","TransitionCancel"),transitionend:Ns("Transition","TransitionEnd")},Mf={},Jm={};ma&&(Jm=document.createElement("div").style,"AnimationEvent"in window||(delete _r.animationend.animation,delete _r.animationiteration.animation,delete _r.animationstart.animation),"TransitionEvent"in window||delete _r.transitionend.transition);function Ds(t){if(Mf[t])return Mf[t];if(!_r[t])return t;var n=_r[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Jm)return Mf[t]=n[a];return t}var $m=Ds("animationend"),tg=Ds("animationiteration"),eg=Ds("animationstart"),PM=Ds("transitionrun"),IM=Ds("transitionstart"),BM=Ds("transitioncancel"),ng=Ds("transitionend"),ig=new Map,yf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");yf.push("scrollEnd");function Oi(t,n){ig.set(t,n),Re(n,[t])}var FM=0;function ga(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Fi.identifierPrefix;var a=FM++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function ag(t){if(t==null||typeof t=="string")return t;var n=null,a=Br;if(a!==null)for(var o=0;o<a.length;o++){var u=t[a[o]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function _a(t,n){return t=ag(t),n=ag(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Jl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},yi=[],vr=0,Ef=0;function $l(){for(var t=vr,n=Ef=vr=0;n<t;){var a=yi[n];yi[n++]=null;var o=yi[n];yi[n++]=null;var u=yi[n];yi[n++]=null;var c=yi[n];if(yi[n++]=null,o!==null&&u!==null){var g=o.pending;g===null?u.next=u:(u.next=g.next,g.next=u),o.pending=u}c!==0&&sg(a,u,c)}}function tu(t,n,a,o){yi[vr++]=t,yi[vr++]=n,yi[vr++]=a,yi[vr++]=o,Ef|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function bf(t,n,a,o){return tu(t,n,a,o),eu(t)}function Ls(t,n){return tu(t,null,null,n),eu(t)}function sg(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,o=c.alternate,o!==null&&(o.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-qt(a),t=c.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),c):null}function eu(t){if(50<sl)throw sl=0,Xu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Sr={};function zM(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(t,n,a,o){return new zM(t,n,a,o)}function Tf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function va(t,n){var a=t.alternate;return a===null?(a=ti(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function rg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function nu(t,n,a,o,u,c){var g=0;if(o=t,typeof o=="function")Tf(o)&&(g=1);else if(typeof o=="string")g=hE(t,a,hn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(o){case Mt:return t=ti(31,a,n,u),t.elementType=Mt,t.lanes=c,t;case Y:return Us(a.children,u,c,n);case J:g=8,u|=24;break;case ht:return t=ti(12,a,n,u|2),t.elementType=ht,t.lanes=c,t;case V:return t=ti(13,a,n,u),t.elementType=V,t.lanes=c,t;case ct:return t=ti(19,a,n,u),t.elementType=ct,t.lanes=c,t;case Xt:case N:return t=u|32,t=ti(30,a,n,t),t.elementType=N,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case et:g=10;break t;case X:g=9;break t;case Z:g=11;break t;case at:g=14;break t;case ot:g=16,o=null;break t}g=29,a=Error(r(130,t===null?"null":typeof t,"")),o=null}return n=ti(g,a,n,u),n.elementType=t,n.type=o,n.lanes=c,n}function Us(t,n,a,o){return t=ti(7,t,o,n),t.lanes=a,t}function Af(t,n,a){return t=ti(6,t,null,n),t.lanes=a,t}function og(t){var n=ti(18,null,null,0);return n.stateNode=t,n}function Rf(t,n,a){return n=ti(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var lg=new WeakMap;function Ei(t,n){if(typeof t=="object"&&t!==null){var a=lg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:A(n)},lg.set(t,n),n)}return{value:t,source:n,stack:A(n)}}var xr=[],Mr=0,iu=null,Fo=0,bi=[],Ti=0,Wa=null,Ki=1,ji="";function Sa(t,n){xr[Mr++]=Fo,xr[Mr++]=iu,iu=t,Fo=n}function ug(t,n,a){bi[Ti++]=Ki,bi[Ti++]=ji,bi[Ti++]=Wa,Wa=t;var o=Ki;t=ji;var u=32-qt(o)-1;o&=~(1<<u),a+=1;var c=32-qt(n)+u;if(30<c){var g=u-u%5;c=(o&(1<<g)-1).toString(32),o>>=g,u-=g,Ki=1<<32-qt(n)+u|a<<u|o,ji=c+t}else Ki=1<<c|a<<u|o,ji=t}function au(t){t.return!==null&&(Sa(t,1),ug(t,1,0))}function Cf(t){for(;t===iu;)iu=xr[--Mr],xr[Mr]=null,Fo=xr[--Mr],xr[Mr]=null;for(;t===Wa;)Wa=bi[--Ti],bi[Ti]=null,ji=bi[--Ti],bi[Ti]=null,Ki=bi[--Ti],bi[Ti]=null}function cg(t,n){bi[Ti++]=Ki,bi[Ti++]=ji,bi[Ti++]=Wa,Ki=n.id,ji=n.overflow,Wa=t}var An=null,Qe=null,Me=!1,qa=null,Ai=!1,wf=Error(r(519));function Ya(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zo(Ei(n,t)),wf}function fg(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[Mn]=t,n[Ln]=o,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<ol.length;a++)be(ol[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),Em(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),Tm(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||L_(n.textContent,a)?(o.popover!=null&&(be("beforetoggle",n),be("toggle",n)),o.onScroll!=null&&be("scroll",n),o.onScrollEnd!=null&&be("scrollend",n),o.onClick!=null&&(n.onclick=Zi),n=!0):n=!1,n||Ya(t,!0)}function su(t){for(An=t.return;An;)switch(An.tag){case 5:case 31:case 13:Ai=!1;return;case 27:case 3:Ai=!0;return;default:An=An.return}}function yr(t){if(t!==An)return!1;if(!Me)return su(t),Me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||sh(t.type,t.memoizedProps)),a=!a),a&&Qe&&Ya(t),su(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=Q_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=Q_(t)}else n===27?(n=Qe,us(t.type)?(t=ph,ph=null,Qe=t):Qe=n):Qe=An?Ci(t.stateNode.nextSibling):null;return!0}function Os(){Qe=An=null,Me=!1}function Nf(){var t=qa;return t!==null&&(ii===null?ii=t:ii.push.apply(ii,t),qa=null),t}function zo(t){qa===null?qa=[t]:qa.push(t)}var Df=ze(null),Ps=null,xa=null;function Za(t,n,a){se(Df,n._currentValue),n._currentValue=a}function Ma(t){t._currentValue=Df.current,Oe(Df)}function ru(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Lf(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var g=u.child;c=c.firstContext;t:for(;c!==null;){var R=c;c=u;for(var I=0;I<n.length;I++)if(R.context===n[I]){c.lanes|=a,R=c.alternate,R!==null&&(R.lanes|=a),ru(c.return,a,t),o||(g=null);break t}c=R.next}}else if(u.tag===18){if(g=u.return,g===null)throw Error(r(341));g.lanes|=a,c=g.alternate,c!==null&&(c.lanes|=a),ru(g,a,t),g=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,g=u.alternate,g!==null&&(g.lanes|=a),ru(u.return,a,t),g=u.child,g=g!==null?g.sibling:null):g=u.child;if(g!==null)g.return=u;else for(g=u;g!==null;){if(g===t){g=null;break}if(u=g.sibling,u!==null){u.return=g.return,g=u;break}g=g.return}u=g}}function Is(t,n,a,o){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var g=u.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var R=u.type;ui(u.pendingProps.value,g.value)||(t!==null?t.push(R):t=[R])}}else if(u===Nn.current){if(g=u.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Yr):t=[Yr])}u=u.return}return t!==null&&Lf(n,t,a,o),n.flags|=262144,t!==null}function ou(t){for(t=t.firstContext;t!==null;){if(!ui(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Bs(t){Ps=t,xa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Un(t){return dg(Ps,t)}function lu(t,n){return Ps===null&&Bs(t),dg(t,n)}function dg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},xa===null){if(t===null)throw Error(r(308));xa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else xa=xa.next=n;return a}var HM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},GM=s.unstable_scheduleCallback,VM=s.unstable_NormalPriority,gn={$$typeof:et,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Uf(){return{controller:new HM,data:new Map,refCount:0}}function Ho(t){t.refCount--,t.refCount===0&&GM(VM,function(){t.controller.abort()})}function hg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var o=n[t];a.indexOf(o)===-1&&a.push(o)}}}var Go=null;function kM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Vo=null,Of=0,Fs=0,Er=null;function XM(t,n){if(Vo===null){var a=Vo=[];Of=0,Fs=jd(),Er={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Of++,n.then(pg,pg),n}function pg(){if(--Of===0&&(Go=null,Vo!==null)){Er!==null&&(Er.status="fulfilled");var t=Vo;Vo=null,Fs=0,Er=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function WM(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var mg=yt.S;yt.S=function(t,n){if(o_=dt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&XM(t,n),Go!==null)for(var a=Gr;a!==null;)hg(a,Go),a=a.next;if(a=t.types,a!==null){for(var o=Gr;o!==null;)hg(o,a),o=o.next;if(Fs!==0){o=Go,o===null&&(o=Go=[]);for(var u=0;u<a.length;u++){var c=a[u];o.indexOf(c)===-1&&o.push(c)}}}mg!==null&&mg(t,n)};var zs=ze(null);function Pf(){var t=zs.current;return t!==null?t:je.pooledCache}function uu(t,n){n===null?se(zs,zs.current):se(zs,n.pool)}function gg(){var t=Pf();return t===null?null:{parent:gn._currentValue,pool:t}}var br=Error(r(460)),If=Error(r(474)),cu=Error(r(542)),fu={then:function(){}};function _g(t){return t=t.status,t==="fulfilled"||t==="rejected"}function vg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Zi,Zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,xg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Zi,Zi);else{if(t=je,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,xg(t),t}throw Gs=n,br}}function Hs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Gs=a,br):a}}var Gs=null;function Sg(){if(Gs===null)throw Error(r(459));var t=Gs;return Gs=null,t}function xg(t){if(t===br||t===cu)throw Error(r(483))}var Tr=null,ko=0;function du(t){var n=ko;return ko+=1,Tr===null&&(Tr=[]),vg(Tr,t,n)}function Ka(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function hu(t,n){throw n.$$typeof===b?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Mg(t){function n(j,G){if(t){var tt=j.deletions;tt===null?(j.deletions=[G],j.flags|=16):tt.push(G)}}function a(j,G){if(!t)return null;for(;G!==null;)n(j,G),G=G.sibling;return null}function o(j){for(var G=new Map;j!==null;)j.key===null?G.set(j.index,j):G.set(j.key,j),j=j.sibling;return G}function u(j,G){return j=va(j,G),j.index=0,j.sibling=null,j}function c(j,G,tt){return j.index=tt,t?(tt=j.alternate,tt!==null?(tt=tt.index,tt<G?(j.flags|=2,G):tt):(j.flags|=134217730,G)):(j.flags|=1048576,G)}function g(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function R(j,G,tt,_t){return G===null||G.tag!==6?(G=Af(tt,j.mode,_t),G.return=j,G):(G=u(G,tt),G.return=j,G)}function I(j,G,tt,_t){var Yt=tt.type;return Yt===Y?(j=lt(j,G,tt.props.children,_t,tt.key),Ka(j,tt),j):G!==null&&(G.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===ot&&Hs(Yt)===G.type)?(G=u(G,tt.props),Ka(G,tt),G.return=j,G):(G=nu(tt.type,tt.key,tt.props,null,j.mode,_t),Ka(G,tt),G.return=j,G)}function Q(j,G,tt,_t){return G===null||G.tag!==4||G.stateNode.containerInfo!==tt.containerInfo||G.stateNode.implementation!==tt.implementation?(G=Rf(tt,j.mode,_t),G.return=j,G):(G=u(G,tt.children||[]),G.return=j,G)}function lt(j,G,tt,_t,Yt){return G===null||G.tag!==7?(G=Us(tt,j.mode,_t,Yt),G.return=j,G):(G=u(G,tt),G.return=j,G)}function vt(j,G,tt){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=Af(""+G,j.mode,tt),G.return=j,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case W:return tt=nu(G.type,G.key,G.props,null,j.mode,tt),Ka(tt,G),tt.return=j,tt;case k:return G=Rf(G,j.mode,tt),G.return=j,G;case ot:return G=Hs(G),vt(j,G,tt)}if(ae(G)||Et(G))return G=Us(G,j.mode,tt,null),G.return=j,G;if(typeof G.then=="function")return vt(j,du(G),tt);if(G.$$typeof===et)return vt(j,lu(j,G),tt);hu(j,G)}return null}function K(j,G,tt,_t){var Yt=G!==null?G.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Yt!==null?null:R(j,G,""+tt,_t);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case W:return tt.key===Yt?I(j,G,tt,_t):null;case k:return tt.key===Yt?Q(j,G,tt,_t):null;case ot:return tt=Hs(tt),K(j,G,tt,_t)}if(ae(tt)||Et(tt))return Yt!==null?null:lt(j,G,tt,_t,null);if(typeof tt.then=="function")return K(j,G,du(tt),_t);if(tt.$$typeof===et)return K(j,G,lu(j,tt),_t);hu(j,tt)}return null}function rt(j,G,tt,_t,Yt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return j=j.get(tt)||null,R(G,j,""+_t,Yt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case W:return j=j.get(_t.key===null?tt:_t.key)||null,I(G,j,_t,Yt);case k:return j=j.get(_t.key===null?tt:_t.key)||null,Q(G,j,_t,Yt);case ot:return _t=Hs(_t),rt(j,G,tt,_t,Yt)}if(ae(_t)||Et(_t))return j=j.get(tt)||null,lt(G,j,_t,Yt,null);if(typeof _t.then=="function")return rt(j,G,tt,du(_t),Yt);if(_t.$$typeof===et)return rt(j,G,tt,lu(G,_t),Yt);hu(G,_t)}return null}function Ft(j,G,tt,_t){for(var Yt=null,Ae=null,$t=G,oe=G=0,Sn=null;$t!==null&&oe<tt.length;oe++){$t.index>oe?(Sn=$t,$t=null):Sn=$t.sibling;var De=K(j,$t,tt[oe],_t);if(De===null){$t===null&&($t=Sn);break}t&&$t&&De.alternate===null&&n(j,$t),G=c(De,G,oe),Ae===null?Yt=De:Ae.sibling=De,Ae=De,$t=Sn}if(oe===tt.length)return a(j,$t),Me&&Sa(j,oe),Yt;if($t===null){for(;oe<tt.length;oe++)$t=vt(j,tt[oe],_t),$t!==null&&(G=c($t,G,oe),Ae===null?Yt=$t:Ae.sibling=$t,Ae=$t);return Me&&Sa(j,oe),Yt}for($t=o($t);oe<tt.length;oe++)Sn=rt($t,j,oe,tt[oe],_t),Sn!==null&&(t&&(De=Sn.alternate,De!==null&&$t.delete(De.key===null?oe:De.key)),G=c(Sn,G,oe),Ae===null?Yt=Sn:Ae.sibling=Sn,Ae=Sn);return t&&$t.forEach(function(ps){return n(j,ps)}),Me&&Sa(j,oe),Yt}function jt(j,G,tt,_t){if(tt==null)throw Error(r(151));for(var Yt=null,Ae=null,$t=G,oe=G=0,Sn=null,De=tt.next();$t!==null&&!De.done;oe++,De=tt.next()){$t.index>oe?(Sn=$t,$t=null):Sn=$t.sibling;var ps=K(j,$t,De.value,_t);if(ps===null){$t===null&&($t=Sn);break}t&&$t&&ps.alternate===null&&n(j,$t),G=c(ps,G,oe),Ae===null?Yt=ps:Ae.sibling=ps,Ae=ps,$t=Sn}if(De.done)return a(j,$t),Me&&Sa(j,oe),Yt;if($t===null){for(;!De.done;oe++,De=tt.next())De=vt(j,De.value,_t),De!==null&&(G=c(De,G,oe),Ae===null?Yt=De:Ae.sibling=De,Ae=De);return Me&&Sa(j,oe),Yt}for($t=o($t);!De.done;oe++,De=tt.next())De=rt($t,j,oe,De.value,_t),De!==null&&(t&&(Sn=De.alternate,Sn!==null&&$t.delete(Sn.key===null?oe:Sn.key)),G=c(De,G,oe),Ae===null?Yt=De:Ae.sibling=De,Ae=De);return t&&$t.forEach(function(TE){return n(j,TE)}),Me&&Sa(j,oe),Yt}function _e(j,G,tt,_t){if(typeof tt=="object"&&tt!==null&&tt.type===Y&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case W:t:{for(var Yt=tt.key;G!==null;){if(G.key===Yt){if(Yt=tt.type,Yt===Y){if(G.tag===7){a(j,G.sibling),_t=u(G,tt.props.children),Ka(_t,tt),_t.return=j,j=_t;break t}}else if(G.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===ot&&Hs(Yt)===G.type){a(j,G.sibling),_t=u(G,tt.props),Ka(_t,tt),_t.return=j,j=_t;break t}a(j,G);break}else n(j,G);G=G.sibling}tt.type===Y?(_t=Us(tt.props.children,j.mode,_t,tt.key),Ka(_t,tt),_t.return=j,j=_t):(_t=nu(tt.type,tt.key,tt.props,null,j.mode,_t),Ka(_t,tt),_t.return=j,j=_t)}return g(j);case k:t:{for(Yt=tt.key;G!==null;){if(G.key===Yt)if(G.tag===4&&G.stateNode.containerInfo===tt.containerInfo&&G.stateNode.implementation===tt.implementation){a(j,G.sibling),_t=u(G,tt.children||[]),_t.return=j,j=_t;break t}else{a(j,G);break}else n(j,G);G=G.sibling}_t=Rf(tt,j.mode,_t),_t.return=j,j=_t}return g(j);case ot:return tt=Hs(tt),_e(j,G,tt,_t)}if(ae(tt))return Ft(j,G,tt,_t);if(Et(tt)){if(Yt=Et(tt),typeof Yt!="function")throw Error(r(150));return tt=Yt.call(tt),jt(j,G,tt,_t)}if(typeof tt.then=="function")return _e(j,G,du(tt),_t);if(tt.$$typeof===et)return _e(j,G,lu(j,tt),_t);hu(j,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,G!==null&&G.tag===6?(a(j,G.sibling),_t=u(G,tt),_t.return=j,j=_t):(a(j,G),_t=Af(tt,j.mode,_t),_t.return=j,j=_t),g(j)):a(j,G)}return function(j,G,tt,_t){try{ko=0;var Yt=_e(j,G,tt,_t);return Tr=null,Yt}catch($t){if($t===br||$t===cu)throw $t;var Ae=ti(29,$t,null,j.mode);return Ae.lanes=_t,Ae.return=j,Ae}finally{}}}var Vs=Mg(!0),yg=Mg(!1),ja=!1;function Bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ff(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Qa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ja(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Be&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=eu(t),sg(t,null,a),n}return tu(t,o,n,a),eu(t)}function Xo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Ao(t,a)}}function zf(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=g:c=c.next=g,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Hf=!1;function Wo(){if(Hf){var t=Er;if(t!==null)throw t}}function qo(t,n,a,o){Hf=!1;var u=t.updateQueue;ja=!1;var c=u.firstBaseUpdate,g=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var I=R,Q=I.next;I.next=null,g===null?c=Q:g.next=Q,g=I;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,R=lt.lastBaseUpdate,R!==g&&(R===null?lt.firstBaseUpdate=Q:R.next=Q,lt.lastBaseUpdate=I))}if(c!==null){var vt=u.baseState;g=0,lt=Q=I=null,R=c;do{var K=R.lane&-536870913,rt=K!==R.lane;if(rt?(Te&K)===K:(o&K)===K){K!==0&&K===Fs&&(Hf=!0),lt!==null&&(lt=lt.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var Ft=t,jt=R;K=n;var _e=a;switch(jt.tag){case 1:if(Ft=jt.payload,typeof Ft=="function"){vt=Ft.call(_e,vt,K);break t}vt=Ft;break t;case 3:Ft.flags=Ft.flags&-65537|128;case 0:if(Ft=jt.payload,K=typeof Ft=="function"?Ft.call(_e,vt,K):Ft,K==null)break t;vt=y({},vt,K);break t;case 2:ja=!0}}K=R.callback,K!==null&&(t.flags|=64,rt&&(t.flags|=8192),rt=u.callbacks,rt===null?u.callbacks=[K]:rt.push(K))}else rt={lane:K,tag:R.tag,payload:R.payload,callback:R.callback,next:null},lt===null?(Q=lt=rt,I=vt):lt=lt.next=rt,g|=K;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;rt=R,R=rt.next,rt.next=null,u.lastBaseUpdate=rt,u.shared.pending=null}}while(!0);lt===null&&(I=vt),u.baseState=I,u.firstBaseUpdate=Q,u.lastBaseUpdate=lt,c===null&&(u.shared.lanes=0),ss|=g,t.lanes=g,t.memoizedState=vt}}function Eg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function bg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Eg(a[t],n)}var $a=ze(null),pu=ze(0);function Tg(t,n){t=Aa,se(pu,t),se($a,n),Aa=t|n.baseLanes}function Gf(){se(pu,Aa),se($a,$a.current)}function Vf(){Aa=pu.current,Oe($a),Oe(pu)}var On=ze(null),Vn=null;function ts(t){var n=t.alternate;se(Pn,Pn.current&1),se(On,t),Vn===null&&(n===null||$a.current!==null||n.memoizedState!==null)&&(Vn=t)}function kf(t){se(Pn,Pn.current),se(On,t),Vn===null&&(Vn=t)}function Ag(t){t.tag===22?(se(Pn,Pn.current),se(On,t),Vn===null&&(Vn=t)):es()}function es(){se(Pn,Pn.current),se(On,On.current)}function ci(t){Oe(On),Vn===t&&(Vn=null),Oe(Pn)}var Pn=ze(0);function Yo(t,n){se(On,On.current),se(Pn,n)}function Xf(t){Oe(Pn),Oe(On),Vn===t&&(Vn=null)}function mu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||dh(a)||hh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ya=0,ge=null,Ke=null,_n=null,gu=!1,Ar=!1,ks=!1,_u=0,Zo=0,Rr=null,qM=0;function fn(){throw Error(r(321))}function Wf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ui(t[a],n[a]))return!1;return!0}function qf(t,n,a,o,u,c){return ya=c,ge=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,yt.H=t===null||t.memoizedState===null?u0:c0,ks=!1,c=a(o,u),ks=!1,Ar&&(c=Cg(n,a,o,u)),Rg(t),c}function Rg(t){yt.H=bu;var n=Ke!==null&&Ke.next!==null;if(ya=0,_n=Ke=ge=null,gu=!1,Zo=0,Rr=null,n)throw Error(r(300));t===null||vn||(t=t.dependencies,t!==null&&ou(t)&&(vn=!0))}function Cg(t,n,a,o){ge=t;var u=0;do{if(Ar&&(Rr=null),Zo=0,Ar=!1,25<=u)throw Error(r(301));if(u+=1,_n=Ke=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}yt.H=ty,c=n(a,o)}while(Ar);return c}function YM(){var t=yt.H,n=t.useState()[0];return n=typeof n.then=="function"?Ko(n):n,t=t.useState()[0],(Ke!==null?Ke.memoizedState:null)!==t&&(ge.flags|=1024),n}function Yf(){var t=_u!==0;return _u=0,t}function Zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Kf(t){if(gu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}gu=!1}ya=0,_n=Ke=ge=null,Ar=!1,Zo=_u=0,Rr=null}function Yn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _n===null?ge.memoizedState=_n=t:_n=_n.next=t,_n}function mn(){if(Ke===null){var t=ge.alternate;t=t!==null?t.memoizedState:null}else t=Ke.next;var n=_n===null?ge.memoizedState:_n.next;if(n!==null)_n=n,Ke=t;else{if(t===null)throw ge.alternate===null?Error(r(467)):Error(r(310));Ke=t,t={memoizedState:Ke.memoizedState,baseState:Ke.baseState,baseQueue:Ke.baseQueue,queue:Ke.queue,next:null},_n===null?ge.memoizedState=_n=t:_n=_n.next=t}return _n}function vu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ko(t){var n=Zo;return Zo+=1,Rr===null&&(Rr=[]),t=vg(Rr,t,n),n=ge,(_n===null?n.memoizedState:_n.next)===null&&(n=n.alternate,yt.H=n===null||n.memoizedState===null?u0:c0),t}function Su(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ko(t);if(t.$$typeof===$)return;if(t.$$typeof===et)return Un(t)}throw Error(r(438,String(t)))}function jf(t){var n=null,a=ge.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=ge.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=vu(),ge.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=ie;return n.index++,a}function Ea(t,n){return typeof n=="function"?n(t):n}function xu(t){var n=mn();return Qf(n,Ke,t)}function Qf(t,n,a){var o=t.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var u=t.baseQueue,c=o.pending;if(c!==null){if(u!==null){var g=u.next;u.next=c.next,c.next=g}n.baseQueue=u=c,o.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var R=g=null,I=null,Q=n,lt=!1;do{var vt=Q.lane&-536870913;if(vt!==Q.lane?(Te&vt)===vt:(ya&vt)===vt){var K=Q.revertLane;if(K===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),vt===Fs&&(lt=!0);else if((ya&K)===K){Q=Q.next,K===Fs&&(lt=!0);continue}else vt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(R=I=vt,g=c):I=I.next=vt,ge.lanes|=K,ss|=K;vt=Q.action,ks&&a(c,vt),c=Q.hasEagerState?Q.eagerState:a(c,vt)}else K={lane:vt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(R=I=K,g=c):I=I.next=K,ge.lanes|=vt,ss|=vt;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?g=c:I.next=R,!ui(c,t.memoizedState)&&(vn=!0,lt&&(a=Er,a!==null)))throw a;t.memoizedState=c,t.baseState=g,t.baseQueue=I,o.lastRenderedState=c}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Jf(t){var n=mn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var g=u=u.next;do c=t(c,g.action),g=g.next;while(g!==u);ui(c,n.memoizedState)||(vn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,o]}function wg(t,n,a){var o=ge,u=mn(),c=Me;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!ui((Ke||u).memoizedState,a);if(g&&(u.memoizedState=a,vn=!0),u=u.queue,ed(Lg.bind(null,o,u,t),[t]),t=u.getSnapshot!==n||g||_n!==null&&(_n.memoizedState.tag&1)!==0,Cr(t?9:8,{destroy:void 0},Dg.bind(null,o,u,a,n),null),t){if(o.flags|=2048,je===null)throw Error(r(349));c||(ya&127)!==0||Ng(o,n,a)}return a}function Ng(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ge.updateQueue,n===null?(n=vu(),ge.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Dg(t,n,a,o){n.value=a,n.getSnapshot=o,Ug(n)&&Og(t)}function Lg(t,n,a){return a(function(){Ug(n)&&Og(t)})}function Ug(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ui(t,a)}catch{return!0}}function Og(t){var n=Ls(t,2);n!==null&&ai(n,t,2)}function $f(t){var n=Yn();if(typeof t=="function"){var a=t;if(t=a(),ks){Tt(!0);try{a()}finally{Tt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:t},n}function Pg(t,n,a,o){return t.baseState=a,Qf(t,Ke,typeof o=="function"?o:Ea)}function ZM(t,n,a,o,u){if(Eu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};yt.T!==null?a(!0):c.isTransition=!1,o(c),a=n.pending,a===null?(c.next=n.pending=c,Ig(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Ig(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var c=yt.T,g={};g.types=c!==null?c.types:null,yt.T=g;try{var R=a(u,o),I=yt.S;I!==null&&I(g,R),Bg(t,n,R)}catch(Q){td(t,n,Q)}finally{c!==null&&g.types!==null&&(c.types=g.types),yt.T=c}}else try{c=a(u,o),Bg(t,n,c)}catch(Q){td(t,n,Q)}}function Bg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Fg(t,n,o)},function(o){return td(t,n,o)}):Fg(t,n,a)}function Fg(t,n,a){n.status="fulfilled",n.value=a,zg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Ig(t,a)))}function td(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,zg(n),n=n.next;while(n!==o)}t.action=null}function zg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Hg(t,n){return n}function Gg(t,n){if(Me){var a=je.formState;if(a!==null){t:{var o=ge;if(Me){if(Qe){e:{for(var u=Qe,c=Ai;u.nodeType!==8;){if(!c){u=null;break e}if(u=Ci(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){Qe=Ci(u.nextSibling),o=u.data==="F!";break t}}Ya(o)}o=!1}o&&(n=a[0])}}return a=Yn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hg,lastRenderedState:n},a.queue=o,a=r0.bind(null,ge,o),o.dispatch=a,o=$f(!1),c=rd.bind(null,ge,!1,o.queue),o=Yn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=ZM.bind(null,ge,u,c,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function Vg(t){var n=mn();return kg(n,Ke,t)}function kg(t,n,a){if(n=Qf(t,n,Hg)[0],t=xu(Ea)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Ko(n)}catch(g){throw g===br?cu:g}else o=n;n=mn();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(ge.flags|=2048,Cr(9,{destroy:void 0},KM.bind(null,u,a),null)),[o,c,t]}function KM(t,n){t.action=n}function Xg(t){var n=mn(),a=Ke;if(a!==null)return kg(n,a,t);mn(),n=n.memoizedState,a=mn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function Cr(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=ge.updateQueue,n===null&&(n=vu(),ge.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function Wg(){return mn().memoizedState}function Mu(t,n,a,o){var u=Yn();ge.flags|=t,u.memoizedState=Cr(1|n,{destroy:void 0},a,o===void 0?null:o)}function yu(t,n,a,o){var u=mn();o=o===void 0?null:o;var c=u.memoizedState.inst;Ke!==null&&o!==null&&Wf(o,Ke.memoizedState.deps)?u.memoizedState=Cr(n,c,a,o):(ge.flags|=t,u.memoizedState=Cr(1|n,c,a,o))}function qg(t,n){Mu(8390656,8,t,n)}function ed(t,n){yu(2048,8,t,n)}function jM(t){ge.flags|=4;var n=ge.updateQueue;if(n===null)n=vu(),ge.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Yg(t){var n=mn().memoizedState;return jM({ref:n,nextImpl:t}),function(){if((Be&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Zg(t,n){return yu(4,2,t,n)}function Kg(t,n){return yu(4,4,t,n)}function jg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Qg(t,n,a){a=a!=null?a.concat([t]):null,yu(4,4,jg.bind(null,n,t),a)}function nd(){}function Jg(t,n){var a=mn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Wf(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function $g(t,n){var a=mn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Wf(n,o[1]))return o[0];if(o=t(),ks){Tt(!0);try{t()}finally{Tt(!1)}}return a.memoizedState=[o,n],o}function id(t,n,a){return a===void 0||(ya&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=u_(),ge.lanes|=t,ss|=t,a)}function t0(t,n,a,o){return ui(a,n)?a:$a.current!==null?(t=id(t,a,o),ui(t,n)||(vn=!0),t):(ya&106)===0||(ya&1073741824)!==0&&(Te&261930)===0?(vn=!0,t.memoizedState=a):(t=u_(),ge.lanes|=t,ss|=t,n)}function e0(t,n,a,o,u){var c=Gt.p;Gt.p=c!==0&&8>c?c:8;var g=yt.T,R={};R.types=g!==null?g.types:null,yt.T=R,rd(t,!1,n,a);try{var I=u(),Q=yt.S;if(Q!==null&&Q(R,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var lt=WM(I,o);jo(t,n,lt,pi(t))}else jo(t,n,o,pi(t))}catch(vt){jo(t,n,{then:function(){},status:"rejected",reason:vt},pi())}finally{Gt.p=c,g!==null&&R.types!==null&&(g.types=R.types),yt.T=g}}function QM(){}function ad(t,n,a,o){if(t.tag!==5)throw Error(r(476));var u=n0(t).queue;e0(t,u,n,ye,a===null?QM:function(){return i0(t),a(o)})}function n0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ye,baseState:ye,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:ye},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function i0(t){var n=n0(t);n.next===null&&(n=t.alternate.memoizedState),jo(t,n.next.queue,{},pi())}function sd(){return Un(Yr)}function a0(){return mn().memoizedState}function s0(){return mn().memoizedState}function JM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=pi();t=Qa(a);var o=Ja(n,t,a);o!==null&&(ai(o,n,a),Xo(o,n,a)),n={cache:Uf()},t.payload=n;return}n=n.return}}function $M(t,n,a){var o=pi();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Eu(t)?o0(n,a):(a=bf(t,n,a,o),a!==null&&(ai(a,t,o),l0(a,n,o)))}function r0(t,n,a){var o=pi();jo(t,n,a,o)}function jo(t,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Eu(t))o0(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,R=c(g,a);if(u.hasEagerState=!0,u.eagerState=R,ui(R,g))return tu(t,n,u,0),je===null&&$l(),!1}catch{}finally{}if(a=bf(t,n,u,o),a!==null)return ai(a,t,o),l0(a,n,o),!0}return!1}function rd(t,n,a,o){if(o={lane:2,revertLane:jd(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Eu(t)){if(n)throw Error(r(479))}else n=bf(t,a,o,2),n!==null&&ai(n,t,2)}function Eu(t){var n=t.alternate;return t===ge||n!==null&&n===ge}function o0(t,n){Ar=gu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function l0(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Ao(t,a)}}var bu={readContext:Un,use:Su,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useLayoutEffect:fn,useInsertionEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useSyncExternalStore:fn,useId:fn,useHostTransitionStatus:fn,useFormState:fn,useActionState:fn,useOptimistic:fn,useMemoCache:fn,useCacheRefresh:fn,useEffectEvent:fn},u0={readContext:Un,use:Su,useCallback:function(t,n){return Yn().memoizedState=[t,n===void 0?null:n],t},useContext:Un,useEffect:qg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Mu(4194308,4,jg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Mu(4194308,4,t,n)},useInsertionEffect:function(t,n){Mu(4,2,t,n)},useMemo:function(t,n){var a=Yn();n=n===void 0?null:n;var o=t();if(ks){Tt(!0);try{t()}finally{Tt(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=Yn();if(a!==void 0){var u=a(n);if(ks){Tt(!0);try{a(n)}finally{Tt(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=$M.bind(null,ge,t),[o.memoizedState,t]},useRef:function(t){var n=Yn();return t={current:t},n.memoizedState=t},useState:function(t){t=$f(t);var n=t.queue,a=r0.bind(null,ge,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:nd,useDeferredValue:function(t,n){var a=Yn();return id(a,t,n)},useTransition:function(){var t=$f(!1);return t=e0.bind(null,ge,t.queue,!0,!1),Yn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=ge,u=Yn();if(Me){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),je===null)throw Error(r(349));(Te&127)!==0||Ng(o,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,qg(Lg.bind(null,o,c,t),[t]),o.flags|=2048,Cr(9,{destroy:void 0},Dg.bind(null,o,c,a,n),null),a},useId:function(){var t=Yn(),n=je.identifierPrefix;if(Me){var a=ji,o=Ki;a=(o&~(1<<32-qt(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=_u++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=qM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:sd,useFormState:Gg,useActionState:Gg,useOptimistic:function(t){var n=Yn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=rd.bind(null,ge,!0,a),a.dispatch=n,[t,n]},useMemoCache:jf,useCacheRefresh:function(){return Yn().memoizedState=JM.bind(null,ge)},useEffectEvent:function(t){var n=Yn(),a={impl:t};return n.memoizedState=a,function(){if((Be&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},c0={readContext:Un,use:Su,useCallback:Jg,useContext:Un,useEffect:ed,useImperativeHandle:Qg,useInsertionEffect:Zg,useLayoutEffect:Kg,useMemo:$g,useReducer:xu,useRef:Wg,useState:function(){return xu(Ea)},useDebugValue:nd,useDeferredValue:function(t,n){var a=mn();return t0(a,Ke.memoizedState,t,n)},useTransition:function(){var t=xu(Ea)[0],n=mn().memoizedState;return[typeof t=="boolean"?t:Ko(t),n]},useSyncExternalStore:wg,useId:a0,useHostTransitionStatus:sd,useFormState:Vg,useActionState:Vg,useOptimistic:function(t,n){var a=mn();return Pg(a,Ke,t,n)},useMemoCache:jf,useCacheRefresh:s0,useEffectEvent:Yg},ty={readContext:Un,use:Su,useCallback:Jg,useContext:Un,useEffect:ed,useImperativeHandle:Qg,useInsertionEffect:Zg,useLayoutEffect:Kg,useMemo:$g,useReducer:Jf,useRef:Wg,useState:function(){return Jf(Ea)},useDebugValue:nd,useDeferredValue:function(t,n){var a=mn();return Ke===null?id(a,t,n):t0(a,Ke.memoizedState,t,n)},useTransition:function(){var t=Jf(Ea)[0],n=mn().memoizedState;return[typeof t=="boolean"?t:Ko(t),n]},useSyncExternalStore:wg,useId:a0,useHostTransitionStatus:sd,useFormState:Xg,useActionState:Xg,useOptimistic:function(t,n){var a=mn();return Ke!==null?Pg(a,Ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:jf,useCacheRefresh:s0,useEffectEvent:Yg};function od(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:y({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ld={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=pi(),u=Qa(o);u.payload=n,a!=null&&(u.callback=a),n=Ja(t,u,o),n!==null&&(ai(n,t,o),Xo(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=pi(),u=Qa(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ja(t,u,o),n!==null&&(ai(n,t,o),Xo(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=pi(),o=Qa(a);o.tag=2,n!=null&&(o.callback=n),n=Ja(t,o,a),n!==null&&(ai(n,t,a),Xo(n,t,a))}};function f0(t,n,a,o,u,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,c,g):n.prototype&&n.prototype.isPureReactComponent?!Io(a,o)||!Io(u,c):!0}function d0(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&ld.enqueueReplaceState(n,n.state,null)}function Xs(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=y({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function h0(t){Jl(t)}function p0(t){console.error(t)}function m0(t){Jl(t)}function Tu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function g0(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function ud(t,n,a){return a=Qa(a),a.tag=3,a.payload={element:null},a.callback=function(){Tu(t,n)},a}function _0(t){return t=Qa(t),t.tag=3,t}function v0(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=o.value;t.payload=function(){return u(c)},t.callback=function(){g0(n,a,o)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){g0(n,a,o),typeof u!="function"&&(rs===null?rs=new Set([this]):rs.add(this));var R=o.stack;this.componentDidCatch(o.value,{componentStack:R!==null?R:""})})}function ey(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Is(n,a,u,!0),a=On.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Vn===null?qu():a.alternate===null&&dn===0&&(dn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===fu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Yd(t,o,u)),!1;case 22:return a.flags|=65536,o===fu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Yd(t,o,u)),!1}throw Error(r(435,a.tag))}return Yd(t,o,u),qu(),!1}if(Me)return n=On.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==wf&&(t=Error(r(422),{cause:o}),zo(Ei(t,a)))):(o!==wf&&(n=Error(r(423),{cause:o}),zo(Ei(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=Ei(o,a),u=ud(t.stateNode,o,u),zf(t,u),dn!==4&&(dn=2)),!1;var c=Error(r(520),{cause:o});if(c=Ei(c,a),al===null?al=[c]:al.push(c),dn!==4&&(dn=2),n===null)return!0;o=Ei(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=ud(a.stateNode,o,t),zf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(rs===null||!rs.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=_0(u),v0(u,t,a,o),zf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var cd=Error(r(461)),vn=!1;function yn(t,n,a,o){n.child=t===null?yg(n,null,a,o):Vs(n,t.child,a,o)}function S0(t,n,a,o,u){a=a.render;var c=n.ref;if("ref"in o){var g={};for(var R in o)R!=="ref"&&(g[R]=o[R])}else g=o;return Bs(n),o=qf(t,n,a,g,c,u),R=Yf(),t!==null&&!vn?(Zf(t,n,u),ba(t,n,u)):(Me&&R&&au(n),n.flags|=1,yn(t,n,o,u),n.child)}function x0(t,n,a,o,u){if(t===null){var c=a.type;return typeof c=="function"&&!Tf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,M0(t,n,c,o,u)):(t=nu(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!vd(t,u)){var g=c.memoizedProps;if(a=a.compare,a=a!==null?a:Io,a(g,o)&&t.ref===n.ref)return ba(t,n,u)}return n.flags|=1,t=va(c,o),t.ref=n.ref,t.return=n,n.child=t}function M0(t,n,a,o,u){if(t!==null){var c=t.memoizedProps;if(Io(c,o)&&t.ref===n.ref)if(vn=!1,n.pendingProps=o=c,vd(t,u))(t.flags&131072)!==0&&(vn=!0);else return n.lanes=t.lanes,ba(t,n,u)}return fd(t,n,a,o,u)}function y0(t,n,a,o){var u=o.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~c}else o=0,n.child=null;return E0(t,n,c,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&uu(n,c!==null?c.cachePool:null),c!==null?Tg(n,c):Gf(),Ag(n);else return o=n.lanes=536870912,E0(t,n,c!==null?c.baseLanes|a:a,a,o)}else c!==null?(uu(n,c.cachePool),Tg(n,c),es(),n.memoizedState=null):(t!==null&&uu(n,null),Gf(),es());return yn(t,n,u,a),n.child}function Qo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function E0(t,n,a,o,u){var c=Pf();return c=c===null?null:{parent:gn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&uu(n,null),Gf(),Ag(n),t!==null&&Is(t,n,o,!0),n.childLanes=u,null}function Au(t,n){return n=Ru({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function b0(t,n,a){return Vs(n,t.child,null,a),t=Au(n,n.pendingProps),t.flags|=2,ci(n),n.memoizedState=null,t}function ny(t,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Me){if(o.mode==="hidden")return t=Au(n,o),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Qo(null,t);if(kf(n),(t=Qe)?(t=j_(t,Ai),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Wa!==null?{id:Ki,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},a=og(t),a.return=n,n.child=a,An=n,Qe=null)):t=null,t===null)throw Ya(n);return n.lanes=536870912,null}return Au(n,o)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(kf(n),u)if(n.flags&256)n.flags&=-257,n=b0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(vn||Is(t,n,a,!1),u=(a&t.childLanes)!==0,vn||u){if($a.current===null){if(o=je,o!==null&&(g=Va(o,a),g!==0&&g!==c.retryLane))throw c.retryLane=g,Ls(t,g),ai(o,t,g),cd;qu()}n=b0(t,n,a)}else t=c.treeContext,Qe=Ci(g.nextSibling),An=n,Me=!0,qa=null,Ai=!1,t!==null&&cg(n,t),n=Au(n,o),n.flags|=134221824;return n}return t=va(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function wr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function fd(t,n,a,o,u){return Bs(n),a=qf(t,n,a,o,void 0,u),o=Yf(),t!==null&&!vn?(Zf(t,n,u),ba(t,n,u)):(Me&&o&&au(n),n.flags|=1,yn(t,n,a,u),n.child)}function T0(t,n,a,o,u,c){return Bs(n),n.updateQueue=null,a=Cg(n,o,a,u),Rg(t),o=Yf(),t!==null&&!vn?(Zf(t,n,c),ba(t,n,c)):(Me&&o&&au(n),n.flags|=1,yn(t,n,a,c),n.child)}function A0(t,n,a,o,u){if(Bs(n),n.stateNode===null){var c=Sr,g=a.contextType;typeof g=="object"&&g!==null&&(c=Un(g)),c=new a(o,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=ld,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=o,c.state=n.memoizedState,c.refs={},Bf(n),g=a.contextType,c.context=typeof g=="object"&&g!==null?Un(g):Sr,c.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(od(n,a,g,o),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&ld.enqueueReplaceState(c,c.state,null),qo(n,o,c,u),Wo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){c=n.stateNode;var R=n.memoizedProps,I=Xs(a,R);c.props=I;var Q=c.context,lt=a.contextType;g=Sr,typeof lt=="object"&&lt!==null&&(g=Un(lt));var vt=a.getDerivedStateFromProps;lt=typeof vt=="function"||typeof c.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,lt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(R||Q!==g)&&d0(n,c,o,g),ja=!1;var K=n.memoizedState;c.state=K,qo(n,o,c,u),Wo(),Q=n.memoizedState,R||K!==Q||ja?(typeof vt=="function"&&(od(n,a,vt,o),Q=n.memoizedState),(I=ja||f0(n,a,I,o,K,Q,g))?(lt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=Q),c.props=o,c.state=Q,c.context=g,o=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{c=n.stateNode,Ff(t,n),g=n.memoizedProps,lt=Xs(a,g),c.props=lt,vt=n.pendingProps,K=c.context,Q=a.contextType,I=Sr,typeof Q=="object"&&Q!==null&&(I=Un(Q)),R=a.getDerivedStateFromProps,(Q=typeof R=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==vt||K!==I)&&d0(n,c,o,I),ja=!1,K=n.memoizedState,c.state=K,qo(n,o,c,u),Wo();var rt=n.memoizedState;g!==vt||K!==rt||ja||t!==null&&t.dependencies!==null&&ou(t.dependencies)?(typeof R=="function"&&(od(n,a,R,o),rt=n.memoizedState),(lt=ja||f0(n,a,lt,o,K,rt,I)||t!==null&&t.dependencies!==null&&ou(t.dependencies))?(Q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(o,rt,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(o,rt,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=rt),c.props=o,c.state=rt,c.context=I,o=lt):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),o=!1)}return c=o,wr(t,n),o=(n.flags&128)!==0,c||o?(c=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&o?(n.child=Vs(n,t.child,null,u),n.child=Vs(n,null,a,u)):yn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=ba(t,n,u),t}function R0(t,n,a,o){return Os(),n.flags|=256,yn(t,n,a,o),n.child}var dd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function hd(t){return{baseLanes:t,cachePool:gg()}}function pd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=hi),t}function C0(t,n,a){var o=n.pendingProps,u=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(Pn.current&2)!==0),g&&(u=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(Me){if(u?ts(n):es(),(t=Qe)?(t=j_(t,Ai),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Wa!==null?{id:Ki,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},a=og(t),a.return=n,n.child=a,An=n,Qe=null)):t=null,t===null)throw Ya(n);return hh(t)?n.lanes=32:n.lanes=536870912,null}return c=o.children,o=o.fallback,u?(es(),u=n.mode,c=Ru({mode:"hidden",children:c},u),o=Us(o,u,a,null),c.return=n,o.return=n,c.sibling=o,n.child=c,o=n.child,o.memoizedState=hd(a),o.childLanes=pd(t,g,a),n.memoizedState=dd,Qo(null,o)):(ts(n),md(n,c))}var R=t.memoizedState;if(R!==null){var I=R.dehydrated;if(I!==null)return iy(t,n,c,g,o,I,R,a)}return u?(es(),u=o.fallback,c=n.mode,R=t.child,I=R.sibling,o=va(R,{mode:"hidden",children:o.children}),o.subtreeFlags=R.subtreeFlags&1206910976,I!==null?u=va(I,u):(u=Us(u,c,a,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,Qo(null,o),o=n.child,u=t.child.memoizedState,u===null?u=hd(a):(c=u.cachePool,c!==null?(R=gn._currentValue,c=c.parent!==R?{parent:R,pool:R}:c):c=gg(),u={baseLanes:u.baseLanes|a,cachePool:c}),o.memoizedState=u,o.childLanes=pd(t,g,a),n.memoizedState=dd,Qo(t.child,o)):(ts(n),a=t.child,t=a.sibling,a=va(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function md(t,n){return n=Ru({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Ru(t,n){return t=ti(22,t,null,n),t.lanes=0,t}function Cu(t,n,a){return Vs(n,t.child,null,a),t=md(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function iy(t,n,a,o,u,c,g,R){if(a)return n.flags&256?(ts(n),n.flags&=-257,Cu(t,n,R)):n.memoizedState!==null?(es(),n.child=t.child,n.flags|=128,null):(es(),c=u.fallback,g=n.mode,u=Ru({mode:"visible",children:u.children},g),c=Us(c,g,R,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Vs(n,t.child,null,R),u=n.child,u.memoizedState=hd(R),u.childLanes=pd(t,o,R),n.memoizedState=dd,Qo(null,u));if(ts(n),hh(c)){if(o=c.nextSibling&&c.nextSibling.dataset,o)var I=o.dgst;return o=I,o!==""&&(u=Error(r(419)),u.stack="",u.digest=o,zo({value:u,source:null,stack:null})),Cu(t,n,R)}if(vn||Is(t,n,R,!1),o=(R&t.childLanes)!==0,vn||o){if($a.current!==null)return Cu(t,n,R);if(o=je,o!==null&&(u=Va(o,R),u!==0&&u!==g.retryLane))throw g.retryLane=u,Ls(t,u),ai(o,t,u),cd;return dh(c)||qu(),Cu(t,n,R)}return dh(c)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Qe=Ci(c.nextSibling),An=n,Me=!0,qa=null,Ai=!1,t!==null&&cg(n,t),n=md(n,u.children),n.flags|=134221824,n)}function w0(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),ru(t.return,n,a)}function N0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&mu(a)===null&&(n=t),t=t.sibling}return n}function wu(t,n,a,o,u,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=o,g.tail=a,g.tailMode=u,g.treeForkCount=c)}function gd(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function _d(t,n,a){var o=n.pendingProps,u=o.revealOrder,c=o.tail;o=o.children;var g=Pn.current;if(n.flags&128)return Yo(n,g),null;var R=(g&2)!==0;if(R?(g=g&1|2,n.flags|=128):g&=1,Yo(n,g),u==="backwards"&&t!==null?(gd(t),yn(t,n,o,a),gd(t)):yn(t,n,o,a),o=Me?Fo:0,!R&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&w0(t,a,n);else if(t.tag===19)w0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=N0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,gd(n)),wu(n,!0,u,null,c,o);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&mu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}wu(n,!0,a,null,c,o);break;case"together":wu(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=N0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),wu(n,!1,u,a,c,o)}return n.child}function D0(t,n,a){var o=n.pendingProps;return Za(n,n.type,o.value),yn(t,n,o.children,a),n.child}function ba(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ss|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Is(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=va(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=va(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function vd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ou(t)))}function ay(t,n,a){switch(n.tag){case 3:Dn(n,n.stateNode.containerInfo),Za(n,gn,t.memoizedState.cache),Os();break;case 27:case 5:Gn(n);break;case 4:Dn(n,n.stateNode.containerInfo);break;case 10:Za(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,kf(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return ts(n),n.flags|=128,null;o=Is(t,n,a,!1);var u=n.child.childLanes;return o||(a&u)!==0?C0(t,n,a):(ts(n),t=ba(t,n,a),t!==null?t.sibling:null)}ts(n);break;case 19:if(n.flags&128)return _d(t,n,a);if(u=(t.flags&128)!==0,o=(a&n.childLanes)!==0,o||(Is(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return _d(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Yo(n,Pn.current),o)break;return null;case 22:return n.lanes=0,y0(t,n,a,n.pendingProps);case 24:Za(n,gn,t.memoizedState.cache)}return ba(t,n,a)}function L0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)vn=!0;else{if(!vd(t,a)&&(n.flags&128)===0)return vn=!1,ay(t,n,a);vn=(t.flags&131072)!==0}else vn=!1,Me&&(n.flags&1048576)!==0&&ug(n,Fo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(t=Hs(n.elementType),n.type=t,typeof t=="function")Tf(t)?(o=Xs(t,o),n.tag=1,n=A0(null,n,t,o,a)):(n.tag=0,n=fd(null,n,t,o,a));else{if(t!=null){var u=t.$$typeof;if(u===Z){n.tag=11,n=S0(null,n,t,o,a);break t}else if(u===at){n.tag=14,n=x0(null,n,t,o,a);break t}else if(u===et){n.tag=10,n.type=t,n=D0(null,n,a);break t}}throw n=Ht(t)||t,Error(r(306,n,""))}}return n;case 0:return fd(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=Xs(o,n.pendingProps),A0(t,n,o,u,a);case 3:t:{if(Dn(n,n.stateNode.containerInfo),t===null)throw Error(r(387));o=n.pendingProps;var c=n.memoizedState;u=c.element,Ff(t,n),qo(n,o,null,a);var g=n.memoizedState;if(o=g.cache,Za(n,gn,o),o!==c.cache&&Lf(n,[gn],a,!0),Wo(),o=g.element,c.isDehydrated)if(c={element:o,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=R0(t,n,o,a);break t}else if(o!==u){u=Ei(Error(r(424)),n),zo(u),n=R0(t,n,o,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Qe=Ci(t.firstChild),An=n,Me=!0,qa=null,Ai=!0,a=yg(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Os(),o===u){n=ba(t,n,a);break t}yn(t,n,o,a)}n=n.child}return n;case 26:return wr(t,n),t===null?(a=iv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Me||(n.stateNode=I_(n.type,n.pendingProps,pn.current,n)):n.memoizedState=iv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Gn(n),t===null&&Me&&(o=n.stateNode=$_(n.type,n.pendingProps,pn.current),An=n,Ai=!0,u=Qe,us(n.type)?(ph=u,Qe=Ci(o.firstChild)):Qe=u),yn(t,n,n.pendingProps.children,a),wr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Me&&((u=o=Qe)&&(o=Jy(o,n.type,n.pendingProps,Ai),o!==null?(n.stateNode=o,An=n,Qe=Ci(o.firstChild),Ai=!1,u=!0):u=!1),u||Ya(n)),Gn(n),u=n.type,c=n.pendingProps,g=t!==null?t.memoizedProps:null,o=c.children,sh(u,c)?o=null:g!==null&&sh(u,g)&&(n.flags|=32),n.memoizedState!==null&&(u=qf(t,n,YM,null,null,a),Yr._currentValue=u),wr(t,n),yn(t,n,o,a),n.child;case 6:return t===null&&Me&&((t=a=Qe)&&(a=$y(a,n.pendingProps,Ai),a!==null?(n.stateNode=a,An=n,Qe=null,t=!0):t=!1),t||Ya(n)),null;case 13:return C0(t,n,a);case 4:return Dn(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=Vs(n,null,o,a):yn(t,n,o,a),n.child;case 11:return S0(t,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,wr(t,n),yn(t,n,o,a),n.child;case 8:return yn(t,n,n.pendingProps.children,a),n.child;case 12:return yn(t,n,n.pendingProps.children,a),n.child;case 10:return D0(t,n,a);case 9:return u=n.type._context,o=n.pendingProps.children,Bs(n),u=Un(u),o=o(u),n.flags|=1,yn(t,n,o,a),n.child;case 14:return x0(t,n,n.type,n.pendingProps,a);case 15:return M0(t,n,n.type,n.pendingProps,a);case 19:return _d(t,n,a);case 31:return ny(t,n,a);case 22:return y0(t,n,a,n.pendingProps);case 24:return Bs(n),o=Un(gn),t===null?(u=Pf(),u===null&&(u=je,c=Uf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:o,cache:u},Bf(n),Za(n,gn,u)):((t.lanes&a)!==0&&(Ff(t,n),qo(n,null,null,a),Wo()),u=t.memoizedState,c=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Za(n,gn,o)):(o=c.cache,Za(n,gn,o),o!==u.cache&&Lf(n,[gn],a,!0))),yn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=t===null?18882560:18874368:Me&&au(n),t!==null&&t.memoizedProps.name!==o.name?n.flags|=4194816:wr(t,n),yn(t,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ta(t){t.flags|=4}function Sd(t,n,a,o,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?ov(n,o):ov(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(h_())t.flags|=8192;else throw Gs=fu,If}else t.flags&=-16777217}function U0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!lv(n))if(h_())t.flags|=8192;else throw Gs=fu,If}function Nu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?or():536870912,t.lanes|=n,Or|=n)}function Jo(t,n){if(!Me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function sy(t,n,a){var o=n.pendingProps;switch(Cf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Ma(gn),q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(yr(n)?Ta(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Nf())),Je(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(Ta(n),c!==null?(Je(n),U0(n,c)):(Je(n),Sd(n,u,null,o,a))):c?c!==t.memoizedState?(Ta(n),Je(n),U0(n,c)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&Ta(n),Je(n),Sd(n,u,t,o,a)),null;case 27:if(Ge(n),a=pn.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Ta(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}t=hn.current,yr(n)?fg(n):(t=$_(u,o,a),n.stateNode=t,Ta(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(Ge(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Ta(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}if(c=hn.current,yr(n))fg(n);else{var g=ul(pn.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof o.is=="string"?g.createElement("select",{is:o.is}):g.createElement("select"),o.multiple?c.multiple=!0:o.size&&(c.size=o.size);break;default:c=typeof o.is=="string"?g.createElement(u,{is:o.is}):g.createElement(u)}}c[Mn]=n,c[Ln]=o;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;t:switch(Bn(c,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Ta(n)}}return Je(n),n.subtreeFlags&=-33554433,Sd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&Ta(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(t=pn.current,yr(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=An,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[Mn]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||L_(t.nodeValue,a)),t||Ya(n,!0)}else t=ul(t).createTextNode(o),t[Mn]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=yr(n),a!==null){if(t===null){if(!o)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Mn]=n}else Os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=Nf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ci(n),n):(ci(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Je(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=yr(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Mn]=n}else Os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),u=!1}else u=Nf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ci(n),n):(ci(n),null)}return ci(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),c=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(c=o.memoizedState.cachePool.pool),c!==u&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Nu(n,n.updateQueue),Je(n),null);case 4:return q(),t===null&&th(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return Ma(n.type),Je(n),null;case 19:if(Xf(n),o=n.memoizedState,o===null)return Je(n),null;if(u=(n.flags&128)!==0,c=o.rendering,c===null)if(u)Jo(o,!1);else{if(dn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=mu(t),c!==null){for(n.flags|=128,Jo(o,!1),t=c.updateQueue,n.updateQueue=t,Nu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)rg(a,t),a=a.sibling;return Yo(n,Pn.current&1|2),Me&&Sa(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&dt()>Vu&&(n.flags|=128,u=!0,Jo(o,!1),n.lanes=4194304)}else{if(!u)if(t=mu(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Nu(n,t),Jo(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!c.alternate&&!Me)return Je(n),null}else 2*dt()-o.renderingStartTime>Vu&&a!==536870912&&(n.flags|=128,u=!0,Jo(o,!1),n.lanes=4194304);o.isBackwards?(c.sibling=n.child,n.child=c):(t=o.last,t!==null?t.sibling=c:n.child=c,o.last=c)}if(o.tail!==null){t=o.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=dt(),t.sibling=null,c=Pn.current,c=u?c&1|2:c&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||Me?Yo(n,c):(a=c,se(On,n),se(Pn,a),Vn===null&&(Vn=n)),Me&&Sa(n,o.treeForkCount),t}return Je(n),null;case 22:case 23:return ci(n),Vf(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Nu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&Oe(zs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ma(gn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(r(156,n.tag))}function ry(t,n){switch(Cf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ma(gn),q(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Ge(n),null;case 31:if(n.memoizedState!==null){if(ci(n),n.alternate===null)throw Error(r(340));Os()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ci(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Os()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Xf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return q(),null;case 10:return Ma(n.type),null;case 22:case 23:return ci(n),Vf(),t!==null&&Oe(zs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ma(gn),null;case 25:return null;default:return null}}function O0(t,n){switch(Cf(n),n.tag){case 3:Ma(gn),q();break;case 26:case 27:case 5:Ge(n);break;case 4:q();break;case 31:n.memoizedState!==null&&ci(n);break;case 13:ci(n);break;case 19:Xf(n);break;case 10:Ma(n.type);break;case 22:case 23:ci(n),Vf(),t!==null&&Oe(zs);break;case 24:Ma(gn)}}function $o(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var c=a.create,g=a.inst;o=c(),g.destroy=o}a=a.next}while(a!==u)}}catch(R){Xe(n,n.return,R)}}function ns(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var c=u.next;o=c;do{if((o.tag&t)===t){var g=o.inst,R=g.destroy;if(R!==void 0){g.destroy=void 0,u=n;var I=a,Q=R;try{Q()}catch(lt){Xe(u,I,lt)}}}o=o.next}while(o!==c)}}catch(lt){Xe(n,n.return,lt)}}function P0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{bg(n,a)}catch(o){Xe(t,t.return,o)}}}function I0(t,n,a){a.props=Xs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Xe(t,n,o)}}function Qi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var u=t.stateNode,c=ga(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=k_(c)),o=u.ref;break;case 7:if(t.stateNode===null){var g=new mi(t);_(t.child,!1,jy,g,void 0,void 0),t.stateNode=g}o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(R){Xe(t,n,R)}}function In(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Xe(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Xe(t,n,u)}else a.current=null}function Du(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)K_(t.stateNode,n[a])}function B0(t){for(var n=t.return;n!==null&&(Md(n)&&K_(t.stateNode,n.stateNode),!xd(n));)n=n.return}function tl(t){for(var n=t.return;n!==null&&(Md(n)&&Qy(t.stateNode,n.stateNode),!xd(n));)n=n.return}function xd(t){return t.tag===5||t.tag===3||t.tag===27}function Md(t){return t&&t.tag===7&&t.stateNode!==null}function yd(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Xe(t,t.return,u)}}function Ed(t,n,a){try{var o=t.stateNode;Ly(o,t.type,a,n),o[Ln]=n}catch(u){Xe(t,t.return,u)}}function F0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&us(t.type)||t.tag===4}function bd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||F0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&us(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Td(t,n,a,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Zi)),Du(t,o),ue=!0;else if(u!==4&&(u===27&&(Du(t,o),o=null,us(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Td(t,n,a,o),t=t.sibling;t!==null;)Td(t,n,a,o),t=t.sibling}function Lu(t,n,a,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Du(t,o),ue=!0;else if(u!==4&&(u===27&&(Du(t,o),o=null,us(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Lu(t,n,a,o),t=t.sibling;t!==null;)Lu(t,n,a,o),t=t.sibling}function z0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Bn(n,o,a),n[Mn]=t,n[Ln]=a}catch(c){Xe(t,t.return,c)}}var Uu=!1,fi=null;function H0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Uu=!0)}var Ji=null;function G0(){var t=Ji;return Ji=null,t}var ei=0;function Nr(t,n,a,o,u){return ei=0,V0(t.child,n,a,o,u)}function V0(t,n,a,o,u){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(o!==null){var R=lh(g);o.push(R),R.view&&(c=!0)}else c||lh(g).view&&(c=!0);Uu=!0,G_(g,ei===0?n:n+"_"+ei,a),ei++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||V0(t.child,n,a,o,u)&&(c=!0));t=t.sibling}return c}function $i(t,n){for(;t!==null;)t.tag===5?V_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||$i(t.child,n)),t=t.sibling}function Ou(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ou(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=_a(n.default,n.share),n!=="none"&&(Nr(t,a,n,null,!1)||$i(t.child,!1))}t=t.sibling}}function Ad(t,n){if(t.tag===30){var a=t.stateNode,o=t.memoizedProps,u=ga(o,a),c=_a(o.default,a.paired?o.share:o.enter);c!=="none"?Nr(t,u,c,null,!1)?(Ou(t),a.paired||n||Fr(t,o.onEnter)):$i(t.child,!1):Ou(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ad(t,n),t=t.sibling;else Ou(t)}function Rd(t){if(fi!==null&&fi.size!==0){var n=fi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var u=n.get(o);if(u!==void 0){var c=_a(a.default,a.share);if(c!=="none"&&(Nr(t,o,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Fr(t,a.onShare)):$i(t.child,!1)),n.delete(o),n.size===0)break}}}Rd(t)}t=t.sibling}}}function Cd(t){if(t.tag===30){var n=t.memoizedProps,a=ga(n,t.stateNode),o=fi!==null?fi.get(a):void 0,u=_a(n.default,o!==void 0?n.share:n.exit);u!=="none"&&(Nr(t,a,u,null,!1)?o!==void 0?(u=t.stateNode,o.paired=u,u.paired=o,fi.delete(a),Fr(t,n.onShare)):Fr(t,n.onExit):$i(t.child,!1)),fi!==null&&Rd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cd(t),t=t.sibling;else fi!==null&&Rd(t)}function k0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ga(n,t.stateNode);n=_a(n.default,n.update),t.flags&=-5,n!=="none"&&Nr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&k0(t);t=t.sibling}}function wd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,$i(t.child,!1))}wd(t)}t=t.sibling}}function Pu(t){if(t.tag===30)t.stateNode.paired=null,$i(t.child,!1),wd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Pu(t),t=t.sibling;else wd(t)}function X0(t){for(t=t.child;t!==null;)t.tag===30?$i(t.child,!1):(t.subtreeFlags&33554432)!==0&&X0(t),t=t.sibling}function Nd(t,n,a,o,u,c,g){for(var R=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&ei<c.length){var Q=c[ei],lt=lh(I);(Q.view||lt.view)&&(R=!0);var vt;if(vt=(t.flags&4)===0)if(lt.clip)vt=!0;else{vt=Q.rect;var K=lt.rect;vt=vt.y!==K.y||vt.x!==K.x||vt.height!==K.height||vt.width!==K.width}vt&&(t.flags|=4),lt.abs?lt=!Q.abs:(Q=Q.rect,lt=lt.rect,lt=Q.height!==lt.height||Q.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&G_(I,ei===0?a:a+"_"+ei,u),R&&(t.flags&4)!==0||(Ji===null&&(Ji=[]),Ji.push(I,ei===0?o:o+"_"+ei,n.memoizedProps)),ei++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:Nd(t,n.child,a,o,u,c,g)&&(R=!0));n=n.sibling}return R}function W0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,o=t.stateNode,u=ga(a,o),c=_a(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,o=t;var R=t.child;ei=0,u=Nd(o,R,u,u,c,g,!1),(t.flags&4)!==0&&u&&Fr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&W0(t);t=t.sibling}}var Rn=!1,He=!1,ta=!1,Dd=!1,q0=typeof WeakSet=="function"?WeakSet:Set,Cn=null,ea=!1,el=!1,Iu=!1,Ld=!1;function oy(t,n,a){if(t=t.containerInfo,ih=Zr,t=jm(t),vf(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else t:{o=(o=t.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var c=u.anchorOffset,g=u.focusNode;u=u.focusOffset;try{o.nodeType,g.nodeType}catch{o=null;break t}var R=0,I=-1,Q=-1,lt=0,vt=0,K=t,rt=null;e:for(;;){for(var Ft;K!==o||c!==0&&K.nodeType!==3||(I=R+c),K!==g||u!==0&&K.nodeType!==3||(Q=R+u),K.nodeType===3&&(R+=K.nodeValue.length),(Ft=K.firstChild)!==null;)rt=K,K=Ft;for(;;){if(K===t)break e;if(rt===o&&++lt===c&&(I=R),rt===g&&++vt===u&&(Q=R),(Ft=K.nextSibling)!==null)break;K=rt,rt=K.parentNode}K=Ft}o=I===-1||Q===-1?null:{start:I,end:Q}}else o=null}o=o||{start:0,end:0}}else o=null;for(ah={focusedElem:t,selectionRange:o},Zr=!1,a=(a&335544064)===a,Cn=n,n=a?9270:1024;Cn!==null;){if(t=Cn,a&&(o=t.deletions,o!==null))for(c=0;c<o.length;c++)a&&Cd(o[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&H0(t),Bu(a);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Cd(o),Bu(a);continue}else if(o!==null&&o.memoizedState!==null){a&&H0(t),Bu(a);continue}}o=t.child,(t.subtreeFlags&n)!==0&&o!==null?(o.return=t,Cn=o):(a&&k0(t),Bu(a))}}fi=null}function Bu(t){for(;Cn!==null;){var n=Cn,a=t,o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){a=void 0,u=o.memoizedProps,o=o.memoizedState;var c=n.stateNode;try{var g=Xs(n.type,u);a=c.getSnapshotBeforeUpdate(g,o),c.__reactInternalSnapshotBeforeUpdate=a}catch(R){Xe(n,n.return,R)}}break;case 3:if((u&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)fh(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":fh(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=ga(o.memoizedProps,o.stateNode),u=n.memoizedProps,u=_a(u.default,u.update),u!=="none"&&Nr(o,a,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(o=n.sibling,o!==null){o.return=n.return,Cn=o;break}Cn=n.return}}function Y0(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:na(t,a),o&4&&$o(5,a);break;case 1:if(na(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Xe(a,a.return,g)}else{var u=Xs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Xe(a,a.return,g)}}o&64&&P0(a),o&512&&Qi(a,a.return);break;case 3:if(na(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{bg(t,n)}catch(g){Xe(a,a.return,g)}}break;case 27:n===null&&o&4&&z0(a);case 26:case 5:na(t,a),n===null&&o&4&&yd(a),o&512&&Qi(a,a.return);break;case 12:na(t,a);break;case 31:na(t,a),o&4&&Q0(t,a);break;case 13:na(t,a),o&4&&J0(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Sy.bind(null,a),tE(t,a))));break;case 22:if(o=a.memoizedState!==null||Rn,!o){var c=n!==null&&n.memoizedState!==null||He;n=Rn,u=He,Rn=o,(He=c)&&!u?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),Bi(t,a,o)):na(t,a),Rn=n,He=u}break;case 30:na(t,a),o&512&&Qi(a,a.return);break;case 7:o&512&&Qi(a,a.return);default:na(t,a)}}function Ud(t,n){for(t=t.child;t!==null;)Z0(t,n),t=t.sibling}function Z0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){Xe(t,t.return,I)}Od(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ue=!0}catch(I){Xe(t,t.return,I)}break;case 18:try{var R=t.stateNode;n?H_(R,!0):H_(t.stateNode,!1)}catch(I){Xe(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Ud(t,n);break;default:Ud(t,n)}}function Od(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,o=n;switch(a.tag){case 4:Z0(a,o);break t;case 22:a.memoizedState===null&&Od(a,o);break t;default:Od(a,o)}}t=t.sibling}}function K0(t){var n=t.alternate;n!==null&&(t.alternate=null,K0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&wt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var nn=null,ni=!1;function Pi(t,n,a){for(a=a.child;a!==null;)j0(t,n,a),a=a.sibling}function j0(t,n,a){if(ee&&typeof ee.onCommitFiberUnmount=="function")try{ee.onCommitFiberUnmount(Qt,a)}catch{}switch(a.tag){case 26:He||In(a,n),Pi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!He&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:He||In(a,n),tl(a);var o=nn,u=ni;us(a.type)&&(nn=a.stateNode,ni=!1),Pi(t,n,a),tv(a.stateNode,a.type,a.memoizedProps),nn=o,ni=u;break;case 5:He||In(a,n),tl(a);case 6:if(a.tag===6&&tl(a),o=nn,u=ni,nn=null,Pi(t,n,a),nn=o,ni=u,nn!==null)if(ni)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),ue=!0}catch(c){Xe(a,n,c)}else try{nn.removeChild(a.stateNode),ue=!0}catch(c){Xe(a,n,c)}break;case 18:nn!==null&&(ni?(t=nn,z_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Kr(t)):z_(nn,a.stateNode));break;case 4:o=nn,u=ni,nn=a.stateNode.containerInfo,ni=!0,Pi(t,n,a),nn=o,ni=u;break;case 0:case 11:case 14:case 15:ns(2,a,n),He||ns(4,a,n),Pi(t,n,a);break;case 1:He||(In(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&I0(a,n,o)),Pi(t,n,a);break;case 21:Pi(t,n,a);break;case 22:He=(o=He)||a.memoizedState!==null,Pi(t,n,a),He=o;break;case 30:In(a,n),Pi(t,n,a);break;case 7:He||In(a,n),Pi(t,n,a);break;default:Pi(t,n,a)}}function Q0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Kr(t)}catch(a){Xe(n,n.return,a)}}}function J0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Kr(t)}catch(a){Xe(n,n.return,a)}}function ly(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new q0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new q0),n;default:throw Error(r(435,t.tag))}}function Fu(t,n){var a=ly(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=xy.bind(null,t,o);o.then(u,u)}})}function Zn(t,n,a){var o=n.deletions;if(o!==null)for(var u=0;u<o.length;u++){var c=o[u],g=t,R=n,I=R;t:for(;I!==null;){switch(I.tag){case 27:if(us(I.type)){nn=I.stateNode,ni=!1;break t}break;case 5:nn=I.stateNode,ni=!1;break t;case 3:case 4:nn=I.stateNode.containerInfo,ni=!0;break t}I=I.return}if(nn===null)throw Error(r(160));j0(g,R,c),nn=null,ni=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)$0(n,t,a),n=n.sibling}var Ii=null;function $0(t,n,a){var o=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var c=0;c<o.length;c++){var g=o[c];g.ref.impl=g.nextImpl}Zn(n,t,a),Kn(t),u&4&&(ns(3,t,t.return),$o(3,t),ns(5,t,t.return));break;case 1:Zn(n,t,a),Kn(t),u&512&&(He||o===null||In(o,o.return)),u&64&&Rn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ii,Zn(n,t,a),Kn(t),u&512&&(He||o===null||In(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,a=t.memoizedState,o===null)if(a===null)if(t.stateNode===null)if(Rn)t.stateNode=I_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":o=u.getElementsByTagName("title")[0],(!o||o[Ct]||o[Mn]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(n),u.head.insertBefore(o,u.querySelector("head > title"))),Bn(o,n,a),o[Mn]=t,Pt(o),n=o;break t;case"link":if(c=rv("link","href",u).get(n+(a.href||""))){for(g=0;g<c.length;g++)if(o=c[g],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(g,1);break e}}o=u.createElement(n),Bn(o,n,a),u.head.appendChild(o);break;case"meta":if(c=rv("meta","content",u).get(n+(a.content||""))){for(g=0;g<c.length;g++)if(o=c[g],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(g,1);break e}}o=u.createElement(n),Bn(o,n,a),u.head.appendChild(o);break;default:throw Error(r(468,n))}o[Mn]=t,Pt(o),n=o}t.stateNode=n}else Rn||vh(c,t.type,t.stateNode);else t.stateNode=sv(c,a,t.memoizedProps);else u!==a?(u===null?(n=o.stateNode,n===null||He||n.parentNode.removeChild(n)):u.count--,a===null?Rn||vh(c,t.type,t.stateNode):sv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Ed(t,t.memoizedProps,o.memoizedProps);break;case 27:Zn(n,t,a),Kn(t),u&512&&(He||o===null||In(o,o.return)),o!==null&&u&4&&Ed(t,t.memoizedProps,o.memoizedProps);break;case 5:if(c=ta,ta=!1,Zn(n,t,a),ta=c,Kn(t),u&512&&(He||o===null||In(o,o.return)),t.flags&32){n=t.stateNode;try{dr(n,""),ue=!0}catch(lt){Xe(t,t.return,lt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Ed(t,n,o!==null?o.memoizedProps:n)),u&1024&&(Dd=!0);break;case 6:if(Zn(n,t,a),Kn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ue=!0}catch(lt){Xe(t,t.return,lt)}}break;case 3:if(ue=!1,$u=null,c=Ii,Ii=cl(n.containerInfo),Zn(n,t,a),Ii=c,Kn(t),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Kr(n.containerInfo)}catch(lt){Xe(t,t.return,lt)}Dd&&(Dd=!1,t_(t)),ue=!1;break;case 4:u=ta,ta=Rn,o=ws(),c=Ii,Ii=cl(t.stateNode.containerInfo),Zn(n,t,a),Kn(t),Ii=c,ue&&el&&(Iu=!0),ue=o,ta=u;break;case 12:Zn(n,t,a),Kn(t);break;case 31:Zn(n,t,a),Kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Fu(t,n)));break;case 13:Zn(n,t,a),Kn(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Gu=dt()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Fu(t,n)));break;case 22:c=t.memoizedState!==null,g=o!==null&&o.memoizedState!==null;var R=Rn,I=He,Q=ta;Rn=R||c,ta=Q||c,He=I||g,Zn(n,t,a),He=I,ta=Q,Rn=R,Kn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||o===null||g||Rn||He||(n=g||He,a=Rn,o=He,Rn=c||Rn,He=n,is(t,2),Rn=a,He=o),!c&&ta||Ud(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Fu(t,a))));break;case 19:Zn(n,t,a),Kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Fu(t,n)));break;case 30:u&512&&(He||o===null||In(o,o.return)),u=ws(),c=el,g=(a&335544064)===a,R=t.memoizedProps,el=g&&_a(R.default,R.update)!=="none",Zn(n,t,a),Kn(t),g&&o!==null&&ue&&(t.flags|=4),el=c,ue=u;break;case 21:break;case 7:u&512&&(He||o===null||In(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:Zn(n,t,a),Kn(t)}}function Kn(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(F0(o)){a=o;break}o=o.return}o=null;for(var u=t.return;u!==null;){if(Md(u)){var c=u.stateNode;o===null?o=[c]:o.push(c)}if(xd(u))break;u=u.return}var g=o;if(a==null)throw Error(r(160));switch(a.tag){case 27:var R=a.stateNode,I=bd(t);Lu(t,I,R,g);break;case 5:var Q=a.stateNode;a.flags&32&&(dr(Q,""),a.flags&=-33);var lt=bd(t);Lu(t,lt,Q,g);break;case 3:case 4:var vt=a.stateNode.containerInfo,K=bd(t);Td(t,K,vt,g);break;default:throw Error(r(161))}}catch(rt){Xe(t,t.return,rt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function t_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;t_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Zr=!0,n.reset(),Zr=!1),t=t.sibling}}function Dr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)e_(n,t),n=n.sibling;else W0(n)}function e_(t,n){var a=t.alternate;if(a===null)Ad(t,!1);else switch(t.tag){case 3:if(Ld=ea=!1,G0(),Dr(n,t),!ea&&!Iu){if(t=Ji,t!==null)for(var o=0;o<t.length;o+=3){a=t[o];var u=t[o+1];V_(a,t[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ld=!0}Ji=null;break;case 5:Dr(n,t);break;case 4:o=ea,ea=!1,Dr(n,t),ea&&(Iu=!0),ea=o;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Ad(t,!1):Dr(n,t));break;case 30:o=ea,u=G0(),ea=!1,Dr(n,t),ea&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;n=ga(c,g),g=ga(a.memoizedProps,g);var R=_a(c.default,c.update);R==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,ei=0,n=Nd(t,a,n,g,R,c,!0),ei!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Fr(t,t.memoizedProps.onUpdate),Ji=u):u!==null&&(u.push.apply(u,Ji),Ji=u),ea=(t.flags&32)!==0?!0:o;break;default:Dr(n,t)}}function na(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Y0(t,n.alternate,n),n=n.sibling}function is(t,n){for(t=t.child;t!==null;){var a=t,o=n;switch(a.tag){case 0:case 11:case 14:case 15:ns(4,a,a.return),is(a,o);break;case 1:In(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&I0(a,a.return,u),is(a,o);break;case 27:(o&2)!==0&&tv(a.stateNode,a.type,a.memoizedProps);case 5:In(a,a.return),a.tag!==5&&a.tag!==27||tl(a),is(a,o);break;case 6:tl(a);break;case 26:In(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||He||u.parentNode.removeChild(u),is(a,o);break;case 22:a.memoizedState===null&&is(a,o);break;case 30:In(a,a.return),is(a,o);break;case 7:In(a,a.return);default:is(a,o)}t=t.sibling}}function Bi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,u=t,c=n,g=c.flags,R=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Bi(u,c,a),$o(4,c);break;case 1:if(Bi(u,c,a),o=c,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){Xe(o,o.return,lt)}if(o=c,u=o.updateQueue,u!==null){var I=o.stateNode;try{var Q=u.shared.hiddenCallbacks;if(Q!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Q.length;u++)Eg(Q[u],I)}catch(lt){Xe(o,o.return,lt)}}R&&g&64&&P0(c),Qi(c,c.return);break;case 27:(a&2)!==0&&z0(c);case 5:c.tag!==5&&c.tag!==27||B0(c),Bi(u,c,a),R&&o===null&&g&4&&yd(c),Qi(c,c.return);break;case 6:B0(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||Rn||vh(cl(I.ownerDocument),c.type,I),Bi(u,c,a),R&&o===null&&g&4&&yd(c),Qi(c,c.return);break;case 12:Bi(u,c,a);break;case 31:Bi(u,c,a),R&&g&4&&Q0(u,c);break;case 13:Bi(u,c,a),R&&g&4&&J0(u,c);break;case 22:c.memoizedState===null&&Bi(u,c,a),Qi(c,c.return);break;case 30:Bi(u,c,a),Qi(c,c.return);break;case 7:Qi(c,c.return);default:Bi(u,c,a)}n=n.sibling}}function Pd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ho(a))}function Id(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ho(t))}function Ri(t,n,a,o){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)n_(t,n,a,o),n=n.sibling;else u&&X0(n)}function n_(t,n,a,o){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Pu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ri(t,n,a,o),c&2048&&$o(9,n);break;case 1:Ri(t,n,a,o);break;case 3:Ri(t,n,a,o),u&&Ld&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Ho(c)));break;case 12:if(c&2048){Ri(t,n,a,o),c=n.stateNode;try{var g=n.memoizedProps,R=g.id,I=g.onPostCommit;typeof I=="function"&&I(R,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Q){Xe(n,n.return,Q)}}else Ri(t,n,a,o);break;case 31:Ri(t,n,a,o);break;case 13:Ri(t,n,a,o);break;case 23:break;case 22:g=n.stateNode,R=n.alternate,n.memoizedState!==null?(u&&R!==null&&R.memoizedState===null&&Pu(R),g._visibility&2?Ri(t,n,a,o):nl(t,n)):(u&&R!==null&&R.memoizedState!==null&&Pu(n),g._visibility&2?Ri(t,n,a,o):(g._visibility|=2,Lr(t,n,a,o,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Pd(R,n);break;case 24:Ri(t,n,a,o),c&2048&&Id(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&($i(c.child,!0),$i(n.child,!0))),Ri(t,n,a,o);break;default:Ri(t,n,a,o)}}function Lr(t,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,g=n,R=a,I=o,Q=g.flags;switch(g.tag){case 0:case 11:case 15:Lr(c,g,R,I,u),$o(8,g);break;case 23:break;case 22:var lt=g.stateNode;g.memoizedState!==null?lt._visibility&2?Lr(c,g,R,I,u):nl(c,g):(lt._visibility|=2,Lr(c,g,R,I,u)),u&&Q&2048&&Pd(g.alternate,g);break;case 24:Lr(c,g,R,I,u),u&&Q&2048&&Id(g.alternate,g);break;default:Lr(c,g,R,I,u)}n=n.sibling}}function nl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:nl(a,o),u&2048&&Pd(o.alternate,o);break;case 24:nl(a,o),u&2048&&Id(o.alternate,o);break;default:nl(a,o)}n=n.sibling}}var Ws=8192;function qs(t,n,a){if(t.subtreeFlags&Ws)for(t=t.child;t!==null;)i_(t,n,a),t=t.sibling}function i_(t,n,a){switch(t.tag){case 26:qs(t,n,a),t.flags&Ws&&(t.memoizedState!==null?pE(a,Ii,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&cv(a,t)));break;case 5:qs(t,n,a),t.flags&Ws&&(t=t.stateNode,(n&335544128)===n&&cv(a,t));break;case 3:case 4:var o=Ii;Ii=cl(t.stateNode.containerInfo),qs(t,n,a),Ii=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=Ws,Ws=16777216,qs(t,n,a),Ws=o):qs(t,n,a));break;case 30:if((t.flags&Ws)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var u=t.stateNode;u.paired=null,fi===null&&(fi=new Map),fi.set(o,u)}qs(t,n,a);break;default:qs(t,n,a)}}function a_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function il(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Cn=o,r_(o,t)}a_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)s_(t),t=t.sibling}function s_(t){switch(t.tag){case 0:case 11:case 15:il(t),t.flags&2048&&ns(9,t,t.return);break;case 3:il(t);break;case 12:il(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,zu(t)):il(t);break;default:il(t)}}function zu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Cn=o,r_(o,t)}a_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ns(8,n,n.return),zu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,zu(n));break;default:zu(n)}t=t.sibling}}function r_(t,n){for(;Cn!==null;){var a=Cn;switch(a.tag){case 0:case 11:case 15:ns(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Ho(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Cn=o;else t:for(a=t;Cn!==null;){o=Cn;var u=o.sibling,c=o.return;if(K0(o),o===a){Cn=null;break t}if(u!==null){u.return=c,Cn=u;break t}Cn=c}}}var uy={getCacheForType:function(t){var n=Un(gn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Un(gn).controller.signal}},cy=typeof WeakMap=="function"?WeakMap:Map,Be=0,je=null,Ee=null,Te=0,ke=0,di=null,as=!1,Ur=!1,Bd=!1,Aa=0,dn=0,ss=0,Ys=0,Hu=0,hi=0,Or=0,al=null,ii=null,Fd=!1,Gu=0,o_=0,Vu=1/0,ku=null,rs=null,on=0,Fi=null,Zs=null,ia=0,zd=0,Hd=null,l_=null,Pr=null,Ir=null,Br=null,sl=0,Xu=null;function pi(){return(Be&2)!==0&&Te!==0?Te&-Te:yt.T!==null?jd():Co()}function u_(){if(hi===0)if((Te&536870912)===0||Me){var t=oi;oi<<=1,(oi&3932160)===0&&(oi=262144),hi=t}else hi=536870912;return t=On.current,t!==null&&(t.flags|=32),hi}function Fr(t,n){if(n!=null){var a=t.stateNode,o=a.ref;o===null&&(o=a.ref=k_(ga(t.memoizedProps,a))),Ir===null&&(Ir=[]),Ir.push(n.bind(null,o))}}function ai(t,n,a){(t===je&&(ke===2||ke===9)||t.cancelPendingCommit!==null)&&(zr(t,0),os(t,Te,hi,!1)),Ga(t,a),((Be&2)===0||t!==je)&&(t===je&&((Be&2)===0&&(Ys|=a),dn===4&&os(t,Te,hi,!1)),aa(t))}function c_(t,n,a){if((Be&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ha(t,n),u=o?hy(t,n):Vd(t,n,!0),c=o;do{if(u===0){Ur&&!o&&os(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!fy(a)){u=Vd(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var R=t;u=al;var I=R.current.memoizedState.isDehydrated;if(I&&(zr(R,g).flags|=256),g=Vd(R,g,!1),g!==2&&g!==6){if(Bd&&!I){R.errorRecoveryDisabledLanes|=c,Ys|=c,u=4;break t}c=ii,ii=u,c!==null&&(ii===null?ii=c:ii.push.apply(ii,c))}u=g}if(c=!1,u!==2)continue}}if(u===1){zr(t,0),os(t,n,0,!0);break}t:{switch(o=t,c=u,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:os(o,n,hi,!as);break t;case 2:ii=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Gu+300-dt(),10<u)){if(os(o,n,hi,!as),rr(o,0,!0)!==0)break t;ia=n,o.timeoutHandle=oh(f_.bind(null,o,a,ii,ku,Fd,n,hi,Ys,Or,as,c,"Throttled",-0,0),u);break t}f_(o,a,ii,ku,Fd,n,hi,Ys,Or,as,c,null,-0,0)}}break}while(!0);aa(t)}function f_(t,n,a,o,u,c,g,R,I,Q,lt,vt,K,rt){t.timeoutHandle=-1;var Ft=n.subtreeFlags,jt=(c&335544064)===c;if(vt=null,(jt||Ft&8192||(Ft&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},fi=null,i_(n,c,vt),jt&&(Ft=vt,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Ft.count++,Ft.waitingForViewTransition=!0,Ft=hl.bind(Ft),jt.finished.then(Ft,Ft))),Ft=(c&62914560)===c?Gu-dt():(c&4194048)===c?o_-dt():0,Ft=mE(vt,Ft),Ft!==null)){ia=c,t.cancelPendingCommit=Ft(S_.bind(null,t,n,c,a,o,u,g,R,I,Q,lt,vt,null,K,rt)),os(t,c,g,!Q);return}S_(t,n,c,a,o,u,g,R,I,Q,lt,vt)}function fy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],c=u.getSnapshot;u=u.value;try{if(!ui(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function os(t,n,a,o){n=bo(t,n),n&=~Hu,n&=~Ys,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var c=31-qt(u),g=1<<c;o[c]=-1,u&=~g}a!==0&&To(t,a,n)}function Wu(){return(Be&6)===0?(rl(0),!1):!0}function Gd(){if(Ee!==null){if(ke===0)var t=Ee.return;else t=Ee,xa=Ps=null,Kf(t),Tr=null,ko=0,t=Ee;for(;t!==null;)O0(t.alternate,t),t=t.return;Ee=null}}function zr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,Py(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ia=0,Gd(),je=t,Ee=a=va(t.current,null),Te=n,ke=0,di=null,as=!1,Ur=Ha(t,n),Bd=!1,Or=hi=Hu=Ys=ss=dn=0,ii=al=null,Fd=!1,Aa=bo(t,n),$l(),a}function d_(t,n){ge=null,yt.H=bu,n===br||n===cu?(n=Sg(),ke=3):n===If?(n=Sg(),ke=4):ke=n===cd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,di=n,Ee===null&&(dn=1,Tu(t,Ei(n,t.current)))}function h_(){var t=On.current;return t===null?!0:(Te&4194048)===Te?Vn===null:(Te&62914560)===Te||(Te&536870912)!==0?t===Vn:!1}function p_(){var t=yt.H;return yt.H=bu,t===null?bu:t}function m_(){var t=yt.A;return yt.A=uy,t}function qu(){dn=4,as||(Te&4194048)!==Te&&On.current!==null||(Ur=!0),(ss&134217727)===0&&(Ys&134217727)===0||je===null||os(je,Te,hi,!1)}function Vd(t,n,a){var o=Be;Be|=2;var u=p_(),c=m_();(je!==t||Te!==n)&&(ku=null,zr(t,n)),n=!1;var g=dn;t:do try{if(ke!==0&&Ee!==null){var R=Ee,I=di;switch(ke){case 8:Gd(),g=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(n=!0);var Q=ke;if(ke=0,di=null,Hr(t,R,I,Q),a&&Ur){g=0;break t}break;default:Q=ke,ke=0,di=null,Hr(t,R,I,Q)}}dy(),g=dn;break}catch(lt){d_(t,lt)}while(!0);return n&&t.shellSuspendCounter++,xa=Ps=null,Be=o,yt.H=u,yt.A=c,Ee===null&&(je=null,Te=0,$l()),g}function dy(){for(;Ee!==null;)g_(Ee)}function hy(t,n){var a=Be;Be|=2;var o=p_(),u=m_();je!==t||Te!==n?(ku=null,Vu=dt()+500,zr(t,n)):Ur=Ha(t,n);t:do try{if(ke!==0&&Ee!==null){n=Ee;var c=di;e:switch(ke){case 1:ke=0,di=null,Hr(t,n,c,1);break;case 2:case 9:if(_g(c)){ke=0,di=null,__(n);break}n=function(){ke!==2&&ke!==9||je!==t||(ke=7),aa(t)},c.then(n,n);break t;case 3:ke=7;break t;case 4:ke=5;break t;case 7:_g(c)?(ke=0,di=null,__(n)):(ke=0,di=null,Hr(t,n,c,7));break;case 5:var g=null;switch(Ee.tag){case 26:g=Ee.memoizedState;case 5:case 27:var R=Ee;if(g?lv(g):R.stateNode.complete){ke=0,di=null;var I=R.sibling;if(I!==null)Ee=I;else{var Q=R.return;Q!==null?(Ee=Q,Yu(Q)):Ee=null}break e}}ke=0,di=null,Hr(t,n,c,5);break;case 6:ke=0,di=null,Hr(t,n,c,6);break;case 8:Gd(),dn=6;break t;default:throw Error(r(462))}}py();break}catch(lt){d_(t,lt)}while(!0);return xa=Ps=null,yt.H=o,yt.A=u,Be=a,Ee!==null?0:(je=null,Te=0,$l(),dn)}function py(){for(;Ee!==null&&!Nt();)g_(Ee)}function g_(t){var n=L0(t.alternate,t,Aa);t.memoizedProps=t.pendingProps,n===null?Yu(t):Ee=n}function __(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=T0(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=T0(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:Kf(n);var o=n;o===An&&(Me?(su(o),o.tag===5&&o.stateNode!=null&&(Qe=o.stateNode)):(su(o),Me=!0));default:O0(a,n),n=Ee=rg(n,Aa),n=L0(a,n,Aa)}t.memoizedProps=t.pendingProps,n===null?Yu(t):Ee=n}function Hr(t,n,a,o){xa=Ps=null,Kf(n),Tr=null,ko=0;var u=n.return;try{if(ey(t,u,n,a,Te)){dn=1,Tu(t,Ei(a,t.current)),Ee=null;return}}catch(c){if(u!==null)throw Ee=u,c;dn=1,Tu(t,Ei(a,t.current)),Ee=null;return}n.flags&32768?(Me||o===1?t=!0:Ur||(Te&536870912)!==0?t=!1:(as=t=!0,(o===2||o===9||o===3||o===6)&&(o=On.current,o!==null&&o.tag===13&&(o.flags|=16384))),v_(n,t)):Yu(n)}function Yu(t){var n=t;do{if((n.flags&32768)!==0){v_(n,as);return}t=n.return;var a=sy(n.alternate,n,Aa);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);dn===0&&(dn=5)}function v_(t,n){do{var a=ry(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);dn=6,Ee=null}function S_(t,n,a,o,u,c,g,R,I,Q,lt,vt){t.cancelPendingCommit=null;do Zu();while(on!==0);if((Be&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===je&&(Ee=je=null,Te=0),Zs=n,Fi=t,ia=a,Hd=u,l_=o,my(t,n,a,g,R,I,vt)}}function my(t,n,a,o,u,c,g){var R=n.lanes|n.childLanes;if(zd=R,R|=Ef,ur(t,a,R,o,u,c),Ir=null,(a&335544064)===a?(Br=kM(t),o=10262):(Br=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,My(mt,function(){return qd(),null})):(t.callbackNode=null,t.callbackPriority=0),Uu=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=yt.T,yt.T=null,u=Gt.p,Gt.p=2,c=Be,Be|=4;try{oy(t,n,a)}finally{Be=c,Gt.p=u,yt.T=o}}on=1,Uu?Pr=Gy(g,t.containerInfo,Br,kd,Xd,_y,Wd,qd,gy):(kd(),Xd(),Wd())}function gy(t){if(on!==0){var n=Fi.onRecoverableError;n(t,{componentStack:null})}}function _y(){on===3&&(on=0,e_(Zs,Fi),on=4)}function kd(){if(on===1){on=0;var t=Fi,n=Zs,a=ia,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=yt.T,yt.T=null;var u=Gt.p;Gt.p=2;var c=Be;Be|=4;try{el=Iu=!1,$0(n,t,a),a=ah;var g=jm(t.containerInfo),R=a.focusedElem,I=a.selectionRange;if(g!==R&&R&&R.ownerDocument&&Km(R.ownerDocument.documentElement,R)){if(I!==null&&vf(R)){var Q=I.start,lt=I.end;if(lt===void 0&&(lt=Q),"selectionStart"in R)R.selectionStart=Q,R.selectionEnd=Math.min(lt,R.value.length);else{var vt=R.ownerDocument||document,K=vt&&vt.defaultView||window;if(K.getSelection){var rt=K.getSelection(),Ft=R.textContent.length,jt=Math.min(I.start,Ft),_e=I.end===void 0?jt:Math.min(I.end,Ft);!rt.extend&&jt>_e&&(g=_e,_e=jt,jt=g);var j=Zm(R,jt),G=Zm(R,_e);if(j&&G&&(rt.rangeCount!==1||rt.anchorNode!==j.node||rt.anchorOffset!==j.offset||rt.focusNode!==G.node||rt.focusOffset!==G.offset)){var tt=vt.createRange();tt.setStart(j.node,j.offset),rt.removeAllRanges(),jt>_e?(rt.addRange(tt),rt.extend(G.node,G.offset)):(tt.setEnd(G.node,G.offset),rt.addRange(tt))}}}}for(vt=[],rt=R;rt=rt.parentNode;)rt.nodeType===1&&vt.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<vt.length;R++){var _t=vt[R];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}Zr=!!ih,ah=ih=null}finally{Be=c,Gt.p=u,yt.T=o}}t.current=n,on=2}}function Xd(){if(on===2){on=0;var t=Fi,n=Zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=yt.T,yt.T=null;var o=Gt.p;Gt.p=2;var u=Be;Be|=4;try{Y0(t,n.alternate,n)}finally{Be=u,Gt.p=o,yt.T=a}}on=3}}function Wd(){if(on===4||on===3){on=0;var t=Pr;Pr=null,Ot();var n=Fi,a=Zs,o=ia,u=l_,c=(o&335544064)===o?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?on=5:(on=0,Zs=Fi=null,x_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(rs=null),cr(o),a=a.stateNode,ee&&typeof ee.onCommitFiberRoot=="function")try{ee.onCommitFiberRoot(Qt,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=yt.T,c=Gt.p,Gt.p=2,yt.T=null;try{for(var g=n.onRecoverableError,R=0;R<u.length;R++){var I=u[R];g(I.value,{componentStack:I.stack})}}finally{yt.T=a,Gt.p=c}}if(u=Ir,g=Br,Br=null,u!==null&&(Ir=null,g===null&&(g=[]),t!==null))for(I=0;I<u.length;I++)a=(0,u[I])(g),a!==void 0&&t.finished.finally(a);(ia&3)!==0&&Zu(),aa(n),c=n.pendingLanes,(o&261930)!==0&&(c&42)!==0?n===Xu?sl++:(sl=0,Xu=n):(sl=0,Xu=null),rl(0)}}function x_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ho(n)))}function Zu(){return Pr!==null&&(Pr.skipTransition(),Pr=null),kd(),Xd(),Wd(),qd()}function qd(){if(on!==5)return!1;var t=Fi,n=zd;zd=0;var a=cr(ia),o=yt.T,u=Gt.p;try{Gt.p=32>a?32:a,yt.T=null,a=Hd,Hd=null;var c=Fi,g=ia;if(on=0,Zs=Fi=null,ia=0,(Be&6)!==0)throw Error(r(331));var R=Be;if(Be|=4,s_(c.current),n_(c,c.current,g,a),Be=R,rl(0,!1),ee&&typeof ee.onPostCommitFiberRoot=="function")try{ee.onPostCommitFiberRoot(Qt,c)}catch{}return!0}finally{Gt.p=u,yt.T=o,x_(t,n)}}function M_(t,n,a){n=Ei(a,n),n=ud(t.stateNode,n,2),t=Ja(t,n,2),t!==null&&(Ga(t,2),aa(t))}function Xe(t,n,a){if(t.tag===3)M_(t,t,a);else for(;n!==null;){if(n.tag===3){M_(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(rs===null||!rs.has(o))){t=Ei(a,t),a=_0(2),o=Ja(n,a,2),o!==null&&(v0(a,o,n,t),Ga(o,2),aa(o));break}}n=n.return}}function Yd(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new cy;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Bd=!0,u.add(a),t=vy.bind(null,t,n,a),n.then(t,t))}function vy(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,je===t&&(Te&a)===a&&((dn===4||dn===3&&(Te&62914560)===Te&&300>dt()-Gu)&&(Be&2)===0?zr(t,0):Hu|=a,Or===Te&&(Or=0)),aa(t)}function y_(t,n){n===0&&(n=or()),t=Ls(t,n),t!==null&&(Ga(t,n),aa(t))}function Sy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),y_(t,a)}function xy(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),y_(t,a)}function My(t,n){return At(t,n)}var Gr=null,Vr=null,Zd=!1,Ku=!1,Kd=!1,ls=0;function aa(t){t!==Vr&&t.next===null&&(Vr===null?Gr=Vr=t:Vr=Vr.next=t),Ku=!0,Zd||(Zd=!0,Ey())}function rl(t,n){if(!Kd&&Ku){Kd=!0;do for(var a=!1,o=Gr;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var c=0;else{var g=o.suspendedLanes,R=o.pingedLanes;c=(1<<31-qt(42|t)+1)-1,c&=u&~(g&~R),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,A_(o,c))}else c=Te,c=rr(o,o===je?c:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(c&3)===0||Ha(o,c)||(a=!0,A_(o,c));o=o.next}while(a);Kd=!1}}function yy(){E_()}function E_(){Ku=Zd=!1;var t=0;ls!==0&&Oy()&&(t=ls);for(var n=dt(),a=null,o=Gr;o!==null;){var u=o.next,c=b_(o,n);c===0?(o.next=null,a===null?Gr=u:a.next=u,u===null&&(Vr=a)):(a=o,(t!==0||(c&3)!==0)&&(Ku=!0)),o=u}on!==0&&on!==5||rl(t),ls!==0&&(ls=0)}function b_(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-qt(c),R=1<<g,I=u[g];I===-1?((R&a)===0||(R&o)!==0)&&(u[g]=ha(R,n)):I<=n&&(t.expiredLanes|=R),c&=~R}if(n=je,a=Te,a=rr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(ke===2||ke===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&St(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ha(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&St(o),cr(a)){case 2:case 8:a=F;break;case 32:a=mt;break;case 268435456:a=Lt;break;default:a=mt}return o=T_.bind(null,t),a=At(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&St(o),t.callbackPriority=2,t.callbackNode=null,2}function T_(t,n){if(on!==0&&on!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Zu()&&t.callbackNode!==a)return null;var o=Te;return o=rr(t,t===je?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(c_(t,o,n),b_(t,dt()),t.callbackNode!=null&&t.callbackNode===a?T_.bind(null,t):null)}function A_(t,n){if(Zu())return null;c_(t,n,!0)}function Ey(){Iy(function(){(Be&6)!==0?At(Dt,yy):E_()})}function jd(){if(ls===0){var t=Fs;t===0&&(t=an,an<<=1,(an&261888)===0&&(an=256)),ls=t}return ls}function R_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Wl(t)}function by(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var c=R_((u[Ln]||null).action),g=o.submitter;g&&(n=(n=g[Ln]||null)?R_(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var R=new Kl("action","action",null,o,u);t.push({event:R,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(ls!==0){var I=new FormData(u,g);ad(a,{pending:!0,data:I,method:u.method,action:c},null,I)}}else typeof c=="function"&&(R.preventDefault(),I=new FormData(u,g),ad(a,{pending:!0,data:I,method:u.method,action:c},c,I))},currentTarget:u}]})}}for(var Qd=0;Qd<yf.length;Qd++){var Jd=yf[Qd],Ty=Jd.toLowerCase(),Ay=Jd[0].toUpperCase()+Jd.slice(1);Oi(Ty,"on"+Ay)}Oi($m,"onAnimationEnd"),Oi(tg,"onAnimationIteration"),Oi(eg,"onAnimationStart"),Oi("dblclick","onDoubleClick"),Oi("focusin","onFocus"),Oi("focusout","onBlur"),Oi(PM,"onTransitionRun"),Oi(IM,"onTransitionStart"),Oi(BM,"onTransitionCancel"),Oi(ng,"onTransitionEnd"),rn("onMouseEnter",["mouseout","mouseover"]),rn("onMouseLeave",["mouseout","mouseover"]),rn("onPointerEnter",["pointerout","pointerover"]),rn("onPointerLeave",["pointerout","pointerover"]),Re("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Re("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Re("onBeforeInput",["compositionend","keypress","textInput","paste"]),Re("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ol="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ry=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ol));function C_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;t:{var c=void 0;if(n)for(var g=o.length-1;0<=g;g--){var R=o[g],I=R.instance,Q=R.currentTarget;if(R=R.listener,I!==c&&u.isPropagationStopped())break t;c=R,u.currentTarget=Q;try{c(u)}catch(lt){Jl(lt)}u.currentTarget=null,c=I}else for(g=0;g<o.length;g++){if(R=o[g],I=R.instance,Q=R.currentTarget,R=R.listener,I!==c&&u.isPropagationStopped())break t;c=R,u.currentTarget=Q;try{c(u)}catch(lt){Jl(lt)}u.currentTarget=null,c=I}}}}function be(t,n){var a=n[H];a===void 0&&(a=n[H]=new Set);var o=t+"__bubble";a.has(o)||(w_(n,t,2,!1),a.add(o))}function $d(t,n,a){var o=0;n&&(o|=4),w_(a,t,o,n)}var ju="_reactListening"+Math.random().toString(36).slice(2);function th(t){if(!t[ju]){t[ju]=!0,sn.forEach(function(a){a!=="selectionchange"&&(Ry.has(a)||$d(a,!1,t),$d(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ju]||(n[ju]=!0,$d("selectionchange",!1,n))}}function w_(t,n,a,o){switch(vv(n)){case 2:var u=SE;break;case 8:u=xE;break;default:u=xh}a=u.bind(null,n,a,t),u=void 0,!lf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function eh(t,n,a,o,u){var c=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var g=o.tag;if(g===3||g===4){var R=o.stateNode.containerInfo;if(R===u)break;if(g===4)for(g=o.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===u)return;g=g.return}for(;R!==null;){if(g=Bt(R),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){o=c=g;continue t}R=R.parentNode}}o=o.return}wm(function(){var Q=c,lt=rf(a),vt=[];t:{var K=ig.get(t);if(K!==void 0){var rt=Kl,Ft=t;switch(t){case"keypress":if(Yl(a)===0)break t;case"keydown":case"keyup":rt=fM;break;case"focusin":Ft="focus",rt=df;break;case"focusout":Ft="blur",rt=df;break;case"beforeblur":case"afterblur":rt=df;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=Lm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=$x;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=gM;break;case $m:case tg:case eg:rt=nM;break;case ng:rt=vM;break;case"scroll":case"scrollend":rt=Qx;break;case"wheel":rt=xM;break;case"copy":case"cut":case"paste":rt=aM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=Om;break;case"submit":rt=pM;break;case"toggle":case"beforetoggle":rt=yM}var jt=(n&4)!==0,_e=!jt&&(t==="scroll"||t==="scrollend"),j=jt?K!==null?K+"Capture":null:K;jt=[];for(var G=Q,tt;G!==null;){var _t=G;if(tt=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||tt===null||j===null||(_t=wo(G,j),_t!=null&&jt.push(ll(G,_t,tt))),_e)break;G=G.return}0<jt.length&&(K=new rt(K,Ft,null,a,lt),vt.push({event:K,listeners:jt}))}}if((n&7)===0){t:{if(rt=t==="mouseover"||t==="pointerover",K=t==="mouseout"||t==="pointerout",rt&&a!==sf&&(Ft=a.relatedTarget||a.fromElement)&&(Bt(Ft)||Ft[C]))break t;(K||rt)&&(Ft=lt.window===lt?lt:(rt=lt.ownerDocument)?rt.defaultView||rt.parentWindow:window,K?(rt=a.relatedTarget||a.toElement,K=Q,rt=rt?Bt(rt):null,rt!==null&&(_e=f(rt),jt=rt.tag,rt!==_e||jt!==5&&jt!==27&&jt!==6)&&(rt=null)):(K=null,rt=Q),K!==rt&&(jt=Lm,_t="onMouseLeave",j="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(jt=Om,_t="onPointerLeave",j="onPointerEnter",G="pointer"),_e=K==null?Ft:re(K),tt=rt==null?Ft:re(rt),Ft=new jt(_t,G+"leave",K,a,lt),Ft.target=_e,Ft.relatedTarget=tt,_t=null,Bt(lt)===Q&&(jt=new jt(j,G+"enter",rt,a,lt),jt.target=tt,jt.relatedTarget=_e,_t=jt),_e=_t,jt=K&&rt?P(K,rt,Cy):null,K!==null&&N_(vt,Ft,K,jt,!1),rt!==null&&_e!==null&&N_(vt,_e,rt,jt,!0)))}t:{if(K=Q?re(Q):window,rt=K.nodeName&&K.nodeName.toLowerCase(),rt==="select"||rt==="input"&&K.type==="file")var Yt=Vm;else if(Hm(K))if(km)Yt=LM;else{Yt=NM;var Ae=wM}else rt=K.nodeName,!rt||rt.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?Q&&af(Q.elementType)&&(Yt=Vm):Yt=DM;if(Yt&&(Yt=Yt(t,Q))){Gm(vt,Yt,a,lt);break t}Ae&&Ae(t,K,Q)}switch(Ae=Q?re(Q):window,t){case"focusin":(Hm(Ae)||Ae.contentEditable==="true")&&(gr=Ae,Sf=Q,Bo=null);break;case"focusout":Bo=Sf=gr=null;break;case"mousedown":xf=!0;break;case"contextmenu":case"mouseup":case"dragend":xf=!1,Qm(vt,a,lt);break;case"selectionchange":if(OM)break;case"keydown":case"keyup":Qm(vt,a,lt)}var $t;if(pf)t:{switch(t){case"compositionstart":var oe="onCompositionStart";break t;case"compositionend":oe="onCompositionEnd";break t;case"compositionupdate":oe="onCompositionUpdate";break t}oe=void 0}else mr?Fm(t,a)&&(oe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&(Pm&&a.locale!=="ko"&&(mr||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&mr&&($t=Nm()):(ka=lt,uf="value"in ka?ka.value:ka.textContent,mr=!0)),Ae=Qu(Q,oe),0<Ae.length&&(oe=new Um(oe,t,null,a,lt),vt.push({event:oe,listeners:Ae}),$t?oe.data=$t:($t=zm(a),$t!==null&&(oe.data=$t)))),($t=bM?TM(t,a):AM(t,a))&&(oe=Qu(Q,"onBeforeInput"),0<oe.length&&(Ae=new Um("onBeforeInput","beforeinput",null,a,lt),vt.push({event:Ae,listeners:oe}),Ae.data=$t)),by(vt,t,Q,a,lt)}C_(vt,n)})}function ll(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Qu(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=wo(t,a),u!=null&&o.unshift(ll(t,u,c)),u=wo(t,n),u!=null&&o.push(ll(t,u,c))),t.tag===3)return o;t=t.return}return[]}function Cy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function N_(t,n,a,o,u){for(var c=n._reactName,g=[];a!==null&&a!==o;){var R=a,I=R.alternate,Q=R.stateNode;if(R=R.tag,I!==null&&I===o)break;R!==5&&R!==26&&R!==27||Q===null||(I=Q,u?(Q=wo(a,c),Q!=null&&g.unshift(ll(a,Q,I))):u||(Q=wo(a,c),Q!=null&&g.push(ll(a,Q,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var wy=/\r\n?/g,Ny=/\u0000|\uFFFD/g;function D_(t){return(typeof t=="string"?t:""+t).replace(wy,`
`).replace(Ny,"")}function L_(t,n){return n=D_(n),D_(t)===n}function We(t,n,a,o,u,c){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||dr(t,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&dr(t,""+o);else return;break;case"className":Si(t,"class",o);break;case"tabIndex":Si(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Si(t,a,o);break;case"style":Rm(t,o,c);return;case"data":if(n!=="object"){Si(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Wl(o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&We(t,n,"name",u.name,u,null),We(t,n,"formEncType",u.formEncType,u,null),We(t,n,"formMethod",u.formMethod,u,null),We(t,n,"formTarget",u.formTarget,u,null)):(We(t,n,"encType",u.encType,u,null),We(t,n,"method",u.method,u,null),We(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Wl(o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=Zi);return;case"onScroll":o!=null&&be("scroll",t);return;case"onScrollEnd":o!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=Wl(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":be("beforetoggle",t),be("toggle",t),li(t,"popover",o);break;case"xlinkActuate":me(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":me(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":me(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":me(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":me(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":me(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":me(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":me(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":me(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":li(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Kx.get(a)||a,li(t,a,o);else return}ue=!0}function nh(t,n,a,o,u,c){switch(a){case"style":Rm(t,o,c);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof o=="string")dr(t,o);else if(typeof o=="number"||typeof o=="bigint")dr(t,""+o);else return;break;case"onScroll":o!=null&&be("scroll",t);return;case"onScrollEnd":o!=null&&be("scrollend",t);return;case"onClick":o!=null&&(t.onclick=Zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ve.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Ln]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof o=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,o,u);break t}ue=!0,a in t?t[a]=o:o===!0?t.setAttribute(a,""):li(t,a,o)}return}ue=!0}function Bn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var o=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var g=a[c];if(g!=null)switch(c){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:We(t,n,c,g,a,null)}}u&&We(t,n,"srcSet",a.srcSet,a,null),o&&We(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var R=c=g=u=null,I=null,Q=null;for(o in a)if(a.hasOwnProperty(o)){var lt=a[o];if(lt!=null)switch(o){case"name":u=lt;break;case"type":g=lt;break;case"checked":I=lt;break;case"defaultChecked":Q=lt;break;case"value":c=lt;break;case"defaultValue":R=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(r(137,n));break;default:We(t,n,o,lt,a,null)}}Em(t,c,R,I,Q,g,u,!1);return;case"select":be("invalid",t),o=g=c=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":c=R;break;case"defaultValue":g=R;break;case"multiple":o=R;default:We(t,n,u,R,a,null)}n=c,a=g,t.multiple=!!o,n!=null?fr(t,!!o,n,!1):a!=null&&fr(t,!!o,a,!0);return;case"textarea":be("invalid",t),c=u=o=null;for(g in a)if(a.hasOwnProperty(g)&&(R=a[g],R!=null))switch(g){case"value":o=R;break;case"defaultValue":u=R;break;case"children":c=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(r(91));break;default:We(t,n,g,R,a,null)}Tm(t,o,u,c);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(o=a[I],o!=null))switch(I){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:We(t,n,I,o,a,null)}return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(o=0;o<ol.length;o++)be(ol[o],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(o=a[Q],o!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:We(t,n,Q,o,a,null)}return;default:if(af(n)){for(lt in a)a.hasOwnProperty(lt)&&(o=a[lt],o!==void 0&&nh(t,n,lt,o,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(o=a[R],o!=null&&We(t,n,R,o,a,null))}var Dy={};function Ly(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,g=null,R=null,I=null,Q=null,lt=null;for(rt in a){var vt=a[rt];if(a.hasOwnProperty(rt)&&vt!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":I=vt;default:o.hasOwnProperty(rt)||We(t,n,rt,null,o,vt)}}for(var K in o){var rt=o[K];if(vt=a[K],o.hasOwnProperty(K)&&(rt!=null||vt!=null))switch(K){case"type":rt!==vt&&(ue=!0),c=rt;break;case"name":rt!==vt&&(ue=!0),u=rt;break;case"checked":rt!==vt&&(ue=!0),Q=rt;break;case"defaultChecked":rt!==vt&&(ue=!0),lt=rt;break;case"value":rt!==vt&&(ue=!0),g=rt;break;case"defaultValue":rt!==vt&&(ue=!0),R=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(r(137,n));break;default:rt!==vt&&We(t,n,K,rt,o,vt)}}ef(t,g,R,I,Q,lt,c,u);return;case"select":rt=g=R=K=null;for(c in a)if(I=a[c],a.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":rt=I;default:o.hasOwnProperty(c)||We(t,n,c,null,o,I)}for(u in o)if(c=o[u],I=a[u],o.hasOwnProperty(u)&&(c!=null||I!=null))switch(u){case"value":c!==I&&(ue=!0),K=c;break;case"defaultValue":c!==I&&(ue=!0),R=c;break;case"multiple":c!==I&&(ue=!0),g=c;default:c!==I&&We(t,n,u,c,o,I)}n=R,a=g,o=rt,K!=null?fr(t,!!a,K,!1):!!o!=!!a&&(n!=null?fr(t,!!a,n,!0):fr(t,!!a,a?[]:"",!1));return;case"textarea":rt=K=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!o.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:We(t,n,R,null,o,u)}for(g in o)if(u=o[g],c=a[g],o.hasOwnProperty(g)&&(u!=null||c!=null))switch(g){case"value":u!==c&&(ue=!0),K=u;break;case"defaultValue":u!==c&&(ue=!0),rt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==c&&We(t,n,g,u,o,c)}bm(t,K,rt);return;case"option":for(var Ft in a)if(K=a[Ft],a.hasOwnProperty(Ft)&&K!=null&&!o.hasOwnProperty(Ft))switch(Ft){case"selected":t.selected=!1;break;default:We(t,n,Ft,null,o,K)}for(I in o)if(K=o[I],rt=a[I],o.hasOwnProperty(I)&&K!==rt&&(K!=null||rt!=null))switch(I){case"selected":K!==rt&&(ue=!0),t.selected=K&&typeof K!="function"&&typeof K!="symbol";break;default:We(t,n,I,K,o,rt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)K=a[jt],a.hasOwnProperty(jt)&&K!=null&&!o.hasOwnProperty(jt)&&We(t,n,jt,null,o,K);for(Q in o)if(K=o[Q],rt=a[Q],o.hasOwnProperty(Q)&&K!==rt&&(K!=null||rt!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(r(137,n));break;default:We(t,n,Q,K,o,rt)}return;default:if(af(n)){for(var _e in a)K=a[_e],a.hasOwnProperty(_e)&&K!==void 0&&!o.hasOwnProperty(_e)&&nh(t,n,_e,void 0,o,K);for(lt in o)K=o[lt],rt=a[lt],!o.hasOwnProperty(lt)||K===rt||K===void 0&&rt===void 0||nh(t,n,lt,K,o,rt);return}}for(var j in a)K=a[j],a.hasOwnProperty(j)&&K!=null&&!o.hasOwnProperty(j)&&We(t,n,j,null,o,K);for(vt in o)K=o[vt],rt=a[vt],!o.hasOwnProperty(vt)||K===rt||K==null&&rt==null||We(t,n,vt,K,o,rt)}function U_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Uy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],c=u.transferSize,g=u.initiatorType,R=u.duration;if(c&&R&&U_(g)){for(g=0,R=u.responseEnd,o+=1;o<a.length;o++){var I=a[o],Q=I.startTime;if(Q>R)break;var lt=I.transferSize,vt=I.initiatorType;lt&&U_(vt)&&(I=I.responseEnd,g+=lt*(I<R?1:(R-Q)/(I-Q)))}if(--o,n+=8*(c+g)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ih=null,ah=null;function ul(t){return t.nodeType===9?t:t.ownerDocument}function O_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function P_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function I_(t,n,a,o){return a=ul(a).createElement(t),a[Mn]=o,a[Ln]=n,Bn(a,t,n),Pt(a),a}function sh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var rh=null;function Oy(){var t=window.event;return t&&t.type==="popstate"?t===rh?!1:(rh=t,!0):(rh=null,!1)}var oh=typeof setTimeout=="function"?setTimeout:void 0,Py=typeof clearTimeout=="function"?clearTimeout:void 0,B_=typeof Promise=="function"?Promise:void 0,F_=typeof requestAnimationFrame=="function"?requestAnimationFrame:oh,Iy=typeof queueMicrotask=="function"?queueMicrotask:typeof B_<"u"?function(t){return B_.resolve(null).then(t).catch(By)}:oh;function By(t){setTimeout(function(){throw t})}function us(t){return t==="head"}function z_(t,n){var a=n,o=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(u),Kr(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")mh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,mh(a);for(var c=a.firstChild;c;){var g=c.nextSibling,R=c.nodeName;c[Ct]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=g}}else a==="body"&&mh(t.ownerDocument.body);a=u}while(a);Kr(n)}function H_(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function G_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var o=1;else for(var u=o=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&o++}o===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function V_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Fy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function lh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return Fy(n,a,t)}function zy(t){return t.documentElement.clientHeight}function Hy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Gy(t,n,a,o,u,c,g,R,I){var Q=n.nodeType===9?n:n.ownerDocument;try{var lt=Q.startViewTransition({update:function(){var K=Q.defaultView,rt=K.navigation&&K.navigation.transition,Ft=Q.fonts.status;o();var jt=[];if(Ft==="loaded"&&(zy(Q),Q.fonts.status==="loading"&&jt.push(Q.fonts.ready)),Ft=jt.length,t!==null)for(var _e=t.suspenseyImages,j=0,G=0;G<_e.length;G++){var tt=_e[G];if(!tt.complete){var _t=tt.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<K.innerHeight&&_t.left<K.innerWidth){if(j+=uv(tt),j>tc){jt.length=Ft;break}tt=new Promise(Hy.bind(tt)),jt.push(tt)}}}if(0<jt.length)return K=Promise.race([Promise.all(jt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(u,u),(rt?Promise.allSettled([rt.finished,K]):K).then(c,c);if(u(),rt)return rt.finished.then(c,c);c()},types:a});Q.__reactViewTransition=lt;var vt=[];return lt.ready.then(function(){for(var K=Q.documentElement.getAnimations({subtree:!0}),rt=0;rt<K.length;rt++){var Ft=K[rt],jt=Ft.effect,_e=jt.pseudoElement;if(_e!=null&&_e.startsWith("::view-transition")){vt.push(Ft),Ft=jt.getKeyframes();for(var j=_e=void 0,G=!0,tt=0;tt<Ft.length;tt++){var _t=Ft[tt],Yt=_t.width;if(_e===void 0)_e=Yt;else if(_e!==Yt){G=!1;break}if(Yt=_t.height,j===void 0)j=Yt;else if(j!==Yt){G=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}G&&_e!==void 0&&j!==void 0&&(jt.setKeyframes(Ft),G=getComputedStyle(jt.target,jt.pseudoElement),G.width!==_e||G.height!==j)&&(G=Ft[0],G.width=_e,G.height=j,G=Ft[Ft.length-1],G.width=_e,G.height=j,jt.setKeyframes(Ft))}}g()},function(K){Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null);try{if(typeof K=="object"&&K!==null)switch(K.name){case"InvalidStateError":(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null)}K!==null&&I(K)}finally{o(),u(),g()}}),lt.finished.finally(function(){for(var K=0;K<vt.length;K++)vt[K].cancel();Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null),R()}),lt}catch{return o(),u(),g(),null}}function Ks(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ks.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ks.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),o=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&o.push(a[u])}return o},Ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function k_(t){return{name:t,group:new Ks("group",t),imagePair:new Ks("image-pair",t),old:new Ks("old",t),new:new Ks("new",t)}}function mi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}mi.prototype.addEventListener=function(t,n,a){var o=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(W_(c,t,n,a)===-1){var g=this,R=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(R=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),o!==null&&(u=g.removeEventListener.bind(g,t,n,a),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=kr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:R,cleanup:u}),_(this._fragmentFiber.child,!1,Vy,t,R,o)}this._eventListeners=c}};function Vy(t,n,a,o){return x(t).addEventListener(n,a,o),!1}mi.prototype.removeEventListener=function(t,n,a){var o=this._eventListeners;if(o!==null&&(n=W_(o,t,n,a),n!==-1)){var u=o[n];a=u.attachedListener;var c=u.cleanup;u=kr(u.optionsOrUseCapture),_(this._fragmentFiber.child,!1,ky,t,a,u),o.splice(n,1),c!==null&&c()}};function ky(t,n,a,o){return x(t).removeEventListener(n,a,o),!1}function kr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function X_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function W_(t,n,a,o){if(t.length===0)return-1;o=X_(o);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&X_(c.optionsOrUseCapture)===o)return u}return-1}mi.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];o.addEventListener(c.type,c.attachedListener,kr(c.optionsOrUseCapture))}if(n.appendChild(o),t=o.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],o.removeEventListener(c.type,c.attachedListener,kr(c.optionsOrUseCapture));return n.removeChild(o),t}return n.dispatchEvent(t)},mi.prototype.focus=function(t){_(this._fragmentFiber.child,!0,q_,t,void 0,void 0)};function q_(t,n){return t.tag===6?!1:(t=x(t),eE(t,n))}mi.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,uh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!q_(n[a],t);a--);};function uh(t,n){return n.push(t),!1}mi.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=x(t),t=ul(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,Xy,t,void 0,void 0))};function Xy(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}mi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,Wy,t,void 0,void 0)};function Wy(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}mi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,qy,t,void 0,void 0);for(var a=n=0;a<zi.length;a++){var o=zi[a];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):zi[n++]=o}zi.length=n}};function qy(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var zi=[],ch=!1;function Yy(t,n,a){zi.push({fragmentInstance:t,observer:n,instance:a}),ch||(ch=!0,nE(function(){ch=!1;var o=zi;zi=[];for(var u=0;u<o.length;u++){var c=o[u];c.observer.unobserve(c.instance)}}))}mi.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,Zy,t,void 0,void 0),t};function Zy(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}mi.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},mi.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,uh,a,void 0,void 0);var o=x(n);if(a.length===0){if(a=o,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=o=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),u=x(a[a.length-1]);var c=E(this._fragmentFiber)?n.parentElement:o;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),R=u.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||R&Node.DOCUMENT_POSITION_CONTAINED_BY;return R=o&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&R&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===t||c&&u===t||I||R?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ky(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ky(t,n,a,o,u){var c=Bt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=v(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=P(a,c,B),n===null?n=!1:(_(n,!0,O,c,a),c=M,M=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===o)&&(n=P(o,c,B),n===null?n=!1:(_(n,!0,L,c,o),c=M,w=M=null,n=c!==null)),n):!1}function Y_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}mi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];_(this._fragmentFiber.child,!1,uh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var o=T(this._fragmentFiber);if(o=a?o[1]||o[0]||v(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=x(o),Y_(t,a);return}if(o=x(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var u=n[o];u.tag===6?(u=x(u),Y_(u,a)):x(u).scrollIntoView(t),o+=a?-1:1}};function jy(t,n){return t=x(t),Z_(t,n),!1}function Z_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function K_(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];t.addEventListener(u.type,u.attachedListener,kr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var g=0,R=0;R<zi.length;R++){var I=zi[R];(I.fragmentInstance!==n||I.observer!==c||I.instance!==t)&&(zi[g++]=I)}zi.length=g,c.observe(t)}),Z_(t,n))}function Qy(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];t.removeEventListener(u.type,u.attachedListener,kr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?Yy(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function fh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":fh(a),wt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Jy(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Ct])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ci(t.nextSibling),t===null)break}return null}function $y(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ci(t.nextSibling),t===null))return null;return t}function j_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ci(t.nextSibling),t===null))return null;return t}function dh(t){return t.data==="$?"||t.data==="$~"}function hh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function tE(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Ci(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ph=null;function Q_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ci(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function J_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function eE(t,n){function a(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return o}function nE(t){F_(function(){F_(function(n){return t(n)})})}function $_(t,n,a){switch(n=ul(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function tv(t,n,a){for(var o in a){var u=a[o];a.hasOwnProperty(o)&&u!=null&&We(t,n,o,null,Dy,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Zi&&(t.onclick=null),wt(t)}function mh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);wt(t)}var wi=new Map,ev=new Set;function cl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ra=Gt.d;Gt.d={f:iE,r:aE,D:sE,C:rE,L:oE,m:lE,X:cE,S:uE,M:fE};function iE(){var t=Ra.f(),n=Wu();return t||n}function aE(t){var n=Zt(t);n!==null&&n.tag===5&&n.type==="form"?i0(n):Ra.r(t)}var Xr=typeof document>"u"?null:document;function nv(t,n,a){var o=Xr;if(o&&typeof n=="string"&&n){var u=Mi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),ev.has(u)||(ev.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Bn(n,"link",t),Pt(n),o.head.appendChild(n)))}}function sE(t){Ra.D(t),nv("dns-prefetch",t,null)}function rE(t,n){Ra.C(t,n),nv("preconnect",t,n)}function oE(t,n,a){Ra.L(t,n,a);var o=Xr;if(o&&t&&n){var u='link[rel="preload"][as="'+Mi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Mi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Mi(a.imageSizes)+'"]')):u+='[href="'+Mi(t)+'"]';var c=u;switch(n){case"style":c=Wr(t);break;case"script":c=qr(t)}if(!(wi.has(c)||(t=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),wi.set(c,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(fl(c))||n==="script"&&o.querySelector(dl(c))))){var g=o.createElement("link");Bn(g,"link",t),n==="style"&&(g[Wt]=!0,g.onload=g.onerror=function(){xe(g)}),Pt(g),o.head.appendChild(g)}}}function lE(t,n){Ra.m(t,n);var a=Xr;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Mi(o)+'"][href="'+Mi(t)+'"]',c=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=qr(t)}if(!wi.has(c)&&(t=y({rel:"modulepreload",href:t},n),wi.set(c,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(dl(c)))return}o=a.createElement("link"),Bn(o,"link",t),Pt(o),a.head.appendChild(o)}}}function uE(t,n,a){Ra.S(t,n,a);var o=Xr;if(o&&t){var u=pe(o).hoistableStyles,c=Wr(t);n=n||"default";var g=u.get(c);if(!g){var R={loading:0,preload:null};if(g=o.querySelector(fl(c)))R.loading=5;else{t=y({rel:"stylesheet",href:t,"data-precedence":n},a),(a=wi.get(c))&&gh(t,a);var I=g=o.createElement("link");Pt(I),Bn(I,"link",t),I._p=new Promise(function(Q,lt){I.onload=Q,I.onerror=lt}),I.addEventListener("load",function(){R.loading|=1}),I.addEventListener("error",function(){R.loading|=2}),R.loading|=4,Ju(g,n,o)}g={type:"stylesheet",instance:g,count:1,state:R},u.set(c,g)}}}function cE(t,n){Ra.X(t,n);var a=Xr;if(a&&t){var o=pe(a).hoistableScripts,u=qr(t),c=o.get(u);c||(c=a.querySelector(dl(u)),c||(t=y({src:t,async:!0},n),(n=wi.get(u))&&_h(t,n),c=a.createElement("script"),Pt(c),Bn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},o.set(u,c))}}function fE(t,n){Ra.M(t,n);var a=Xr;if(a&&t){var o=pe(a).hoistableScripts,u=qr(t),c=o.get(u);c||(c=a.querySelector(dl(u)),c||(t=y({src:t,async:!0,type:"module"},n),(n=wi.get(u))&&_h(t,n),c=a.createElement("script"),Pt(c),Bn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},o.set(u,c))}}function iv(t,n,a,o){var u=(u=pn.current)?cl(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Wr(a.href),n=pe(u).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Wr(a.href);var c=pe(u).hoistableStyles,g=c.get(t);if(g||(u=u.ownerDocument||u,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=u.querySelector(fl(t)))?c._p||(g.instance=c,g.state.loading=5):(c=wi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},wi.set(t,c)),dE(u,t,c,g.state))),n&&o===null)throw Error(r(528,""));return g}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=qr(a),n=pe(u).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Wr(t){return'href="'+Mi(t)+'"'}function fl(t){return'link[rel="stylesheet"]['+t+"]"}function av(t){return y({},t,{"data-precedence":t.precedence,precedence:null})}function dE(t,n,a,o){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Wt]!==!0){o.loading=1;return}}else n=t.createElement("link"),n[Wt]=!0,n.onload=n.onerror=xe.bind(null,n),Bn(n,"link",a),Pt(n),t.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function qr(t){return'[src="'+Mi(t)+'"]'}function dl(t){return"script[async]"+t}function sv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Mi(a.href)+'"]');if(o)return n.instance=o,Pt(o),o;var u=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),Pt(o),Bn(o,"style",u),Ju(o,a.precedence,t),n.instance=o;case"stylesheet":u=Wr(a.href);var c=t.querySelector(fl(u));if(c)return n.state.loading|=4,n.instance=c,Pt(c),c;o=av(a),(u=wi.get(u))&&gh(o,u),c=(t.ownerDocument||t).createElement("link"),Pt(c);var g=c;return g._p=new Promise(function(R,I){g.onload=R,g.onerror=I}),Bn(c,"link",o),n.state.loading|=4,Ju(c,a.precedence,t),n.instance=c;case"script":return c=qr(a.src),(u=t.querySelector(dl(c)))?(n.instance=u,Pt(u),u):(o=a,(u=wi.get(c))&&(o=y({},a),_h(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),Pt(u),Bn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Ju(o,a.precedence,t));return n.instance}function Ju(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,c=u,g=0;g<o.length;g++){var R=o[g];if(R.dataset.precedence===n)c=R;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function gh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function _h(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var $u=null;function rv(t,n,a){if($u===null){var o=new Map,u=$u=new Map;u.set(a,o)}else u=$u,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Ct]||c[Mn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=t+g;var R=o.get(g);R?R.push(c):o.set(g,[c])}}return o}function vh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function hE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function ov(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function lv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function uv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function cv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=uv(n),t.suspenseyImages.push(n)),t=gE.bind(t),n.decode().then(t,t))}function pE(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Wr(o.href),c=n.querySelector(fl(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=hl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Pt(c);return}c=n.ownerDocument||n,o=av(o),(u=wi.get(u))&&gh(o,u),c=c.createElement("link"),Pt(c);var g=c;g._p=new Promise(function(R,I){g.onload=R,g.onerror=I}),Bn(c,"link",o),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=hl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var tc=0;function mE(t,n){return t.stylesheets&&t.count===0&&nc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&nc(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&tc===0&&(tc=62500*Uy());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&nc(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>tc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function fv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)nc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function hl(){this.count--,fv(this)}function gE(){this.imgCount--,fv(this)}var ec=null;function nc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ec=new Map,n.forEach(_E,t),ec=null,hl.call(t))}function _E(t,n){if(!(n.state.loading&4)){var a=ec.get(t);if(a)var o=a.get(null);else{a=new Map,ec.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var g=u[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),o=g)}o&&a.set(null,o)}u=n.instance,g=u.getAttribute("data-precedence"),c=a.get(g)||o,c===o&&a.set(null,u),a.set(g,u),this.count++,o=hl.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Yr={$$typeof:et,Provider:null,Consumer:null,_currentValue:ye,_currentValue2:ye,_threadCount:0};function vE(t,n,a,o,u,c,g,R,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=lr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lr(0),this.hiddenUpdates=lr(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function dv(t,n,a,o,u,c,g,R,I,Q,lt,vt){return t=new vE(t,n,a,g,I,Q,lt,vt,R),n=1,c===!0&&(n|=24),c=ti(3,null,null,n),t.current=c,c.stateNode=t,n=Uf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:o,isDehydrated:a,cache:n},Bf(c),t}function hv(t){return t?(t=Sr,t):Sr}function pv(t,n,a,o,u,c){u=hv(u),o.context===null?o.context=u:o.pendingContext=u,o=Qa(n),o.payload={element:a},c=c===void 0?null:c,c!==null&&(o.callback=c),a=Ja(t,o,n),a!==null&&(ai(a,t,n),Xo(a,t,n))}function mv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Sh(t,n){mv(t,n),(t=t.alternate)&&mv(t,n)}function gv(t){if(t.tag===13||t.tag===31){var n=Ls(t,67108864);n!==null&&ai(n,t,67108864),Sh(t,67108864)}}function _v(t){if(t.tag===13||t.tag===31){var n=pi();n=Ro(n);var a=Ls(t,n);a!==null&&ai(a,t,n),Sh(t,n)}}var Zr=!0;function SE(t,n,a,o){var u=yt.T;yt.T=null;var c=Gt.p;try{Gt.p=2,xh(t,n,a,o)}finally{Gt.p=c,yt.T=u}}function xE(t,n,a,o){var u=yt.T;yt.T=null;var c=Gt.p;try{Gt.p=8,xh(t,n,a,o)}finally{Gt.p=c,yt.T=u}}function xh(t,n,a,o){if(Zr){var u=Mh(o);if(u===null)eh(t,n,o,ic,a),Sv(t,o);else if(yE(u,t,n,a,o))o.stopPropagation();else if(Sv(t,o),n&4&&-1<ME.indexOf(t)){for(;u!==null;){var c=Zt(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Li(c.pendingLanes);if(g!==0){var R=c;for(R.pendingLanes|=2,R.entangledLanes|=2;g;){var I=1<<31-qt(g);R.entanglements[1]|=I,g&=~I}aa(c),(Be&6)===0&&(Vu=dt()+500,rl(0))}}break;case 31:case 13:R=Ls(c,2),R!==null&&ai(R,c,2),Wu(),Sh(c,2)}if(c=Mh(o),c===null&&eh(t,n,o,ic,a),c===u)break;u=c}u!==null&&o.stopPropagation()}else eh(t,n,o,null,a)}}function Mh(t){return t=rf(t),yh(t)}var ic=null;function yh(t){if(ic=null,t=Bt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ic=t,null}function vv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gt()){case Dt:return 2;case F:return 8;case mt:case pt:return 32;case Lt:return 268435456;default:return 32}default:return 32}}var Eh=!1,cs=null,fs=null,ds=null,pl=new Map,ml=new Map,hs=[],ME="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Sv(t,n){switch(t){case"focusin":case"focusout":cs=null;break;case"dragenter":case"dragleave":fs=null;break;case"mouseover":case"mouseout":ds=null;break;case"pointerover":case"pointerout":pl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ml.delete(n.pointerId)}}function gl(t,n,a,o,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:c,targetContainers:[u]},n!==null&&(n=Zt(n),n!==null&&gv(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function yE(t,n,a,o,u){switch(n){case"focusin":return cs=gl(cs,t,n,a,o,u),!0;case"dragenter":return fs=gl(fs,t,n,a,o,u),!0;case"mouseover":return ds=gl(ds,t,n,a,o,u),!0;case"pointerover":var c=u.pointerId;return pl.set(c,gl(pl.get(c)||null,t,n,a,o,u)),!0;case"gotpointercapture":return c=u.pointerId,ml.set(c,gl(ml.get(c)||null,t,n,a,o,u)),!0}return!1}function xv(t){var n=Bt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,kl(t.priority,function(){_v(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,kl(t.priority,function(){_v(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ac(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Mh(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);sf=o,a.target.dispatchEvent(o),sf=null}else return n=Zt(a),n!==null&&gv(n),t.blockedOn=a,!1;n.shift()}return!0}function Mv(t,n,a){ac(t)&&a.delete(n)}function EE(){Eh=!1,cs!==null&&ac(cs)&&(cs=null),fs!==null&&ac(fs)&&(fs=null),ds!==null&&ac(ds)&&(ds=null),pl.forEach(Mv),ml.forEach(Mv)}function sc(t,n){t.blockedOn===n&&(t.blockedOn=null,Eh||(Eh=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,EE)))}var rc=null;function yv(t){rc!==t&&(rc=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){rc===t&&(rc=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(yh(o||a)===null)continue;break}var c=Zt(a);c!==null&&(t.splice(n,3),n-=3,ad(c,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function Kr(t){function n(I){return sc(I,t)}cs!==null&&sc(cs,t),fs!==null&&sc(fs,t),ds!==null&&sc(ds,t),pl.forEach(n),ml.forEach(n);for(var a=0;a<hs.length;a++){var o=hs[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<hs.length&&(a=hs[0],a.blockedOn===null);)xv(a),a.blockedOn===null&&hs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],c=a[o+1],g=u[Ln]||null;if(typeof c=="function")g||yv(a);else if(g){var R=null;if(c&&c.hasAttribute("formAction")){if(u=c,g=c[Ln]||null)R=g.formAction;else if(yh(u)!==null)continue}else R=g.action;typeof R=="function"?a[o+1]=R:(a.splice(o,3),o-=3),yv(a)}}}function Ev(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return u=g})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function bh(t){this._internalRoot=t}oc.prototype.render=bh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=pi();pv(a,o,t,n,null,null)},oc.prototype.unmount=bh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;pv(t.current,2,null,t,null,null),Wu(),n[C]=null}};function oc(t){this._internalRoot=t}oc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Co();t={blockedOn:null,target:t,priority:n};for(var a=0;a<hs.length&&n!==0&&n<hs[a].priority;a++);hs.splice(a,0,t),a===0&&xv(t)}};var bv=e.version;if(bv!=="19.3.1")throw Error(r(527,bv,"19.3.1"));Gt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?S(t):null,t=t===null?null:t.stateNode,t};var bE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lc.isDisabled&&lc.supportsFiber)try{Qt=lc.inject(bE),ee=lc}catch{}}return vl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,o="",u=h0,c=p0,g=m0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=dv(t,1,!1,null,null,a,o,null,u,c,g,Ev),t[C]=n.current,th(t),new bh(n)},vl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var o=!1,u="",c=h0,g=p0,R=m0,I=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=dv(t,1,!0,n,a??null,o,u,I,c,g,R,Ev),n.context=hv(null),a=n.current,o=pi(),o=Ro(o),u=Qa(o),u.callback=null,Ja(a,u,o),a=o,n.current.lanes=a,Ga(n,a),aa(n),t[C]=n.current,th(t),new oc(n)},vl.version="19.3.1",vl}var Ov;function PE(){if(Ov)return Ch.exports;Ov=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Ch.exports=OE(),Ch.exports}var IE=PE();const Pv=s=>{let e;const i=new Set,r=(p,S)=>{const _=typeof p=="function"?p(e):p;if(!Object.is(_,e)){const v=e;e=S??(typeof _!="object"||_===null)?_:Object.assign({},e,_),i.forEach(E=>E(e,v))}},l=()=>e,h={setState:r,getState:l,getInitialState:()=>m,subscribe:p=>(i.add(p),()=>i.delete(p))},m=e=s(r,l,h);return h},BE=(s=>s?Pv(s):Pv),FE=s=>s;function zE(s,e=FE){const i=Rh.useSyncExternalStore(s.subscribe,Rh.useCallback(()=>e(s.getState()),[s,e]),()=>e(s.getInitialState()));return Rh.useDebugValue(i),i}const HE=s=>{const e=BE(s),i=r=>zE(e,r);return Object.assign(i,e),i},GE=(s=>HE);function VE(s){return(s.endMinute-s.startMinute)/s.realSeconds}function kE(s,e,i){return Math.min(s.endMinute,e+VE(s)*i)}function Il(s){const e=Math.floor(s),i=Math.floor(e/60)%24,r=e%60;return`${String(i).padStart(2,"0")}:${String(r).padStart(2,"0")}`}function XS(s){const e=/^(\d{1,2}):(\d{2})$/.exec(s);if(!e)throw new Error(`Bad time "${s}", expected HH:MM`);const i=Number(e[1]),r=Number(e[2]);if(i>23||r>59)throw new Error(`Bad time "${s}", out of range`);return i*60+r}function XE(s,e,i){let r=e;for(;r<s.length&&s[r].at<=i;)r++;return{due:s.slice(e,r),next:r}}let WE=Math.random;function qE(){return WE()}const YE={1:{scrollSpeed:95,bugsNeeded:5},2:{scrollSpeed:115,bugsNeeded:6},3:{scrollSpeed:135,bugsNeeded:7},4:{scrollSpeed:155,bugsNeeded:8},5:{scrollSpeed:180,bugsNeeded:9}},ZE={1:{fallSeconds:5.5,gapSeconds:2.4,ticketsNeeded:8},2:{fallSeconds:5,gapSeconds:2.1,ticketsNeeded:10},3:{fallSeconds:4.5,gapSeconds:1.8,ticketsNeeded:12},4:{fallSeconds:4,gapSeconds:1.6,ticketsNeeded:14},5:{fallSeconds:3.5,gapSeconds:1.4,ticketsNeeded:16}},WS={1:{boxes:2,tolerance:14,edgeSpeed:240},2:{boxes:2,tolerance:13,edgeSpeed:270},3:{boxes:3,tolerance:12,edgeSpeed:300},4:{boxes:3,tolerance:11,edgeSpeed:330},5:{boxes:4,tolerance:10,edgeSpeed:360}},qS={1:{commands:3,secondsPerCharacter:.42},2:{commands:3,secondsPerCharacter:.36},3:{commands:4,secondsPerCharacter:.32},4:{commands:4,secondsPerCharacter:.28},5:{commands:5,secondsPerCharacter:.25}},po={bugHuntScrollMultiplier:.6,ticketSortSpeedMultiplier:.65,pixelMatchToleranceMultiplier:3,pixelMatchSlowZonePixels:70,pixelMatchSlowZoneMultiplier:.3,shipItSecondsPerCharacterMultiplier:1.5},Kc={bug:1,sort:2,pixel:3,ship:4},mo=[0,30,80,150,250,380],lp=2,KE=15,jE=5,QE=10,JE=3,$E=5,tb=5,eb=1380,nb=2,zc=1280,Ts=744,ib=500,ab=.05,sb=5,rb=10,ob=60,lb=1,ub=.34,cb=1,fb=2,db=3,hb=3,pb=2,mb=1,gb=2,_b=56,vb=44,Sb=5,xb=10,Mb=600,yb=234,Eb=-90,bb=180,Tb=480,Ab=5,Rb=200,Cb=440,wb=130,Nb=300,Iv=90,Bv=60,Hc=30,Gc=20,Db=80,Lb=70,Fv=50,zv=.8,Ub=1.3,Ob=2,Pb=10,Ib=4,Bb=1.25,Fb=1,Cl=["bug","sort","pixel","ship"];function wl(s){return Math.min(5,1+Math.floor(s/lp))}function Bl(s,e){return s==="paperwork"||e>=Kc[s]}function nm(s,e){return s.pay!==void 0?s.pay:s.type==="paperwork"?0:KE*wl(e[s.type])}function zb(s,e){const i=mo[e-1],r=mo[e];return i===void 0||r===void 0?1:Math.max(0,Math.min(1,(s-i)/(r-i)))}function Hb(s,e){switch(s){case"done":return String(e.done);case"left":return String(e.jobs.length);case"invoiced":return`$${e.invoiced}`;case"level":return String(e.level);case"unlocked":return`${Cl.filter(i=>Bl(i,e.level)).length} of ${Cl.length}`;case"bestCombo":return`x${e.bestCombo}`;case"personal":return`${e.personalMinutes} min`;case"stickers":return String(e.stickers.length)}}function YS(s,e){return s.map(i=>({label:i.label,value:i.stat?Hb(i.stat,e)+(i.suffix??""):i.text??""}))}const Fl={bug:"Bug Hunt",sort:"Ticket Sort",pixel:"Pixel Match",ship:"Ship It"},Gb="First Job!",Vb="Night Owl",kb="Tip: Finished one? Great! More always arrive.",Xb=s=>`Level ${s}!`,Wb=s=>`Sticker: ${s}`,ZS=s=>`New mail: ${s}`,qb=(s,e)=>`${s}: ${e}`,Yb=(s,e)=>`${s} unlocks at level ${e}.`,KS=(s,e)=>`${s} minutes pass. ${e}`,Zb=s=>`Job done! +$${s} invoiced`,Kb=s=>`Job done! ${jS(s)}`,jb=(s,e)=>s>=e?`Perfect! Combo x${s}`:"Perfect!",Qb=(s,e)=>`${s} is now level ${e}. Harder, and it pays more.`,Jb=s=>`New job type unlocked: ${s}! Find it in the Jobs list.`,jS=s=>`$0. ${s??""}`.trimEnd(),$b=s=>`+$${s} invoiced`,im=s=>s!=="paperwork";function QS(){return{script:null,playerName:"",minute:0,nextEvent:0,running:!1,ended:!1,speed:1,helper:"none",flags:{},mails:[],jobs:[],skills:{bug:0,sort:0,pixel:0,ship:0},level:1,xp:0,combo:0,bestCombo:0,done:0,invoiced:0,personalMinutes:0,stickers:[],active:null,workJobId:null,chat:[],chatPrompt:null,tip:null,toasts:[],notice:null,voicemail:null,phoneRingUntil:0,dayCard:null,delayed:[],nextJobNumber:0,nextToastId:1,runCount:0}}function tT(s,e,i){const r=QS();return r.script=e,r.playerName=i,r.minute=e.startMinute,r.running=!0,r.helper=e.helper,r.mails=e.inbox.map(l=>({...l,unread:!0})),r.jobs=e.jobs.map(l=>({...l,round:0,blocked:!1})),r.nextJobNumber=e.spawner.firstNumber,Qc(r,r.minute)}function Yi(s,e,i="info"){s.toasts=[...s.toasts,{id:s.nextToastId++,text:e,kind:i}]}function up(s,e){s.stickers.includes(e)||(s.stickers=[...s.stickers,e],Yi(s,Wb(e),"sticker"))}function jc(s,e){s.mails=[{...e,unread:!0},...s.mails]}function am(s,e){s.jobs=[...s.jobs,...e]}function JS(s,e){var l;const i=(l=s.script)==null?void 0:l.spawner,r=s.nextJobNumber++;return{id:`gen-${r}`,title:`${(i==null?void 0:i.titlePrefix)??""}${r}`,client:(i==null?void 0:i.client)??"",type:e,round:0,blocked:!1}}function eT(s){const e=Cl.filter(l=>Bl(l,s.level)),i=e.concat(e[e.length-1]),r=i[Math.min(i.length-1,Math.floor(qE()*i.length))];return JS(s,r)}function cp(s,e){for(let i=0;i<e;i++)am(s,[eT(s)])}function Hv(s,e){s.jobs=s.jobs.map(i=>i.id===e.id?e:i)}function Qc(s,e){if(!s.script||s.ended)return s;const i=s.script,r={...s};r.minute=Math.min(Math.max(e,s.minute),i.endMinute);const{due:l,next:f}=XE(i.events,r.nextEvent,r.minute);r.nextEvent=f;for(const h of l)nT(r,h);const d=r.delayed.filter(h=>h.at<=r.minute);if(d.length>0){r.delayed=r.delayed.filter(h=>h.at>r.minute);for(const h of d)jc(r,{...h.mail,time:Il(r.minute)}),Yi(r,ZS(h.mail.from))}return r.minute>=i.endMinute&&iT(r,i),r}function sm(s,e){return Qc(s,s.minute+e)}function nT(s,e){e.unless&&s.flags[e.unless]||(e.mail&&(jc(s,e.mail),Yi(s,ZS(e.mail.from))),e.job&&am(s,[{...e.job,round:0,blocked:!1}]),e.spawn&&cp(s,e.spawn),e.chat&&(s.chat=[...s.chat,e.chat],Yi(s,qb(e.chat.who,e.chat.text)),e.prompt&&(s.chatPrompt=e.prompt)),e.tip&&(s.tip=e.tip),e.notice&&(s.notice=e.notice),e.voicemail&&(s.voicemail={...e.voicemail,played:!1},s.phoneRingUntil=s.minute+e.voicemail.ringMinutes,Yi(s,e.voicemail.missed)))}function iT(s,e){s.running=!1,s.ended=!0,s.active=null,s.workJobId=null,s.dayCard={title:e.dayCard.title,rows:YS(e.dayCard.rows,s),closing:e.dayCard.closing,button:e.dayCard.button}}function aT(s,e){return sm(s,e)}function $S(s,e){if(!im(e.type))return null;const i=nm(e,s.skills),r=e.rounds,l=r?Math.min(jE,e.round+1):wl(s.skills[e.type]);return{run:++s.runCount,jobId:e.id,type:e.type,level:l,helper:s.helper,title:e.title,client:e.client,brief:r?r.briefs[e.round]:e.brief,lines:e.lines,outcome:r?r.resultLine:i>0?$b(i):jS(e.zero)}}function sT(s,e){if(!s.script||s.ended)return s;const i=s.jobs.find(l=>l.id===e);if(!i)return s;const r={...s};return Bl(i.type,r.level)?i.type==="paperwork"||i.blocked?(r.workJobId=i.id,r):(r.active=$S(r,i),r.workJobId=null,r):(im(i.type)&&Yi(r,Yb(Fl[i.type],Kc[i.type])),r)}function tx(s,e,i){const r=s.script;if(!r)return;const l=im(e.type)?e.type:null,f=l?wl(s.skills[l]):1,d=nm(e,s.skills);if(s.jobs=s.jobs.filter(h=>h.id!==e.id),s.done+=1,s.invoiced+=d,Yi(s,d>0?Zb(d):Kb(e.zero),"good"),i?(s.combo+=1,s.bestCombo=Math.max(s.bestCombo,s.combo),Yi(s,jb(s.combo,nb),"good")):s.combo=0,l){s.skills={...s.skills,[l]:s.skills[l]+1};const h=wl(s.skills[l]);h>f&&Yi(s,Qb(Fl[l],h))}for(s.done===1&&(up(s,Gb),cp(s,r.spawner.onFirstClose),s.tip=kb),s.minute>=eb&&up(s,Vb),s.xp+=d>0?QE+JE*(f-1)+(i?$E:0):tb,ex(s);s.jobs.length<r.spawner.floor;)cp(s,1)}function ex(s){const e=s.script;if(e)for(;s.level<mo.length&&s.xp>=mo[s.level];){s.level+=1,up(s,Xb(s.level));for(const i of Cl){const r=e.unlocks[i];if(Kc[i]!==s.level||!r)continue;jc(s,{...r.mail,time:Il(s.minute)});const l=s.jobs.filter(f=>f.type===i).length;for(let f=l;f<r.jobs;f++)am(s,[JS(s,i)]);s.tip=Jb(Fl[i])}}}function rT(s,e){if(!s.script||s.ended||!s.active)return s;const i={...s},r=i.jobs.find(h=>{var m;return h.id===((m=s.active)==null?void 0:m.jobId)});if(!r)return i.active=null,i;const l=r.rounds;if(!l)return tx(i,r,e),i.active=null,i;const f=l.replies[r.round];f&&jc(i,{...f,time:Il(i.minute)});const d={...r,round:r.round+1};return d.round<l.briefs.length?(Hv(i,d),i.active=$S(i,d)):(d.blocked=!0,Hv(i,d),i.active=null,i.workJobId=d.id),i}function oT(s){return s.active?{...s,active:null}:s}function lT(s,e,i){const r=s.jobs.find(h=>h.id===e),l=r==null?void 0:r.form;if(!s.script||s.ended||!r||!l)return{state:s,wrong:[]};const f=l.fields.filter(h=>!new RegExp(h.accept,"i").test((i[h.id]??"").trim())).map(h=>h.id);if(f.length>0)return{state:s,wrong:f};const d={...s};return tx(d,r,!1),d.workJobId=null,l.followUp&&(d.delayed=[...d.delayed,{at:d.minute+l.followUp.afterMinutes,mail:l.followUp.mail}]),{state:d,wrong:[]}}function uT(s,e){const i=s.chatPrompt,r=i==null?void 0:i.replies.find(f=>f.id===e);if(!s.script||s.ended||!i||!r)return s;const l={...s};return l.chat=[...l.chat,{who:"me",text:r.text},r.answer],l.chatPrompt=null,l.flags={...l.flags,[i.flag]:!0},l.personalMinutes+=i.minutes,Yi(l,KS(i.minutes,i.why)),sm(l,i.minutes)}function cT(s,e){var r;const i=(r=s.notice)==null?void 0:r.options[e];return i?{...s,notice:i.then??null}:s}function fT(s){const e=s.voicemail;if(!s.script||s.ended||!e||e.played)return s;const i={...s};return i.voicemail={...e,played:!0},i.personalMinutes+=e.minutes,Yi(i,KS(e.minutes,e.why)),sm(i,e.minutes)}function dT(s){if(!s.script||s.ended||s.level>=mo.length)return s;const e={...s};return e.xp=mo[e.level],ex(e),e}function hT(s,e){return Qc(s,e)}const kt=GE()((s,e)=>({...QS(),loadDay:(i,r)=>s(tT(e(),i,r)),tick:i=>{const r=e();!r.script||!r.running||r.ended||s(Qc(r,kE(r.script,r.minute,i*r.speed)))},openMail:i=>s(r=>({mails:r.mails.map(l=>l.id===i?{...l,unread:!1}:l)})),startJob:i=>s(sT(e(),i)),slip:i=>s(aT(e(),i)),completeGame:i=>s(rT(e(),i)),quitGame:()=>s(oT(e())),closeWork:()=>s({workJobId:null}),submitPaperwork:(i,r)=>{const{state:l,wrong:f}=lT(e(),i,r);return s(l),f},replyChat:i=>s(uT(e(),i)),answerNotice:i=>s(cT(e(),i)),playVoicemail:()=>s(fT(e())),dismissTip:()=>s({tip:null}),dismissToast:i=>s(r=>({toasts:r.toasts.filter(l=>l.id!==i)})),setSpeed:i=>s({speed:i}),setHelper:i=>s({helper:i}),devLevelUp:()=>s(dT(e())),devJumpTo:i=>s(hT(e(),i))})),pT={html:[["<h1>Halloran &amp; Pike</h1>","<h1>Hallorn &amp; Pike</h1>",1],['<img src="house-12.jpg" alt="Front">','<img scr="house-12.jpg" alt="Front">',1],['<a href="/listings">All listings</a>','<a href="/listngs">All listings</a>',1],['<button type="submit">Enquire</button>','<buton type="submit">Enquire</button>',1],['<span class="tag sold">Sold</span>','<span class="tag sold">Slod</span>',1],['<header class="top">','<header class="top>',2],['<p class="rent">1,250 pcm</p>','<p class="rent">1,250 pcm pcm</p>',2],['<input type="tel" name="phone">','<input type="tle" name="phone">',2],["<footer>14 Marsh Lane</footer>","<footer>14 Marsh Lane</fotter>",2],['<label for="email">Email</label>','<label for="email">Email<label>',3],['<ul class="nav">','<ul class="nav"">',3],['<li><a href="/about">About</a></li>','<li><a href="/about">About</li></a>',3]],css:[["  display: block;","  dispaly: block;",1],["  margin: 0 auto;","  margin: 0 atuo;",1],["  background: white;","  backgroud: white;",1],["  font-weight: 600;","  font-wieght: 600;",1],["  color: #2B2140;","  colour: #2B2140;",2],["  font-size: 16px;","  font-size: 160px;",2],["  padding: 24px;","  padding: 24xp;",2],["  line-height: 1.5;","  line-hieght: 1.5;",2],["  width: 100%;","  width: 100%%;",2],["  border-radius: 8px;","  border-radius: 8px",3],["  text-align: center;","  text-align: centre;",3],[".btn-enquire {",".btn-enquire [",3]],js:[['form.addEventListener("submit", send);','form.addEventListener("submitt", send);',1],["function send() {","fucntion send() {",1],["  return total * 1.2;","  retrun total * 1.2;",1],['btn.addEventListener("click", run);','btn.addEventListener("clik", run);',1],['  console.log("sent");','  consle.log("sent");',1],['const form = get("#enquiry");','const form = get("#enquiry";',2],["if (price > 0) {","if (price > 0 {",2],["const rent = Number(input.value);","const rent = Numbr(input.value);",2],["showPin(office);","showPin(ofice);",2],["const sold = listings.filter(isSold);","const sold = listings.fliter(isSold);",2],['  post("/enquiry", data);','  post("/enquiry" data);',3],["for (let i = 0; i < 10; i++) {","for (let i = 0; i < 10; i--) {",3]]},mT=["html","css","js"],gT=["The enquiry form sends twice.","The map pin is in the sea.",'"Sold" is spelled "Slod".',"The photos are missing.","Nobody can read the Enquire button.","All listings goes to an error page.",'The rent says "pcm" twice.',"Search does nothing."],Gv=["Bug","Content","Billing","Not our job"],_T=[["The enquiry form sends twice.",0],["The map pin is in the sea.",0],["Search ignores postcodes.",0],["The viewing button is missing on phones.",0],["The photos went blurry on Thursday.",0],["All listings goes to an error page.",0],["The cookie banner comes back on every page.",0],["Saved searches never send an email.",0],['Change "Sold" to "Under offer" on Canal Road.',1],["The office address is the old one.",1],["Add Mr Pike's new photo to About us.",1],["The opening hours are wrong on the contact page.",1],["Please add a banner for the open day.",1],["Spell Halloran with two Ls in the footer.",1],["New listing: 3 bed semi, Marsh Lane.",1],["Where is last month's invoice?",2],["Can we pay in two halves?",2],["You charged us twice for hosting.",2],["What is your day rate for the redesign?",2],["The invoice has our old address on it.",2],["Can the retainer cover this?",2],["The office printer is jammed.",3],["My email password stopped working.",3],["Can you fix the wifi in the back room?",3],["The kettle tripped the fuse again.",3],["Who has the key to the stationery cupboard?",3]],vT=["git add -A",'git commit -m "fix listings"',"git push origin main","npm run build","npm test -- --ci","ssh deploy@halloran-live","rsync -avz dist/ live:/var/www","pm2 restart listings","curl -I halloran-pike.example","tar -czf backup-0412.tgz public/","chmod 644 public/index.html","docker compose up -d --build",'git tag -a v3.1.9 -m "batch 31"',"scp dist/app.js live:/srv/app/","systemctl reload nginx","git pull --rebase origin main"],ST={bug:"Code scrolls up to the live site. Click every broken line before it gets there. Clicking a good line costs time.",sort:"Tickets fall. Send the lowest one to the right pile with keys 1 to 4, or click a pile, before it lands.",pixel:"An edge slides across the page. Press Space, or click, to stop it exactly on the dashed mockup. Four edges make a box.",ship:"Type each command exactly, before its bar runs out. Every wrong key costs time."},xT={bug:"broken lines are marked and the code scrolls slower.",sort:"every ticket is labelled with its pile and falls slower.",pixel:"edges slow down near the mockup and snap to it.",ship:"type one letter, then press Tab to finish the command."},rm={sort:"The shared inbox has not been sorted since March.",pixel:"The page does not match the approved mockup.",ship:"Nothing is live yet. Push it."},ki={helperChip:"Helper on",leave:"Back to desk (Esc)",start:"Start (Space)",continue:"Continue (Space)",perfect:"Perfect!",done:"Done!",perfectLine:"Not one slip.",liveSite:"LIVE SITE",shipHintHelped:"Helper: type one letter, then press Tab.",shipHint:"Capitals, spaces and symbols all count."},go={bugFine:"That line was fine. 5 minutes gone.",bugLive:"A bug went live. 10 minutes gone.",sortFloor:"A ticket hit the floor. 10 minutes gone.",sortWrong:"Wrong pile. 5 minutes gone.",shipTypo:"Typo. 2 minutes gone.",shipSlow:"Too slow. 10 minutes gone."};function MT(s){return`${s}: "That is not lined up." 5 minutes gone.`}function yT(s,e){return`Bugs fixed ${s} of ${e}`}function ET(s,e){return`Sorted ${s} of ${e}`}function bT(s,e){return`Edge ${s} of ${e}`}function TT(s,e){return`Command ${s} of ${e}`}function Vv(s,e){return`${s} · level ${e}`}function AT(s,e){return`${s} · ${e}`}function RT(s){return`${s} min lost`}function CT(s,e){return`${s} ${s===1?"slip":"slips"} · ${e} minutes lost`}function wT(s){return s!=="none"}function nx(s,e){return s[Math.floor(e()*s.length)]}function co(s,e,i){return s+Math.floor(i()*(e-s+1))}function Nl(s,e){const i=s.slice();for(let r=i.length-1;r>0;r--){const l=Math.floor(e()*(r+1));[i[r],i[l]]=[i[l],i[r]]}return i}function ys(s){return s.replace(/[&<>"]/g,e=>e==="&"?"&amp;":e==="<"?"&lt;":e===">"?"&gt;":"&quot;")}function fp(s){return s.code==="Space"||s.key==="Enter"}function NT(s,e,i,r){let l,f,d,h;if(i)l=i.map(([m,p])=>[m,p||null,1]),f=!0,d=ob,h=lb;else{const m=YE[s];d=m.scrollSpeed,h=m.bugsNeeded,l=Nl(pT[nx(mT,r)],r),f=!1}return e&&(d*=po.bugHuntScrollMultiplier),{pool:l,fixed:f,speed:d,need:h}}function DT(s,e,i,r,l){if(e)return s[1]!==null;const f=i<=cb?fb:db,d=i<hb?pb:mb;return s[2]<=f&&r>=d&&l()<ub}function LT({active:s,rng:e,hooks:i}){const r=s.helper!=="none",l=NT(s.level,r,s.lines,e);let f=l.pool;const d=s.brief??(l.fixed?"":nx(gT,e));let h=0,m=[],p=0,S=co(12,180,e),_=gb,v=null,E=!1;function T(x){if(!v||E||x.done)return;if(!x.bug){i.flash(x.el),i.slip(go.bugFine,sb);return}x.done=!0,x.el.classList.remove("hint"),x.el.classList.add("fixed");const M=x.el.querySelector("code");M&&(M.textContent=x.good),h++,i.progress(),h>=l.need&&(E=!0,i.finish())}function D(){if(!v)return;p>=f.length&&(p=0,l.fixed||(f=Nl(f,e)));const x=f[p++],M=DT(x,l.fixed,s.level,_,e);_=M?0:_+1;const w=document.createElement("button");w.className="b-line"+(M&&r?" hint":""),w.innerHTML=`<i>${S++}</i><code>${ys(M?x[1]??x[0]:x[0])}</code>`,w.style.transform=`translateY(${Ts}px)`;const O={el:w,y:Ts,bug:M,good:x[0],done:!1};w.addEventListener("pointerdown",L=>{L.preventDefault(),L.stopPropagation(),T(O)}),v.appendChild(w),m.push(O)}return{brief:d,progressText:()=>yT(h,l.need),start(x){v=x,v.innerHTML=`<div class="b-live">${ki.liveSite}</div>`},frame(x){if(!v||E)return;const M=m[m.length-1];(!M||M.y<=Ts-_b)&&D();for(const w of m)w.y-=l.speed*x,w.el.style.transform=`translateY(${w.y}px)`;for(;m.length>0&&m[0].y<vb;){const w=m.shift();w.el.remove(),w.bug&&!w.done&&i.slip(go.bugLive,rb)}},key(){},pointer(){},destroy(){for(const x of m)x.el.remove();m=[],v&&(v.innerHTML=""),v=null,E=!0}}}const UT=["l","r","t","b"];function kv(s){return s==="l"||s==="r"}function OT(s,e){return WS[s].tolerance*(e?po.pixelMatchToleranceMultiplier:1)}function PT(s,e,i){return Math.abs(s-e)<=i}function IT(s,e,i,r){return r&&Math.abs(e-i)<po.pixelMatchSlowZonePixels?s*po.pixelMatchSlowZoneMultiplier:s}function Xv(){return{l:Hc,r:zc-Hc,t:Gc,b:Ts-Gc}}function BT(s,e){switch(s){case"l":return[Hc,zc-Db];case"r":return[e.l+Fv,zc-Hc];case"t":return[Gc,Ts-Lb];case"b":return[e.t+Fv,Ts-Gc]}}function FT(s,e){return Array.from({length:s},()=>{const i=co(Rb,Cb,e),r=co(wb,Nb,e),l=co(Iv,zc-Iv-i,e),f=co(Bv,Ts-Bv-r,e);return{l,r:l+i,t:f,b:f+r}})}function Wv(s){return`left:${s.l}px;top:${s.t}px;width:${s.r-s.l}px;height:${s.b-s.t}px`}function zT({active:s,rng:e,hooks:i}){const r=s.helper!=="none",l=WS[s.level],f=OT(s.level,r),d=FT(l.boxes,e);let h=0,m=0,p="l",S=Xv(),_=0,v=0,E=0,T=1,D=0,x=null,M=null,w=null,O=!1;function L(){p=UT[m],m===0&&(S=Xv()),[_,v]=BT(p,S),E=p==="l"||p==="t"?_:v,T=E===_?1:-1,D=l.edgeSpeed*(zv+e()*(Ub-zv))}function B(){!M||!w||(M.style.cssText=Wv(S),w.style.cssText=kv(p)?`left:${E-3}px;top:0;width:6px;height:100%`:`top:${E-3}px;left:0;height:6px;width:100%`)}function P(){if(!x)return;const b=d[h][p],W=d.map((Y,J)=>`<div class="p-ghost ${J<h?"done":J===h?"now":""}" style="${Wv(Y)}"></div>`).join(""),k=r?`<div class="p-guide" style="${kv(p)?`left:${b-2}px;top:0;width:4px;height:100%`:`top:${b-2}px;left:0;height:4px;width:100%`}"></div>`:"";x.innerHTML=`${W}${k}<div class="p-box"></div><div class="p-edge"></div>`,M=x.querySelector(".p-box"),w=x.querySelector(".p-edge"),B()}function y(){var W;if(!x||O)return;const b=d[h][p];if(!PT(E,b,f)){i.flash(w),i.slip(MT(s.client),Ab);return}if(S[p]=b,m++,m===4&&(m=0,h++,h>=d.length)){h--,m=3,(W=x.querySelector(".p-ghost.now"))==null||W.setAttribute("class","p-ghost done"),M==null||M.remove(),w==null||w.remove(),M=null,w=null,O=!0,i.finish();return}L(),P(),i.progress()}return L(),{brief:s.brief??rm.pixel,progressText:()=>bT(h*4+m+1,d.length*4),start(b){x=b,P()},frame(b){if(!x||O)return;const W=d[h][p];E+=T*IT(D,E,W,r)*b,E>v&&(E=v,T=-1),E<_&&(E=_,T=1),S[p]=E,B()},key(b){(fp(b)||b.key==="Tab")&&b.preventDefault(),!b.repeat&&fp(b)&&y()},pointer(){y()},destroy(){x&&(x.innerHTML=""),x=null,M=null,w=null,O=!0}}}function HT(s,e){return qS[s].secondsPerCharacter*(e?po.shipItSecondsPerCharacterMultiplier:1)}function GT(s,e,i){return Math.max(Ib,s.length*e*i)}function VT(s,e,i){return i===s[e]}function kT(s,e){return s&&e>=Fb}function XT(s,e){return Nl(vT,e).slice(0,s)}function WT({active:s,rng:e,hooks:i}){const r=s.helper!=="none",l=qS[s.level],f=HT(s.level,r),d=XT(l.commands,e);let h=0,m=1,p=[],S=0,_=0,v=0,E=null,T=null,D=!1;function x(){S=GT(d[h]??"",f,m),_=S,v=0}function M(){if(!E)return;const O=d[h]??"";E.innerHTML=`<div class="t-term"><div class="t-log">${p.map(L=>`<div>$ ${ys(L)}<br>ok</div>`).join("")}</div>
        <div class="t-cur">$ <span class="t-done">${ys(O.slice(0,v))}</span><span class="t-next">${ys(O[v]??" ")}</span><span class="t-rest">${ys(O.slice(v+1))}</span></div>
        <div class="t-bar"><i style="width:${_/S*100}%"></i></div>
        <p class="t-hint">${r?ki.shipHintHelped:ki.shipHint}</p></div>`,T=E.querySelector(".t-bar i")}function w(){if(p.push(d[h]??""),h++,m=1,h>=d.length){v=0,M(),D=!0,i.finish();return}x(),M(),i.progress()}return x(),{brief:s.brief??rm.ship,progressText:()=>TT(Math.min(h+1,d.length),d.length),start(O){E=O,M()},frame(O){!E||D||(_-=O,T&&(T.style.width=`${Math.max(0,_/S*100)}%`),!(_>0)&&(m*=Bb,i.slip(go.shipSlow,Pb),x(),M()))},key(O){if(!E||D)return;const L=d[h]??"";if(O.key==="Tab"){O.preventDefault(),kT(r,v)&&(v=L.length,w());return}if(!(O.key.length!==1||O.repeat)){if(O.preventDefault(),!VT(L,v,O.key)){i.flash(E.querySelector(".t-next")),i.slip(go.shipTypo,Ob);return}v++,v>=L.length?w():M()}},pointer(){},destroy(){E&&(E.innerHTML=""),E=null,T=null,p=[],D=!0}}}function qT(s,e){const i=ZE[s],r=e?po.ticketSortSpeedMultiplier:1;return{speed:Mb/i.fallSeconds*r,gap:i.gapSeconds/r,need:i.ticketsNeeded}}function YT(s,e){return s===e}function ZT(s){return s>Ts-yb}function KT(s){return/^[1-4]$/.test(s)?Number(s)-1:null}function jT({active:s,rng:e,hooks:i}){const r=s.helper!=="none",l=qT(s.level,r);let f=0,d=[],h=l.gap,m=Nl(_T,e),p=0,S=null,_=!1;function v(){return S?Array.from(S.querySelectorAll(".s-pile")):[]}function E(T){const D=d[0];if(!(!S||_||!D)){if(!YT(D.pile,T)){i.flash(D.el),i.slip(go.sortWrong,Sb);return}d.shift(),D.el.remove(),f++,i.progress(),f>=l.need&&(_=!0,i.finish())}}return{brief:s.brief??rm.sort,progressText:()=>ET(f,l.need),start(T){S=T,S.innerHTML=`<div class="s-piles">${Gv.map((D,x)=>`<button class="s-pile" data-pile="${x}"><kbd>${x+1}</kbd>${ys(D)}</button>`).join("")}</div>`},frame(T){if(!S||_)return;if(h+=T,h>=l.gap){h=0,p>=m.length&&(p=0,m=Nl(m,e));const x=m[p++],M=document.createElement("div");M.className="s-card",M.style.left=`${co(bb,Tb,e)}px`,M.innerHTML=ys(x[0])+(r?`<span class="s-tag">${ys(Gv[x[1]]??"")}</span>`:""),S.appendChild(M),d.push({el:M,y:Eb,pile:x[1]})}if(d.forEach((x,M)=>{x.y+=l.speed*T,x.el.style.transform=`translateY(${x.y}px)`,x.el.classList.toggle("on",M===0)}),r){const x=d[0];v().forEach((M,w)=>M.classList.toggle("glow",!!x&&x.pile===w))}const D=d[0];D&&ZT(D.y)&&(d.shift(),D.el.remove(),i.slip(go.sortFloor,xb))},key(T){if((T.key==="Enter"||T.code==="Space"||T.key==="Tab")&&T.preventDefault(),T.repeat)return;const D=KT(T.key);D!==null&&E(D)},pointer(T){const D=T==null?void 0:T.closest("[data-pile]");D&&E(Number(D.dataset.pile))},destroy(){for(const T of d)T.el.remove();d=[],S&&(S.innerHTML=""),S=null,_=!0}}}function QT(s){switch(s.active.type){case"bug":return LT(s);case"sort":return jT(s);case"pixel":return zT(s);case"ship":return WT(s)}}function JT(){const s=kt(e=>e.active);return s?z.jsx(tA,{active:s},s.run):null}function $T(s){s&&(s.classList.remove("flash"),s.offsetWidth,s.classList.add("flash"))}function tA({active:s}){const e=kt(J=>J.minute),[i,r]=Jt.useState("intro"),[l,f]=Jt.useState(""),[d,h]=Jt.useState(""),[m,p]=Jt.useState(null),[S,_]=Jt.useState(0),[v,E]=Jt.useState(0),T=Jt.useRef(s),D=Jt.useRef(null),x=Jt.useRef(null),M=Jt.useRef("intro"),w=Jt.useRef(0),O=Jt.useRef(!1),L=Jt.useRef(0),B=Jt.useRef(0),P=Jt.useRef(()=>{}),y=Jt.useRef(()=>{});Jt.useLayoutEffect(()=>{const J=D.current;if(!J)return;const ht=T.current;M.current="intro",w.current=0,O.current=!1,L.current=0,B.current=0,r("intro"),p(null),_(0),E(0),document.activeElement instanceof HTMLElement&&document.activeElement.blur();let X=0;const et=QT({active:ht,rng:Math.random,hooks:{slip(ot,Mt){L.current++,B.current+=Mt,E(L.current),_(B.current),p({n:++X,text:ot}),J.classList.remove("shake"),J.offsetWidth,J.classList.add("shake"),kt.getState().slip(Mt)},progress(){h(et.progressText())},finish(){M.current="done",w.current=performance.now(),r("done"),h(et.progressText())},flash:$T}});x.current=et,f(et.brief),h(et.progressText()),P.current=()=>{M.current==="intro"&&(M.current="play",r("play"),et.start(J),h(et.progressText()))},y.current=()=>{M.current!=="done"||O.current||performance.now()-w.current<ib||(O.current=!0,kt.getState().completeGame(L.current===0))};let Z=0,V=null;const ct=ot=>{const Mt=V===null?0:Math.min(ab,(ot-V)/1e3);V=ot,M.current==="play"&&et.frame(Mt),Z=requestAnimationFrame(ct)};Z=requestAnimationFrame(ct);const at=ot=>{if(ot.stopPropagation(),ot.key==="Escape"){ot.preventDefault(),kt.getState().quitGame();return}if(M.current!=="play"){if(fp(ot)){if(ot.preventDefault(),ot.repeat)return;M.current==="intro"?P.current():y.current()}return}et.key(ot)};return window.addEventListener("keydown",at,!0),()=>{cancelAnimationFrame(Z),window.removeEventListener("keydown",at,!0),et.destroy(),x.current=null,P.current=()=>{},y.current=()=>{},J.classList.remove("shake")}},[]);const b=J=>{var X;if(M.current!=="play")return;const ht=J.target instanceof Element?J.target:null;(X=x.current)==null||X.pointer(ht)},W=wT(s.helper),k=Fl[s.type],Y=v===0;return z.jsxs("div",{className:"arena","data-g":s.type,children:[z.jsxs("div",{className:"a-hud",children:[z.jsx("span",{className:"chip",children:Vv(k,s.level)}),z.jsx("span",{children:AT(s.title,s.client)}),z.jsx("span",{className:"a-prog",children:d}),z.jsx("span",{className:m?"a-msg pop":"a-msg",children:(m==null?void 0:m.text)??""},(m==null?void 0:m.n)??0),z.jsx("span",{className:"a-sp"}),W&&z.jsx("span",{className:"chip a-help",children:ki.helperChip}),z.jsx("span",{children:S>0?RT(S):""}),z.jsx("span",{children:Il(e)}),z.jsx("button",{type:"button",className:"pill",onClick:()=>kt.getState().quitGame(),children:ki.leave})]}),z.jsx("div",{ref:D,className:"a-field",onPointerDown:b}),i==="intro"&&z.jsx("div",{className:"a-card",children:z.jsxs("div",{className:"a-cardin",children:[z.jsx("p",{children:z.jsx("span",{className:"chip",children:Vv(k,s.level)})}),z.jsx("h2",{children:s.title}),l&&z.jsx("p",{className:"brief",children:l}),z.jsx("p",{children:ST[s.type]}),W&&z.jsxs("p",{children:[z.jsx("span",{className:"chip",style:{background:"var(--sun)"},children:ki.helperChip})," ",xT[s.type]]}),z.jsx("button",{type:"button",className:"go",onClick:()=>P.current(),children:ki.start})]})}),i==="done"&&z.jsx("div",{className:"a-card",children:z.jsxs("div",{className:"a-cardin",children:[z.jsx("h2",{children:Y?ki.perfect:ki.done}),z.jsx("p",{className:"brief",children:Y?ki.perfectLine:CT(v,S)}),z.jsx("p",{children:s.outcome}),z.jsx("button",{type:"button",className:"go",onClick:()=>y.current(),children:ki.continue})]})})]})}const eA="Sam",ne={appName:"Pane",start:{logoSmall:"FREELANCE",logoMain:"Developer Simulator",boss:"Be your own boss!",build:"Day 1 prototype",newGame:"New game",welcome:"Welcome to Pane",nameLabel:"What should we call you?",namePlaceholder:"Sam",nameNote:"Used for your account, mail and signature.",continue:"Continue"},menu:{day:(s,e)=>`Day ${s} · ${e}`,invoiced:s=>`$${s} invoiced`,stars:s=>`${s} stars`,level:s=>`Lv ${s}`},titles:{mail:"Mail",mailNew:s=>`Mail · ${s} new`,jobs:s=>`Jobs · ${s} open`,chat:s=>`Chat · ${s}`,notes:s=>`Notes · ${s}`,bank:"Bank",files:s=>`Files · ${s}`,shop:"Shop",voicemail:(s,e)=>`Voicemail · ${s} · ${e}`,notice:"Pane",work:"Work",job:(s,e)=>`${s} · ${e}`},dock:{mail:"Mail",jobs:"Jobs",chat:"Chat",notes:"Notes",bank:"Bank",shop:"Shop",lean:"Lean back"},mail:{empty:"Pick a message."},notes:{label:"Notes"},jobs:{none:"None waiting.",paperwork:"Paperwork",paperworkNote:"unpaid",locked:s=>`unlocks at level ${s}`,top:"level 5 · top level",progress:(s,e)=>`level ${s} · ${e} more to level ${s+1}`,pay:s=>`$${s}`},work:{empty:"Pick a job from the Jobs list."},chat:{empty:"No messages today."},voicemail:{notPlayed:"Transcribed. Not played.",played:"Transcribed. Played.",play:"Play",cost:s=>`Takes ${s} minutes.`},tip:{ok:"Got it"},end:{heading:"End of the prototype",body:"Day 2 is not built yet.",again:"Play again"},dev:{speed:"speed",helper:s=>`helper: ${s?"on":"off"}`,levelUp:"level up",jump:"to 23:30"}},nA=[1,4,12],iA="23:30";function aA(){const s=kt(l=>l.dayCard),[e,i]=Jt.useState(!1),r=Jt.useRef(null);return Jt.useEffect(()=>{var l;(l=r.current)==null||l.focus()},[s,e]),s?z.jsx("div",{className:"over",children:z.jsx("div",{className:"card",role:"dialog","aria-modal":"true",children:e?z.jsxs(z.Fragment,{children:[z.jsx("h2",{children:ne.end.heading}),z.jsx("p",{children:ne.end.body}),z.jsx("button",{className:"go",ref:r,onClick:()=>window.location.reload(),children:ne.end.again})]}):z.jsxs(z.Fragment,{children:[z.jsx("h2",{children:s.title}),s.rows.map(l=>z.jsxs("div",{className:"kv",children:[z.jsx("span",{children:l.label}),z.jsx("b",{children:l.value})]},l.label)),z.jsx("p",{className:"closing",children:s.closing}),z.jsx("button",{className:"go",ref:r,onClick:()=>i(!0),children:s.button})]})})}):null}function sA(){const s=kt(p=>{var S;return(S=p.script)==null?void 0:S.bank}),e=kt(p=>p.done),i=kt(p=>p.jobs),r=kt(p=>p.invoiced),l=kt(p=>p.level),f=kt(p=>p.bestCombo),d=kt(p=>p.personalMinutes),h=kt(p=>p.stickers),m=Jt.useMemo(()=>s?YS(s.rows,{done:e,jobs:i,invoiced:r,level:l,bestCombo:f,personalMinutes:d,stickers:h}):[],[s,e,i,r,l,f,d,h]);return s?z.jsxs(z.Fragment,{children:[m.map(p=>z.jsxs("div",{className:"kv",children:[z.jsx("span",{children:p.label}),z.jsx("span",{children:p.value})]},p.label)),z.jsx("p",{className:"dim note",children:s.note})]}):null}function rA(){const s=kt(l=>l.chat),e=kt(l=>l.chatPrompt),i=kt(l=>l.replyChat),r=Jt.useRef(null);return Jt.useEffect(()=>{var f;const l=(f=r.current)==null?void 0:f.closest(".window-body");l&&(l.scrollTop=l.scrollHeight)},[s,e]),z.jsxs(z.Fragment,{children:[z.jsxs("div",{className:"chatlog",children:[s.length===0&&z.jsx("span",{className:"dim",children:ne.chat.empty}),s.map((l,f)=>z.jsx("div",{className:`bubble${l.who==="me"?" me":""}`,children:l.text},f))]}),e&&z.jsxs(z.Fragment,{children:[z.jsx("div",{className:"options",children:e.replies.map(l=>z.jsx("button",{className:"option",onClick:()=>i(l.id),children:l.text},l.id))}),z.jsx("p",{className:"dim prompt-note",children:e.note})]}),z.jsx("div",{ref:r})]})}const oA=["mail","jobs","chat","notes","bank","shop"];function lA({badges:s,onToggle:e,onLean:i}){return z.jsxs("nav",{className:"dock",children:[oA.map(r=>{const l=s[r]??0;return z.jsxs("button",{className:"pill",onClick:()=>e(r),children:[ne.dock[r],l>0&&z.jsx("span",{className:"badge",children:l})]},r)}),z.jsx("button",{className:"pill",onPointerDown:()=>i(!0),onPointerUp:()=>i(!1),onPointerLeave:()=>i(!1),onPointerCancel:()=>i(!1),children:ne.dock.lean})]})}function uA(){const s=kt(e=>{var i;return(i=e.script)==null?void 0:i.files});return s?z.jsxs(z.Fragment,{children:[z.jsx("p",{className:"dim",children:s.summary}),s.items.map(e=>z.jsxs("div",{className:"kv",children:[z.jsx("span",{children:e.name}),z.jsx("span",{className:"dim",children:e.kind})]},e.name)),z.jsx("p",{className:"dim note",children:s.note})]}):null}function qv({job:s,locked:e}){var f;const i=kt(d=>d.skills),r=kt(d=>d.startJob),l=s.blocked?(f=s.rounds)==null?void 0:f.blocked.label:void 0;return z.jsxs("button",{className:`job-row${s.blocked?" blocked":""}${e?" locked":""}`,"aria-disabled":e||void 0,onClick:()=>r(s.id),children:[z.jsxs("span",{children:[s.title,z.jsxs("small",{children:[s.client,l?` · ${l}`:""]})]}),z.jsx("span",{className:"chip",children:ne.jobs.pay(nm(s,i))})]})}function cA(s,e,i){if(!Bl(s,e))return ne.jobs.locked(Kc[s]);const r=wl(i);return r>=5?ne.jobs.top:ne.jobs.progress(r,lp-i%lp)}function fA(){const s=kt(l=>l.jobs),e=kt(l=>l.skills),i=kt(l=>l.level),r=s.filter(l=>l.type==="paperwork");return z.jsxs("div",{children:[Cl.map(l=>{const f=s.filter(h=>h.type===l),d=!Bl(l,i);return z.jsxs("section",{children:[z.jsxs("h3",{className:"group",children:[z.jsx("span",{children:Fl[l]}),z.jsx("small",{children:cA(l,i,e[l])})]}),f.length===0?z.jsx("p",{className:"dim",children:ne.jobs.none}):f.map(h=>z.jsx(qv,{job:h,locked:d},h.id))]},l)}),r.length>0&&z.jsxs("section",{children:[z.jsxs("h3",{className:"group",children:[z.jsx("span",{children:ne.jobs.paperwork}),z.jsx("small",{children:ne.jobs.paperworkNote})]}),r.map(l=>z.jsx(qv,{job:l,locked:!1},l.id))]})]})}function dA(){const s=kt(f=>f.mails),e=kt(f=>f.openMail),[i,r]=Jt.useState(null),l=s.find(f=>f.id===i);return z.jsxs("div",{className:"mail",children:[z.jsx("div",{className:"mail-list",children:s.map(f=>z.jsxs("button",{className:`mail-row${f.unread?" unread":""}${f.id===i?" selected":""}`,onClick:()=>{r(f.id),e(f.id)},children:[f.from,z.jsxs("small",{children:[f.subject," · ",f.time]})]},f.id))}),z.jsx("div",{className:"mail-body",children:l?z.jsxs(z.Fragment,{children:[z.jsx("b",{children:l.subject}),z.jsxs("div",{className:"dim",children:[l.from," · ",l.time]}),z.jsx("div",{className:"mail-text",children:l.body})]}):z.jsx("span",{className:"dim",children:ne.mail.empty})})]})}function hA(){const s=kt(m=>{var p;return((p=m.script)==null?void 0:p.day)??0}),e=kt(m=>{var p;return((p=m.script)==null?void 0:p.weekday)??""}),i=kt(m=>m.invoiced),r=kt(m=>m.level),l=kt(m=>m.xp),f=kt(m=>m.playerName),d=kt(m=>Il(m.minute)),h=Math.round(zb(l,r)*100);return z.jsxs("header",{className:"menubar",children:[z.jsxs("div",{className:"menubar-group",children:[z.jsx("b",{children:ne.appName}),z.jsx("span",{children:ne.menu.day(s,e)})]}),z.jsxs("div",{className:"menubar-group",children:[z.jsx("span",{className:"chip",children:ne.menu.invoiced(i)}),z.jsx("span",{children:ne.menu.stars(0)}),z.jsxs("span",{children:[ne.menu.level(r),z.jsx("span",{className:"xp",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":h,children:z.jsx("i",{style:{width:`${h}%`}})})]}),z.jsx("span",{children:f}),z.jsx("span",{children:d})]})]})}function pA(){const s=kt(i=>i.notice),e=kt(i=>i.answerNotice);return s?z.jsxs(z.Fragment,{children:[z.jsx("p",{children:s.text}),s.options.map((i,r)=>z.jsx("button",{className:"pill notice-option",onClick:()=>e(r),children:i.label},`${r}-${i.label}`))]}):null}function mA(){const s=kt(r=>{var l;return((l=r.script)==null?void 0:l.notes.text)??""}),[e,i]=Jt.useState(s);return z.jsx("textarea",{className:"notes","aria-label":ne.notes.label,spellCheck:!1,value:e,onChange:r=>i(r.target.value)})}function gA(){const s=kt(e=>{var i;return(i=e.script)==null?void 0:i.shop});return s?z.jsxs(z.Fragment,{children:[z.jsx("p",{children:z.jsx("b",{children:s.headline})}),z.jsx("p",{className:"dim",children:s.note}),s.items.map(e=>z.jsxs("div",{className:`kv${s.open?"":" dim"}`,children:[z.jsx("span",{children:e.name}),z.jsxs("span",{children:["$",e.price]})]},e.name))]}):null}const _A=330;function vA(){const s=kt(v=>v.voicemail),e=kt(v=>v.playVoicemail),[i,r]=Jt.useState(!1),[l,f]=Jt.useState(!1),[d,h]=Jt.useState(-1),m=Jt.useRef(!1),p=s?s.transcript.split(" ").length:0;if(Jt.useEffect(()=>{if(!i)return;let v=0;const E=setInterval(()=>{if(v<p){h(v),v+=1;return}clearInterval(E),h(-1),r(!1),f(!0),m.current||(m.current=!0,e())},_A);return()=>clearInterval(E)},[i,p,e]),!s)return null;const S=s.played||l,_=s.transcript.split(" ");return z.jsxs(z.Fragment,{children:[z.jsx("p",{className:"vm",children:_.map((v,E)=>z.jsxs("span",{children:[z.jsx("span",{className:E===d?"on":void 0,children:v})," "]},E))}),z.jsx("p",{className:"dim",children:S?ne.voicemail.played:ne.voicemail.notPlayed}),z.jsx("button",{className:"pill",disabled:S||i,onClick:()=>r(!0),children:ne.voicemail.play})," ",z.jsx("span",{className:"dim",children:ne.voicemail.cost(s.minutes)})]})}function SA({job:s}){const e=kt(_=>_.submitPaperwork),i=s.form,r=Jt.useId(),[l,f]=Jt.useState({}),[d,h]=Jt.useState([]),[m,p]=Jt.useState("");if(!i)return null;const S=_=>{_.preventDefault();const v=e(s.id,l);h(v),p(v.length>0?i.wrongMessage:"")};return z.jsxs(z.Fragment,{children:[z.jsx("p",{className:"brief",children:i.intro}),z.jsx("div",{className:"quote",children:i.record}),z.jsxs("form",{className:"form",onSubmit:S,children:[i.fields.map(_=>z.jsxs("div",{className:"form-field",children:[z.jsx("label",{htmlFor:`${r}-${_.id}`,children:_.label}),z.jsx("input",{id:`${r}-${_.id}`,autoComplete:"off",className:d.includes(_.id)?"wrong":void 0,"aria-invalid":d.includes(_.id)||void 0,value:l[_.id]??"",onChange:v=>f(E=>({...E,[_.id]:v.target.value}))})]},_.id)),z.jsx("span",{}),z.jsx("button",{className:"go",type:"submit",children:i.sendLabel})]}),z.jsx("p",{className:"msg","aria-live":"polite",children:m})]})}function xA(){const s=kt(i=>i.workJobId),e=kt(i=>i.jobs.find(r=>r.id===s));if(!e)return z.jsx("p",{className:"dim",children:ne.work.empty});if(e.blocked&&e.rounds){const{status:i,quote:r,note:l}=e.rounds.blocked;return z.jsxs(z.Fragment,{children:[z.jsx("p",{className:"brief",children:i}),z.jsx("div",{className:"quote",children:r}),z.jsx("p",{className:"dim",children:l})]})}return e.form?z.jsx(SA,{job:e},e.id):z.jsx("p",{className:"dim",children:ne.work.empty})}function MA({title:s,color:e,x:i,y:r,width:l,height:f,z:d,hidden:h=!1,closable:m=!0,onFocus:p,onClose:S,children:_}){const[v,E]=Jt.useState({x:i,y:r}),T=Jt.useRef(null),D=Jt.useRef(null),x=w=>{w.target.closest(".window-close")||(T.current={pointerX:w.clientX,pointerY:w.clientY,left:v.x,top:v.y},w.currentTarget.setPointerCapture(w.pointerId))},M=w=>{const O=T.current,L=D.current;if(!O||!L)return;const B=L.getBoundingClientRect().width/L.offsetWidth;E({x:Math.max(-l+80,O.left+(w.clientX-O.pointerX)/B),y:Math.max(40,O.top+(w.clientY-O.pointerY)/B)})};return z.jsxs("section",{ref:D,className:"window",style:{left:v.x,top:v.y,width:l,height:f,zIndex:d,display:h?"none":void 0},onPointerDown:p,children:[z.jsxs("header",{className:"window-bar",style:{background:e},onPointerDown:x,onPointerMove:M,onPointerUp:()=>T.current=null,children:[z.jsx("span",{children:s}),m&&z.jsx("button",{className:"window-close","aria-label":`Close ${s}`,onClick:S,children:"×"})]}),z.jsx("div",{className:"window-body",children:_})]})}const yA=["mail","jobs","chat","notes","bank","files","shop","vm","sys","work"],EA={mail:{x:24,y:56,width:570,height:370,color:"var(--pink)"},jobs:{x:612,y:56,width:330,height:430,color:"var(--butter)"},chat:{x:960,y:56,width:296,height:290,color:"var(--mint)"},notes:{x:960,y:366,width:296,height:170,color:"var(--paper)"},bank:{x:612,y:506,width:330,height:220,color:"var(--lilac)"},files:{x:150,y:450,width:320,height:220,color:"var(--butter)"},shop:{x:440,y:190,width:400,height:330,color:"var(--mint)"},vm:{x:400,y:130,width:430,height:230,color:"var(--pink)"},sys:{x:400,y:260,width:480,height:180,color:"var(--lilac)"},work:{x:330,y:180,width:620,height:400,color:"var(--sun)"}},bA=["notes","chat","mail","jobs"],TA={mail:z.jsx(dA,{}),jobs:z.jsx(fA,{}),chat:z.jsx(rA,{}),notes:z.jsx(mA,{}),bank:z.jsx(sA,{}),files:z.jsx(uA,{}),shop:z.jsx(gA,{}),vm:z.jsx(vA,{}),sys:z.jsx(pA,{}),work:z.jsx(xA,{})},jr=(s,e)=>[...s.filter(i=>i!==e),e],Sl=(s,e)=>s.filter(i=>i!==e);function AA({onLean:s}){const[e,i]=Jt.useState([...bA]),r=b=>e.includes(b),l=kt(b=>b.script),f=kt(b=>b.mails.filter(W=>W.unread).length),d=kt(b=>b.jobs.length),h=kt(b=>b.chat.length),m=kt(b=>b.done),p=kt(b=>b.notice!==null),S=kt(b=>b.voicemail!==null),_=kt(b=>b.workJobId),v=kt(b=>b.closeWork),E=kt(b=>{const W=b.jobs.find(k=>k.id===b.workJobId);return W?ne.titles.job(W.title,W.client):ne.titles.work}),T=kt(b=>b.voicemail?ne.titles.voicemail(b.voicemail.from,b.voicemail.time):ne.titles.voicemail("","")),[D,x]=Jt.useState(0),M=r("chat");Jt.useEffect(()=>{M&&x(h)},[M,h]);const w=M?0:Math.max(0,h-D);Jt.useEffect(()=>{i(b=>p?jr(b,"sys"):Sl(b,"sys"))},[p]),Jt.useEffect(()=>{i(b=>S?jr(b,"vm"):Sl(b,"vm"))},[S]),Jt.useEffect(()=>{i(b=>_!==null?jr(b,"work"):Sl(b,"work"))},[_]);const O=Jt.useRef(m);Jt.useEffect(()=>{m>O.current&&i(b=>jr(b,"jobs")),O.current=m},[m]);const L=Jt.useCallback(b=>i(W=>W[W.length-1]===b?W:jr(W,b)),[]),B=b=>{b==="work"?v():i(W=>Sl(W,b))},P=b=>i(W=>W.includes(b)&&W[W.length-1]===b?Sl(W,b):jr(W,b)),y={mail:f>0?ne.titles.mailNew(f):ne.titles.mail,jobs:ne.titles.jobs(d),chat:ne.titles.chat((l==null?void 0:l.friend)??""),notes:ne.titles.notes((l==null?void 0:l.notes.file)??""),bank:ne.titles.bank,files:ne.titles.files((l==null?void 0:l.files.folder)??""),shop:ne.titles.shop,vm:T,sys:ne.titles.notice,work:E};return z.jsxs(z.Fragment,{children:[z.jsx(hA,{}),z.jsxs("button",{className:"icon",onClick:()=>P("files"),children:[z.jsx("i",{}),l==null?void 0:l.files.folder]}),yA.map(b=>{const W=EA[b];return z.jsx(MA,{title:y[b],color:W.color,x:W.x,y:W.y,width:W.width,height:W.height,z:10+e.indexOf(b),hidden:!r(b),closable:b!=="sys",onFocus:()=>L(b),onClose:()=>B(b),children:TA[b]},b)}),z.jsx(lA,{badges:{mail:f,jobs:d,chat:w},onToggle:P,onLean:s})]})}const zn=(s,e,i,r,l)=>({id:s,from:e,subject:i,time:r,body:l}),Ca=(s,e)=>({id:`job-${s}`,title:`Halloran #${s}`,client:"Ines",type:e}),jn=s=>XS(s);function RA(s){const e=[zn("m-brandt-seen","Brandt K.","did you see my email","08:51","?"),zn("m-ines-batch31","Ines O.","9 tickets (batch 31)","08:30",`Good morning ${s}.

Please find below tickets #311 to #319 for the listings site. Kindly action by close of business today.

1. #311: the enquiry form sends twice.
2. #312: the map pin is in the sea.
3. #313: "Sold" is spelled "Slod" on four listings.

Tickets 4 to 9 follow in the Jobs list.

Kind regards,
Ines`),zn("m-margo-banner","Margo D.","the websight banner","08:14",`Hello love, hope your well!! Could you pop a banner on the websight for the Easter boxes, I've put the words below. No rush at all but the boxes go on sale tomorow so maybe today if its not a bother.

Your a star.
Margo x`),zn("m-brandt-quick2","Brandt K.","re: quick one","07:40","Also phone number. And magic link. Same ticket."),zn("m-brandt-quick","Brandt K.","quick one","07:02",`${s}. Quick one. Users should be able to log in with their face. Hour of work, tops? Need it for the investor demo Thursday.

B`),zn("m-hostly","Hostly","Your usage is at 80%","06:00","dellsbakehouse.example is using 80% of its plan. Upgrade any time."),zn("m-devtools","DevTools Weekly","14 new frameworks this week","05:30","You are 9 issues behind. Catch up?"),zn("m-brandt-nvm","Brandt K.","nvm","Sun 23:12","nvm. actually no. call me tomorrow first thing"),zn("m-brandt-call","Brandt K.","call me","Sun 23:10","you up?"),zn("m-bank","Bank","Your statement is ready","Sun","Your balance is $212.07."),zn("m-ines-batch30","Ines O.","batch 30 closed","Fri",`Thank you ${s}. Batch 30 is now closed.

Kind regards,
Ines`),zn("m-margo-thanks","Margo D.","thankyou!!","Fri","The new photos look lovley. I will pay you end of the month like always hun x"),zn("m-namefort","Namefort","Renewal: dellsbakehouse","Thu","This domain renews in 21 days."),zn("m-pane","Pane","Welcome to Pane","Thu",`Hi ${s}! Pane keeps your mail, jobs and files in one happy place.`)],i=[{id:"job-dell-banner",title:"Dell's banner",client:"Margo",type:"bug",pay:40,brief:"Margo's Easter banner is in the page but it is not showing.",lines:[['<header class="top">'],['  <banner class="easter">','  <bannner class="easter">'],["    Easter boxes are here!"],["  </banner>"],["</header>"]]},Ca(311,"bug"),Ca(312,"bug"),Ca(313,"bug"),Ca(314,"bug"),{id:"job-loopwell-login",title:"Loopwell login",client:"Brandt",type:"bug",pay:0,rounds:{briefs:['Brandt: "Users should be able to log in with their face."','Brandt: "Also phone number. Same ticket."','Brandt: "And magic link. Make the button blue. No, purple."'],replies:[{id:"m-brandt-round1",from:"Brandt K.",subject:"re: quick one",body:"Good. Also phone number. Same ticket."},{id:"m-brandt-round2",from:"Brandt K.",subject:"re: quick one",body:"And magic link. Make the button blue. No, purple."},{id:"m-brandt-round3",from:"Brandt K.",subject:"re: quick one",body:"Hold on. Checking with my cofounder. Don't touch anything."}],resultLine:"Brandt has another idea.",blocked:{label:"waiting on Brandt",status:"Waiting on Brandt.",quote:"Hold on. Checking with my cofounder. Don't touch anything.",note:"This job stays open. It cannot be finished today."}}},Ca(315,"sort"),Ca(316,"sort"),Ca(317,"pixel"),Ca(318,"pixel"),Ca(319,"ship")],r=d=>({who:"Priya",text:d}),l=d=>({at:jn(d),spawn:1}),f=[{at:jn("09:00"),tip:"Tip: Jobs live in the Jobs list. Click one to start!"},l("10:10"),l("11:00"),{at:jn("11:15"),chat:r("alive?"),prompt:{replies:[{id:"barely",text:"barely",answer:r("figured. friday then. i'll bring food")},{id:"swamped",text:"swamped. friday?",answer:r("friday. don't cancel")}],minutes:40,note:"Replying takes 40 minutes. You can leave it.",why:"You talked to Priya.",flag:"repliedChat"},tip:"Tip: Chats are fun, but jobs pay the rent!"},l("11:50"),{at:jn("12:00"),mail:zn("m-landlord","Landlord","rent reminder: Fri","12:00","Reminder: rent of $1,450.00 is due this Friday. Thanks.")},l("12:40"),{at:jn("13:00"),tip:"Tip: Stretch! Hold Space to lean back."},l("13:30"),{at:jn("14:00"),notice:{text:"Shared folder kiosk-2019 hasn't been opened in 14 months. Keep or remove?",options:[{label:"Keep"},{label:"Remove",then:{text:"Can't remove. Tomasz W. is still a member.",options:[{label:"OK"}]}}]}},l("14:20"),{at:jn("15:00"),unless:"repliedChat",chat:r("ok. busy. got it")},l("15:10"),{at:jn("15:30"),job:{id:"job-loopwell-invoice",title:"Loopwell invoice",client:"Brandt",type:"paperwork",pay:0,zero:"It was already sent 47 days ago.",form:{intro:"Loopwell still has not paid. Fill in the invoice and send it again.",record:`From your records:
Invoice 0047 · Loopwell Inc · Onboarding rebuild
Amount due: $3,200.00 · 47 days overdue`,fields:[{id:"number",label:"Invoice number",accept:"^#?0*47$"},{id:"client",label:"Client",accept:"loopwell"},{id:"amount",label:"Amount ($)",accept:"^\\$?\\s*3,?200(\\.0+)?$"}],sendLabel:"Send again",wrongMessage:"Check the marked fields against your records.",followUp:{afterMinutes:40,mail:{id:"m-brandt-invoice",from:"Brandt K.",subject:"re: invoice 0047",body:"Yep, on my list. Cash is tight till the round closes, you get it. Now, the login."}}}}},{at:jn("16:00"),mail:zn("m-ines-reopened","Ines O.","batch 30 reopened","16:00",`Dear ${s},

The client has reopened #307 from batch 30. Kindly action today.

Kind regards,
Ines`),job:{id:"job-batch30",title:"Batch 30 reopened",client:"Ines",type:"bug",pay:0,zero:"Batch 30 was already paid for."}},l("16:40"),{at:jn("17:00"),mail:zn("m-margo-tiny","Margo D.","one more tiny thing","17:00","The banner looks lovley thankyou!! One more tiny thing and then I promise I'll leave you alone, the websight says we shut at 5 in the morning. Bill noticed. No rush x"),job:{id:"job-dell-hours",title:"Dell's opening hours",client:"Margo",type:"bug",pay:40,brief:"The websight says the shop shuts at five in the morning.",lines:[["<h3>Opening hours</h3>"],["<p>Mon to Sat: 7am to 5pm</p>","<p>Mon to Sat: 7am to 5am</p>"],["<p>Sunday: closed</p>"]]}},l("17:30"),l("18:20"),{at:jn("19:12"),voicemail:{from:"Mum",time:"19:12",transcript:"Sunday, one o'clock. You don't have to bring anything. Just come.",missed:"Missed call: Mum. You were in a job.",ringMinutes:25,minutes:40,why:"You listened to Mum's message."},tip:"Tip: Personal stuff can wait. Jobs first!"},l("19:40"),l("20:30"),{at:jn("21:00"),unless:"repliedChat",chat:r("eat something")},l("21:20"),l("22:10"),{at:jn("23:00"),spawn:1,tip:"Tip: Feeling swamped? Helpers unlock tomorrow!"}];return{day:1,title:"Day 1",weekday:"Monday",startMinute:jn("09:00"),endMinute:jn("23:48"),realSeconds:780,helper:"none",inbox:e,jobs:i,events:f,spawner:{titlePrefix:"Halloran #",client:"Ines",firstNumber:320,floor:5,onFirstClose:2},unlocks:{sort:{jobs:2,mail:{id:"m-unlock-sort",from:"Ines O.",subject:"shared inbox",body:`Dear ${s},

The shared inbox for the listings site has not been sorted since March. Kindly sort it.

Kind regards,
Ines`}},pixel:{jobs:2,mail:{id:"m-unlock-pixel",from:"Ines O.",subject:"layout does not match",body:`Dear ${s},

Several pages do not match the approved mockups. Kindly line them up.

Kind regards,
Ines`}},ship:{jobs:2,mail:{id:"m-unlock-ship",from:"Brandt K.",subject:"why is none of this live",body:`Push it. All of it. Today.

B`}}},friend:"Priya",notes:{file:"week.txt",text:"if brandt doesn't pay by friday i lose the flat. haven't told anyone."},files:{folder:"kiosk-2019",summary:"Shared with Tomasz W. · last opened 14 months ago",items:[{name:"reset_kiosk.sh",kind:"script"},{name:"notes_2019.txt",kind:"text"},{name:"Archive/",kind:"folder"}],note:"reset_kiosk.sh wipes a machine back to factory state."},bank:{rows:[{label:"Balance",text:"$212.07"},{label:"Rent due Fri",text:"$1,450.00"},{label:"Loopwell owes",text:"$3,200.00"},{label:"Invoiced today, unpaid",stat:"invoiced",suffix:".00"}],note:"Invoice 0047 is 47 days late. Clients pay at the end of the month."},shop:{open:!1,headline:"Opens on your first payday.",note:"Clients pay at the end of the month. Invoiced money cannot be spent.",items:[{name:"Second monitor · see two jobs at once",price:180},{name:"Good chair · mistakes cost less time",price:240},{name:"Coffee machine · slower timers",price:90},{name:"Course · a new job type",price:120},{name:"Savings pot · interest every day",price:500}]},dayCard:{title:"Day 1 complete!",rows:[{label:"Jobs done",stat:"done"},{label:"Jobs left",stat:"left"},{label:"Invoiced today",stat:"invoiced"},{label:"In the bank",text:"$212.07"},{label:"Level",stat:"level"},{label:"Job types unlocked",stat:"unlocked"},{label:"Best combo",stat:"bestCombo"},{label:"Time on personal stuff",stat:"personal"},{label:"Stickers",stat:"stickers"},{label:"Rating",text:"2 stars of 5"},{label:"Helper",text:"Locked. Unlocks on day 2."}],closing:"Good start! Try to clear the queue tomorrow.",button:"Sleep"},room:{}}}function CA(){const s=kt(m=>m.loadDay),[e,i]=Jt.useState(!1),[r,l]=Jt.useState(""),f=Jt.useRef(null),d=Jt.useRef(null);Jt.useEffect(()=>{var m;(m=e?d.current:f.current)==null||m.focus()},[e]);const h=m=>{m.preventDefault();const p=r.trim()||eA;s(RA(p),p)};return z.jsx("div",{className:"over sky",children:z.jsx("div",{className:"card",role:"dialog","aria-modal":"true",children:e?z.jsxs("form",{onSubmit:h,children:[z.jsx("h2",{children:ne.start.welcome}),z.jsx("label",{htmlFor:"name-in",children:ne.start.nameLabel}),z.jsx("input",{id:"name-in",ref:d,maxLength:16,autoComplete:"off",placeholder:ne.start.namePlaceholder,value:r,onChange:m=>l(m.target.value)}),z.jsx("p",{className:"dim",children:ne.start.nameNote}),z.jsx("button",{className:"go",type:"submit",children:ne.start.continue})]}):z.jsxs("div",{children:[z.jsxs("h1",{className:"logo",children:[z.jsx("small",{children:ne.start.logoSmall}),ne.start.logoMain]}),z.jsx("div",{className:"boss",children:ne.start.boss}),z.jsx("p",{className:"dim",children:ne.start.build}),z.jsx("button",{className:"go",ref:f,onClick:()=>i(!0),children:ne.start.newGame})]})})})}function wA(){const s=kt(r=>r.tip),e=kt(r=>r.active!==null),i=kt(r=>r.dismissTip);return s===null||e?null:z.jsxs("div",{className:"tip",children:[z.jsx("p",{children:s}),z.jsx("button",{className:"pill",onClick:i,children:ne.tip.ok})]})}const NA=3200,DA=4200;function LA({toast:s}){const e=kt(f=>f.dismissToast),{id:i,kind:r}=s;Jt.useEffect(()=>{const f=setTimeout(()=>e(i),r==="sticker"?DA:NA);return()=>clearTimeout(f)},[i,r,e]);const l=r==="good"?" good":r==="sticker"?" sticker":"";return z.jsx("div",{className:`toast${l}`,children:s.text})}function UA(){const s=kt(e=>e.toasts);return z.jsx("div",{className:"toasts","aria-live":"polite",children:s.map(e=>z.jsx(LA,{toast:e},e.id))})}function OA({onLean:s}){const e=kt(i=>i.script!==null);return z.jsxs("div",{className:"desktop",children:[z.jsx("div",{className:"hill hill-1"}),z.jsx("div",{className:"hill hill-2"}),z.jsx("div",{className:"hill hill-3"}),e&&z.jsx(AA,{onLean:s}),z.jsx(wA,{}),z.jsx(UA,{}),e?z.jsx(aA,{}):z.jsx(CA,{}),z.jsx(JT,{})]})}function PA(){const s=kt(h=>h.speed),e=kt(h=>h.helper!=="none"),i=kt(h=>h.setSpeed),r=kt(h=>h.setHelper),l=kt(h=>h.devLevelUp),f=kt(h=>h.devJumpTo),d=h=>m=>{h(),m.currentTarget.blur()};return z.jsxs("div",{className:"dev",children:[ne.dev.speed,nA.map(h=>z.jsxs("button",{className:s===h?"on":void 0,onClick:d(()=>i(h)),children:[h,"x"]},h)),z.jsx("button",{className:e?"on":void 0,onClick:d(()=>r(e?"none":"assist")),children:ne.dev.helper(e)}),z.jsx("button",{onClick:d(l),children:ne.dev.levelUp}),z.jsx("button",{onClick:d(()=>f(XS(iA))),children:ne.dev.jump})]})}const Yv=s=>s instanceof HTMLElement&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.isContentEditable);function IA(s){Jt.useEffect(()=>{const e=l=>{if(l.code!=="Space"||Yv(l.target))return;const{active:f,running:d}=kt.getState();f||!d||(l.preventDefault(),s(!0))},i=l=>{l.code!=="Space"||Yv(l.target)||kt.getState().active||(l.preventDefault(),s(!1))},r=()=>s(!1);return window.addEventListener("keydown",e),window.addEventListener("keyup",i),window.addEventListener("blur",r),()=>{window.removeEventListener("keydown",e),window.removeEventListener("keyup",i),window.removeEventListener("blur",r)}},[s])}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const om="187",BA=0,Zv=1,FA=2,Lc=1,zA=2,Tl=3,er=0,ri=1,Oa=2,fo=0,Rl=1,Kv=2,jv=3,Qv=4,HA=5,uo=100,GA=101,VA=102,kA=103,XA=104,WA=200,qA=201,YA=202,ZA=203,ix=204,ax=205,KA=206,jA=207,QA=208,JA=209,$A=210,t1=211,e1=212,n1=213,i1=214,dp=0,hp=1,pp=2,Dl=3,mp=4,gp=5,_p=6,vp=7,sx=0,a1=1,s1=2,Ia=0,rx=1,ox=2,lx=3,ux=4,cx=5,fx=6,dx=7,hx=300,_o=301,Ll=302,Lh=303,Uh=304,Sp=1e3,Pa=1001,xp=1002,Hn=1003,r1=1004,uc=1005,si=1006,Oh=1007,Es=1008,vi=1009,px=1010,mx=1011,Ul=1012,lm=1013,fa=1014,la=1015,da=1016,um=1017,cm=1018,vo=1020,gx=35902,_x=35899,vx=1021,Sx=1022,ua=1023,As=1026,bs=1027,xx=1028,fm=1029,nr=1030,dm=1031,hm=1033,Uc=33776,Oc=33777,Pc=33778,Ic=33779,Mp=35840,yp=35841,Ep=35842,bp=35843,Tp=36196,Ap=37492,Rp=37496,Cp=37488,wp=37489,Vc=37490,Np=37491,Dp=37808,Lp=37809,Up=37810,Op=37811,Pp=37812,Ip=37813,Bp=37814,Fp=37815,zp=37816,Hp=37817,Gp=37818,Vp=37819,kp=37820,Xp=37821,Wp=36492,qp=36494,Yp=36495,Zp=36283,Kp=36284,kc=36285,jp=36286,o1=3200,Qp=0,l1=1,Ms="",Di="srgb",Xc="srgb-linear",Wc="linear",qe="srgb",Ph=7680,u1=519,c1=512,f1=513,d1=514,Mx=515,h1=516,p1=517,yx=518,Ex=519,m1=35044,Jv="300 es",qi=2e3,Ol=2001;function g1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function qc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _1(){const s=qc("canvas");return s.style.display="block",s}const $v={};function tS(...s){const e="THREE."+s.shift();console.log(e,...s)}function bx(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=s[1];i&&i.isStackTrace?s[0]+=" "+i.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function fe(...s){s=bx(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...s)}}function Fe(...s){s=bx(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...s)}}function Bc(...s){const e=s.join(" ");e in $v||($v[e]=!0,fe(...s))}function v1(s,e,i){return new Promise(function(r,l){function f(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const S1={[dp]:dp,[pp]:_p,[mp]:mp,[Dl]:gp,[hp]:hp,[_p]:pp,[vp]:vp,[gp]:Dl};class ar{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ih=Math.PI/180,Jp=180/Math.PI;function zl(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[i&63|128]+kn[i>>8&255]+"-"+kn[i>>16&255]+kn[i>>24&255]+kn[r&255]+kn[r>>8&255]+kn[r>>16&255]+kn[r>>24&255]).toLowerCase()}function we(s,e,i){return Math.max(e,Math.min(i,s))}function x1(s,e){return(s%e+e)%e}function Bh(s,e,i){return(1-i)*s+i*e}function M1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function pm(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function y1(s,e){if(e.constructor===Float32Array)return s;const i=pm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/i,-1)}function E1(s,e){if(e.constructor===Float32Array)return s;const i=pm(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*i)}const Sm=class Sm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(we(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(we(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*r-d*l+e.x,this.y=f*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sm.prototype.isVector2=!0;let Ue=Sm;class Mo{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,f,d,h){let m=r[l+0],p=r[l+1],S=r[l+2],_=r[l+3],v=f[d+0],E=f[d+1],T=f[d+2],D=f[d+3];if(_!==D||m!==v||p!==E||S!==T){let x=m*v+p*E+S*T+_*D;x<0&&(v=-v,E=-E,T=-T,D=-D,x=-x);let M=1-h;if(x<.9995){const w=Math.acos(x),O=Math.sin(w);M=Math.sin(M*w)/O,h=Math.sin(h*w)/O,m=m*M+v*h,p=p*M+E*h,S=S*M+T*h,_=_*M+D*h}else{m=m*M+v*h,p=p*M+E*h,S=S*M+T*h,_=_*M+D*h;const w=1/Math.sqrt(m*m+p*p+S*S+_*_);m*=w,p*=w,S*=w,_*=w}}e[i]=m,e[i+1]=p,e[i+2]=S,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,l,f,d){const h=r[l],m=r[l+1],p=r[l+2],S=r[l+3],_=f[d],v=f[d+1],E=f[d+2],T=f[d+3];return e[i]=h*T+S*_+m*E-p*v,e[i+1]=m*T+S*v+p*_-h*E,e[i+2]=p*T+S*E+h*v-m*_,e[i+3]=S*T-h*_-m*v-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,f=e._z,d=e._order,h=Math.cos,m=Math.sin,p=h(r/2),S=h(l/2),_=h(f/2),v=m(r/2),E=m(l/2),T=m(f/2);switch(d){case"XYZ":this._x=v*S*_+p*E*T,this._y=p*E*_-v*S*T,this._z=p*S*T+v*E*_,this._w=p*S*_-v*E*T;break;case"YXZ":this._x=v*S*_+p*E*T,this._y=p*E*_-v*S*T,this._z=p*S*T-v*E*_,this._w=p*S*_+v*E*T;break;case"ZXY":this._x=v*S*_-p*E*T,this._y=p*E*_+v*S*T,this._z=p*S*T+v*E*_,this._w=p*S*_-v*E*T;break;case"ZYX":this._x=v*S*_-p*E*T,this._y=p*E*_+v*S*T,this._z=p*S*T-v*E*_,this._w=p*S*_+v*E*T;break;case"YZX":this._x=v*S*_+p*E*T,this._y=p*E*_+v*S*T,this._z=p*S*T-v*E*_,this._w=p*S*_-v*E*T;break;case"XZY":this._x=v*S*_-p*E*T,this._y=p*E*_-v*S*T,this._z=p*S*T+v*E*_,this._w=p*S*_+v*E*T;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],f=i[8],d=i[1],h=i[5],m=i[9],p=i[2],S=i[6],_=i[10],v=r+h+_;if(v>0){const E=.5/Math.sqrt(v+1);this._w=.25/E,this._x=(S-m)*E,this._y=(f-p)*E,this._z=(d-l)*E}else if(r>h&&r>_){const E=2*Math.sqrt(1+r-h-_);this._w=(S-m)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(f+p)/E}else if(h>_){const E=2*Math.sqrt(1+h-r-_);this._w=(f-p)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(m+S)/E}else{const E=2*Math.sqrt(1+_-r-h);this._w=(d-l)/E,this._x=(f+p)/E,this._y=(m+S)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(we(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,f=e._z,d=e._w,h=i._x,m=i._y,p=i._z,S=i._w;return this._x=r*S+d*h+l*p-f*m,this._y=l*S+d*m+f*h-r*p,this._z=f*S+d*p+r*m-l*h,this._w=d*S-r*h-l*m-f*p,this._onChangeCallback(),this}slerp(e,i){let r=e._x,l=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(r=-r,l=-l,f=-f,d=-d,h=-h);let m=1-i;if(h<.9995){const p=Math.acos(h),S=Math.sin(p);m=Math.sin(m*p)/S,i=Math.sin(i*p)/S,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+f*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const xm=class xm{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(eS.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(eS.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*l,this.y=f[1]*i+f[4]*r+f[7]*l,this.z=f[2]*i+f[5]*r+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=e.elements,d=1/(f[3]*i+f[7]*r+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*r+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*r+f[10]*l+f[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,f=e.x,d=e.y,h=e.z,m=e.w,p=2*(d*l-h*r),S=2*(h*i-f*l),_=2*(f*r-d*i);return this.x=i+m*p+d*_-h*S,this.y=r+m*S+h*p-f*_,this.z=l+m*_+f*S-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l,this.y=f[1]*i+f[5]*r+f[9]*l,this.z=f[2]*i+f[6]*r+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this.z=we(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this.z=we(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(we(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,f=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-f*h,this.y=f*d-r*m,this.z=r*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Fh.copy(this).projectOnVector(e),this.sub(Fh)}reflect(e){return this.sub(Fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(we(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xm.prototype.isVector3=!0;let ft=xm;const Fh=new ft,eS=new Mo,Mm=class Mm{constructor(e,i,r,l,f,d,h,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,d,h,m,p)}set(e,i,r,l,f,d,h,m,p){const S=this.elements;return S[0]=e,S[1]=l,S[2]=h,S[3]=i,S[4]=f,S[5]=m,S[6]=r,S[7]=d,S[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,d=r[0],h=r[3],m=r[6],p=r[1],S=r[4],_=r[7],v=r[2],E=r[5],T=r[8],D=l[0],x=l[3],M=l[6],w=l[1],O=l[4],L=l[7],B=l[2],P=l[5],y=l[8];return f[0]=d*D+h*w+m*B,f[3]=d*x+h*O+m*P,f[6]=d*M+h*L+m*y,f[1]=p*D+S*w+_*B,f[4]=p*x+S*O+_*P,f[7]=p*M+S*L+_*y,f[2]=v*D+E*w+T*B,f[5]=v*x+E*O+T*P,f[8]=v*M+E*L+T*y,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],d=e[4],h=e[5],m=e[6],p=e[7],S=e[8];return i*d*S-i*h*p-r*f*S+r*h*m+l*f*p-l*d*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],d=e[4],h=e[5],m=e[6],p=e[7],S=e[8],_=S*d-h*p,v=h*m-S*f,E=p*f-d*m,T=i*_+r*v+l*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/T;return e[0]=_*D,e[1]=(l*p-S*r)*D,e[2]=(h*r-l*d)*D,e[3]=v*D,e[4]=(S*i-l*m)*D,e[5]=(l*f-h*i)*D,e[6]=E*D,e[7]=(r*m-p*i)*D,e[8]=(d*i-r*f)*D,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,f,d,h){const m=Math.cos(f),p=Math.sin(f);return this.set(r*m,r*p,-r*(m*d+p*h)+d+e,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(e,i){return Bc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zh.makeScale(e,i)),this}rotate(e){return Bc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zh.makeRotation(-e)),this}translate(e,i){return Bc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mm.prototype.isMatrix3=!0;let de=Mm;const zh=new de,nS=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iS=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b1(){const s={enabled:!0,workingColorSpace:Xc,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===qe&&(l.r=Ba(l.r),l.g=Ba(l.g),l.b=Ba(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===qe&&(l.r=ho(l.r),l.g=ho(l.g),l.b=ho(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ms?Wc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Xc]:{primaries:e,whitePoint:r,transfer:Wc,toXYZ:nS,fromXYZ:iS,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:e,whitePoint:r,transfer:qe,toXYZ:nS,fromXYZ:iS,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),s}const Ce=b1();function Ba(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ho(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Qr;class T1{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Qr===void 0&&(Qr=qc("canvas")),Qr.width=e.width,Qr.height=e.height;const l=Qr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=Qr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=qc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=Ba(f[d]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ba(i[r]/255)*255):i[r]=Ba(i[r]);return{data:i,width:e.width,height:e.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let A1=0;class mm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=zl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(Hh(l[d].image)):f.push(Hh(l[d]))}else f=Hh(l);r.url=f}return i||(e.images[this.uuid]=r),r}}function Hh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?T1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}let R1=0;const Gh=new ft;class Jn extends ar{constructor(e=Jn.DEFAULT_IMAGE,i=Jn.DEFAULT_MAPPING,r=Pa,l=Pa,f=si,d=Es,h=ua,m=vi,p=Jn.DEFAULT_ANISOTROPY,S=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=zl(),this.name="",this.source=new mm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){fe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){fe(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sp:e.x=e.x-Math.floor(e.x);break;case Pa:e.x=e.x<0?0:1;break;case xp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sp:e.y=e.y-Math.floor(e.y);break;case Pa:e.y=e.y<0?0:1;break;case xp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=hx;Jn.DEFAULT_ANISOTROPY=1;const ym=class ym{constructor(e=0,i=0,r=0,l=1){this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,f;const m=e.elements,p=m[0],S=m[4],_=m[8],v=m[1],E=m[5],T=m[9],D=m[2],x=m[6],M=m[10];if(Math.abs(S-v)<.01&&Math.abs(_-D)<.01&&Math.abs(T-x)<.01){if(Math.abs(S+v)<.1&&Math.abs(_+D)<.1&&Math.abs(T+x)<.1&&Math.abs(p+E+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(p+1)/2,L=(E+1)/2,B=(M+1)/2,P=(S+v)/4,y=(_+D)/4,b=(T+x)/4;return O>L&&O>B?O<.01?(r=0,l=.707106781,f=.707106781):(r=Math.sqrt(O),l=P/r,f=y/r):L>B?L<.01?(r=.707106781,l=0,f=.707106781):(l=Math.sqrt(L),r=P/l,f=b/l):B<.01?(r=.707106781,l=.707106781,f=0):(f=Math.sqrt(B),r=y/f,l=b/f),this.set(r,l,f,i),this}let w=Math.sqrt((x-T)*(x-T)+(_-D)*(_-D)+(v-S)*(v-S));return Math.abs(w)<.001&&(w=1),this.x=(x-T)/w,this.y=(_-D)/w,this.z=(v-S)/w,this.w=Math.acos((p+E+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this.z=we(this.z,e.z,i.z),this.w=we(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this.z=we(this.z,e,i),this.w=we(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(we(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ym.prototype.isVector4=!0;let ln=ym;class C1 extends ar{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new ln(0,0,e,i),this.scissorTest=!1,this.viewport=new ln(0,0,e,i),this.textures=[];const l=r.count;for(let f=0;f<l;f++)this.textures[f]=new Jn({width:e,height:i,depth:r.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new mm(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ca extends C1{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Tx extends Jn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class w1 extends Jn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Zc=class Zc{constructor(e,i,r,l,f,d,h,m,p,S,_,v,E,T,D,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,d,h,m,p,S,_,v,E,T,D,x)}set(e,i,r,l,f,d,h,m,p,S,_,v,E,T,D,x){const M=this.elements;return M[0]=e,M[4]=i,M[8]=r,M[12]=l,M[1]=f,M[5]=d,M[9]=h,M[13]=m,M[2]=p,M[6]=S,M[10]=_,M[14]=v,M[3]=E,M[7]=T,M[11]=D,M[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zc().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,r=e.elements,l=1/Jr.setFromMatrixColumn(e,0).length(),f=1/Jr.setFromMatrixColumn(e,1).length(),d=1/Jr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,f=e.z,d=Math.cos(r),h=Math.sin(r),m=Math.cos(l),p=Math.sin(l),S=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const v=d*S,E=d*_,T=h*S,D=h*_;i[0]=m*S,i[4]=-m*_,i[8]=p,i[1]=E+T*p,i[5]=v-D*p,i[9]=-h*m,i[2]=D-v*p,i[6]=T+E*p,i[10]=d*m}else if(e.order==="YXZ"){const v=m*S,E=m*_,T=p*S,D=p*_;i[0]=v+D*h,i[4]=T*h-E,i[8]=d*p,i[1]=d*_,i[5]=d*S,i[9]=-h,i[2]=E*h-T,i[6]=D+v*h,i[10]=d*m}else if(e.order==="ZXY"){const v=m*S,E=m*_,T=p*S,D=p*_;i[0]=v-D*h,i[4]=-d*_,i[8]=T+E*h,i[1]=E+T*h,i[5]=d*S,i[9]=D-v*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const v=d*S,E=d*_,T=h*S,D=h*_;i[0]=m*S,i[4]=T*p-E,i[8]=v*p+D,i[1]=m*_,i[5]=D*p+v,i[9]=E*p-T,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const v=d*m,E=d*p,T=h*m,D=h*p;i[0]=m*S,i[4]=D-v*_,i[8]=T*_+E,i[1]=_,i[5]=d*S,i[9]=-h*S,i[2]=-p*S,i[6]=E*_+T,i[10]=v-D*_}else if(e.order==="XZY"){const v=d*m,E=d*p,T=h*m,D=h*p;i[0]=m*S,i[4]=-_,i[8]=p*S,i[1]=v*_+D,i[5]=d*S,i[9]=E*_-T,i[2]=T*_-E,i[6]=h*S,i[10]=D*_+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(N1,e,D1)}lookAt(e,i,r){const l=this.elements;return gi.subVectors(e,i),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),ms.crossVectors(r,gi),ms.lengthSq()===0&&(Math.abs(r.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),ms.crossVectors(r,gi)),ms.normalize(),cc.crossVectors(gi,ms),l[0]=ms.x,l[4]=cc.x,l[8]=gi.x,l[1]=ms.y,l[5]=cc.y,l[9]=gi.y,l[2]=ms.z,l[6]=cc.z,l[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,d=r[0],h=r[4],m=r[8],p=r[12],S=r[1],_=r[5],v=r[9],E=r[13],T=r[2],D=r[6],x=r[10],M=r[14],w=r[3],O=r[7],L=r[11],B=r[15],P=l[0],y=l[4],b=l[8],W=l[12],k=l[1],Y=l[5],J=l[9],ht=l[13],X=l[2],et=l[6],Z=l[10],V=l[14],ct=l[3],at=l[7],ot=l[11],Mt=l[15];return f[0]=d*P+h*k+m*X+p*ct,f[4]=d*y+h*Y+m*et+p*at,f[8]=d*b+h*J+m*Z+p*ot,f[12]=d*W+h*ht+m*V+p*Mt,f[1]=S*P+_*k+v*X+E*ct,f[5]=S*y+_*Y+v*et+E*at,f[9]=S*b+_*J+v*Z+E*ot,f[13]=S*W+_*ht+v*V+E*Mt,f[2]=T*P+D*k+x*X+M*ct,f[6]=T*y+D*Y+x*et+M*at,f[10]=T*b+D*J+x*Z+M*ot,f[14]=T*W+D*ht+x*V+M*Mt,f[3]=w*P+O*k+L*X+B*ct,f[7]=w*y+O*Y+L*et+B*at,f[11]=w*b+O*J+L*Z+B*ot,f[15]=w*W+O*ht+L*V+B*Mt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],f=e[12],d=e[1],h=e[5],m=e[9],p=e[13],S=e[2],_=e[6],v=e[10],E=e[14],T=e[3],D=e[7],x=e[11],M=e[15],w=m*E-p*v,O=h*E-p*_,L=h*v-m*_,B=d*E-p*S,P=d*v-m*S,y=d*_-h*S;return i*(D*w-x*O+M*L)-r*(T*w-x*B+M*P)+l*(T*O-D*B+M*y)-f*(T*L-D*P+x*y)}determinantAffine(){const e=this.elements,i=e[0],r=e[4],l=e[8],f=e[1],d=e[5],h=e[9],m=e[2],p=e[6],S=e[10];return i*(d*S-h*p)-r*(f*S-h*m)+l*(f*p-d*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],d=e[4],h=e[5],m=e[6],p=e[7],S=e[8],_=e[9],v=e[10],E=e[11],T=e[12],D=e[13],x=e[14],M=e[15],w=i*h-r*d,O=i*m-l*d,L=i*p-f*d,B=r*m-l*h,P=r*p-f*h,y=l*p-f*m,b=S*D-_*T,W=S*x-v*T,k=S*M-E*T,Y=_*x-v*D,J=_*M-E*D,ht=v*M-E*x,X=w*ht-O*J+L*Y+B*k-P*W+y*b;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const et=1/X;return e[0]=(h*ht-m*J+p*Y)*et,e[1]=(l*J-r*ht-f*Y)*et,e[2]=(D*y-x*P+M*B)*et,e[3]=(v*P-_*y-E*B)*et,e[4]=(m*k-d*ht-p*W)*et,e[5]=(i*ht-l*k+f*W)*et,e[6]=(x*L-T*y-M*O)*et,e[7]=(S*y-v*L+E*O)*et,e[8]=(d*J-h*k+p*b)*et,e[9]=(r*k-i*J-f*b)*et,e[10]=(T*P-D*L+M*w)*et,e[11]=(_*L-S*P-E*w)*et,e[12]=(h*W-d*Y-m*b)*et,e[13]=(i*Y-r*W+l*b)*et,e[14]=(D*O-T*B-x*w)*et,e[15]=(S*B-_*O+v*w)*et,this}scale(e){const i=this.elements,r=e.x,l=e.y,f=e.z;return i[0]*=r,i[4]*=l,i[8]*=f,i[1]*=r,i[5]*=l,i[9]*=f,i[2]*=r,i[6]*=l,i[10]*=f,i[3]*=r,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),f=1-r,d=e.x,h=e.y,m=e.z,p=f*d,S=f*h;return this.set(p*d+r,p*h-l*m,p*m+l*h,0,p*h+l*m,S*h+r,S*m-l*d,0,p*m-l*h,S*m+l*d,f*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,f,d){return this.set(1,r,f,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,f=i._x,d=i._y,h=i._z,m=i._w,p=f+f,S=d+d,_=h+h,v=f*p,E=f*S,T=f*_,D=d*S,x=d*_,M=h*_,w=m*p,O=m*S,L=m*_,B=r.x,P=r.y,y=r.z;return l[0]=(1-(D+M))*B,l[1]=(E+L)*B,l[2]=(T-O)*B,l[3]=0,l[4]=(E-L)*P,l[5]=(1-(v+M))*P,l[6]=(x+w)*P,l[7]=0,l[8]=(T+O)*y,l[9]=(x-w)*y,l[10]=(1-(v+D))*y,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const f=this.determinantAffine();if(f===0)return r.set(1,1,1),i.identity(),this;let d=Jr.set(l[0],l[1],l[2]).length();const h=Jr.set(l[4],l[5],l[6]).length(),m=Jr.set(l[8],l[9],l[10]).length();f<0&&(d=-d),Hi.copy(this);const p=1/d,S=1/h,_=1/m;return Hi.elements[0]*=p,Hi.elements[1]*=p,Hi.elements[2]*=p,Hi.elements[4]*=S,Hi.elements[5]*=S,Hi.elements[6]*=S,Hi.elements[8]*=_,Hi.elements[9]*=_,Hi.elements[10]*=_,i.setFromRotationMatrix(Hi),r.x=d,r.y=h,r.z=m,this}makePerspective(e,i,r,l,f,d,h=qi,m=!1){const p=this.elements,S=2*f/(i-e),_=2*f/(r-l),v=(i+e)/(i-e),E=(r+l)/(r-l);let T,D;if(m)T=f/(d-f),D=d*f/(d-f);else if(h===qi)T=-(d+f)/(d-f),D=-2*d*f/(d-f);else if(h===Ol)T=-d/(d-f),D=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=S,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=_,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=D,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,f,d,h=qi,m=!1){const p=this.elements,S=2/(i-e),_=2/(r-l),v=-(i+e)/(i-e),E=-(r+l)/(r-l);let T,D;if(m)T=1/(d-f),D=d/(d-f);else if(h===qi)T=-2/(d-f),D=-(d+f)/(d-f);else if(h===Ol)T=-1/(d-f),D=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=S,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=_,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=T,p[14]=D,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};Zc.prototype.isMatrix4=!0;let un=Zc;const Jr=new ft,Hi=new un,N1=new ft(0,0,0),D1=new ft(1,1,1),ms=new ft,cc=new ft,gi=new ft,aS=new un,sS=new Mo;class Rs{constructor(e=0,i=0,r=0,l=Rs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,f=l[0],d=l[4],h=l[8],m=l[1],p=l[5],S=l[9],_=l[2],v=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-S,E),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-we(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(we(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-we(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,E),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(we(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-S,p),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-S,E),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return aS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(aS,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return sS.setFromEuler(this),this.setFromQuaternion(sS,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rs.DEFAULT_ORDER="XYZ";class Ax{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let L1=0;const rS=new ft,$r=new Mo,wa=new un,fc=new ft,xl=new ft,U1=new ft,O1=new Mo,oS=new ft(1,0,0),lS=new ft(0,1,0),uS=new ft(0,0,1),cS={type:"added"},P1={type:"removed"},to={type:"childadded",child:null},Vh={type:"childremoved",child:null};class Wn extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=zl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wn.DEFAULT_UP.clone();const e=new ft,i=new Rs,r=new Mo,l=new ft(1,1,1);function f(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new un},normalMatrix:{value:new de}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=Wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ax,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return $r.setFromAxisAngle(e,i),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,i){return $r.setFromAxisAngle(e,i),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(oS,e)}rotateY(e){return this.rotateOnAxis(lS,e)}rotateZ(e){return this.rotateOnAxis(uS,e)}translateOnAxis(e,i){return rS.copy(e).applyQuaternion(this.quaternion),this.position.add(rS.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(oS,e)}translateY(e){return this.translateOnAxis(lS,e)}translateZ(e){return this.translateOnAxis(uS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?fc.copy(e):fc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wa.lookAt(xl,fc,this.up):wa.lookAt(fc,xl,this.up),this.quaternion.setFromRotationMatrix(wa),l&&(wa.extractRotation(l.matrixWorld),$r.setFromRotationMatrix(wa),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cS),to.child=e,this.dispatchEvent(to),to.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(P1),Vh.child=e,this.dispatchEvent(Vh),Vh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wa.multiply(e.parent.matrixWorld)),e.applyMatrix4(wa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cS),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,e,U1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,O1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,l=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*r-f[8]*l,f[13]+=r-f[1]*i-f[5]*r-f[9]*l,f[14]+=l-f[2]*i-f[6]*r-f[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,r)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,S=m.length;p<S;p++){const _=m[p];f(e.shapes,_)}else f(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(f(e.materials,this.material[m]));l.material=h}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(f(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),p=d(e.textures),S=d(e.images),_=d(e.shapes),v=d(e.skeletons),E=d(e.animations),T=d(e.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),S.length>0&&(r.images=S),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),E.length>0&&(r.animations=E),T.length>0&&(r.nodes=T)}return r.object=l,r;function d(h){const m=[];for(const p in h){const S=h[p];delete S.metadata,m.push(S)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Wn.DEFAULT_UP=new ft(0,1,0);Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class dc extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const I1={type:"move"};class kh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ft,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ft),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ft,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ft,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,f=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const D of e.hand.values()){const x=i.getJointPose(D,r),M=this._getHandJoint(p,D);x!==null&&(M.matrix.fromArray(x.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=x.radius),M.visible=x!==null}const S=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],v=S.position.distanceTo(_.position),E=.02,T=.005;p.inputState.pinching&&v>E+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&v<=E-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(I1)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=f!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new dc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const Rx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},hc={h:0,s:0,l:0};function Xh(s,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(e-s)*6*i:i<1/2?e:i<2/3?s+(e-s)*6*(2/3-i):s}class Le{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ce.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=Ce.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ce.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=Ce.workingColorSpace){if(e=x1(e,1),i=we(i,0,1),r=we(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,d=2*r-f;this.r=Xh(d,f,e+1/3),this.g=Xh(d,f,e),this.b=Xh(d,f,e-1/3)}return Ce.colorSpaceToWorking(this,l),this}setStyle(e,i=Di){function r(f){f!==void 0&&parseFloat(f)<1&&fe("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:fe("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Di){const r=Rx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Di){return Ce.workingToColorSpace(Xn.copy(this),e),Math.round(we(Xn.r*255,0,255))*65536+Math.round(we(Xn.g*255,0,255))*256+Math.round(we(Xn.b*255,0,255))}getHexString(e=Di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ce.workingColorSpace){Ce.workingToColorSpace(Xn.copy(this),i);const r=Xn.r,l=Xn.g,f=Xn.b,d=Math.max(r,l,f),h=Math.min(r,l,f);let m,p;const S=(h+d)/2;if(h===d)m=0,p=0;else{const _=d-h;switch(p=S<=.5?_/(d+h):_/(2-d-h),d){case r:m=(l-f)/_+(l<f?6:0);break;case l:m=(f-r)/_+2;break;case f:m=(r-l)/_+4;break}m/=6}return e.h=m,e.s=p,e.l=S,e}getRGB(e,i=Ce.workingColorSpace){return Ce.workingToColorSpace(Xn.copy(this),i),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Di){Ce.workingToColorSpace(Xn.copy(this),e);const i=Xn.r,r=Xn.g,l=Xn.b;return e!==Di?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+i,gs.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(gs),e.getHSL(hc);const r=Bh(gs.h,hc.h,i),l=Bh(gs.s,hc.s,i),f=Bh(gs.l,hc.l,i);return this.setHSL(r,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*l,this.g=f[1]*i+f[4]*r+f[7]*l,this.b=f[2]*i+f[5]*r+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new Le;Le.NAMES=Rx;class B1 extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rs,this.environmentIntensity=1,this.environmentRotation=new Rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Gi=new ft,Na=new ft,Wh=new ft,Da=new ft,eo=new ft,no=new ft,fS=new ft,qh=new ft,Yh=new ft,Zh=new ft,Kh=new ln,jh=new ln,Qh=new ln;class Wi{constructor(e=new ft,i=new ft,r=new ft){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Gi.subVectors(e,i),l.cross(Gi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,r,l,f){Gi.subVectors(l,i),Na.subVectors(r,i),Wh.subVectors(e,i);const d=Gi.dot(Gi),h=Gi.dot(Na),m=Gi.dot(Wh),p=Na.dot(Na),S=Na.dot(Wh),_=d*p-h*h;if(_===0)return f.set(0,0,0),null;const v=1/_,E=(p*m-h*S)*v,T=(d*S-h*m)*v;return f.set(1-E-T,T,E)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Da)===null?!1:Da.x>=0&&Da.y>=0&&Da.x+Da.y<=1}static getInterpolation(e,i,r,l,f,d,h,m){return this.getBarycoord(e,i,r,l,Da)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,Da.x),m.addScaledVector(d,Da.y),m.addScaledVector(h,Da.z),m)}static getInterpolatedAttribute(e,i,r,l,f,d){return Kh.setScalar(0),jh.setScalar(0),Qh.setScalar(0),Kh.fromBufferAttribute(e,i),jh.fromBufferAttribute(e,r),Qh.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Kh,f.x),d.addScaledVector(jh,f.y),d.addScaledVector(Qh,f.z),d}static isFrontFacing(e,i,r,l){return Gi.subVectors(r,i),Na.subVectors(e,i),Gi.cross(Na).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),Na.subVectors(this.a,this.b),Gi.cross(Na).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Wi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,f){return Wi.getInterpolation(e,this.a,this.b,this.c,i,r,l,f)}containsPoint(e){return Wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,f=this.c;let d,h;eo.subVectors(l,r),no.subVectors(f,r),qh.subVectors(e,r);const m=eo.dot(qh),p=no.dot(qh);if(m<=0&&p<=0)return i.copy(r);Yh.subVectors(e,l);const S=eo.dot(Yh),_=no.dot(Yh);if(S>=0&&_<=S)return i.copy(l);const v=m*_-S*p;if(v<=0&&m>=0&&S<=0&&m-S>0)return d=m/(m-S),i.copy(r).addScaledVector(eo,d);Zh.subVectors(e,f);const E=eo.dot(Zh),T=no.dot(Zh);if(T>=0&&E<=T)return i.copy(f);const D=E*p-m*T;if(D<=0&&p>=0&&T<=0)return h=p/(p-T),i.copy(r).addScaledVector(no,h);const x=S*T-E*_;if(x<=0&&_-S>=0&&E-T>=0)return fS.subVectors(f,l),h=(_-S)/(_-S+(E-T)),i.copy(l).addScaledVector(fS,h);const M=1/(x+D+v);return d=D*M,h=v*M,i.copy(r).addScaledVector(eo,d).addScaledVector(no,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Hl{constructor(e=new ft(1/0,1/0,1/0),i=new ft(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Vi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Vi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Vi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Vi):Vi.fromBufferAttribute(f,d),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),pc.copy(r.boundingBox)),pc.applyMatrix4(e.matrixWorld),this.union(pc)}const l=e.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ml),mc.subVectors(this.max,Ml),io.subVectors(e.a,Ml),ao.subVectors(e.b,Ml),so.subVectors(e.c,Ml),_s.subVectors(ao,io),vs.subVectors(so,ao),js.subVectors(io,so);let i=[0,-_s.z,_s.y,0,-vs.z,vs.y,0,-js.z,js.y,_s.z,0,-_s.x,vs.z,0,-vs.x,js.z,0,-js.x,-_s.y,_s.x,0,-vs.y,vs.x,0,-js.y,js.x,0];return!Jh(i,io,ao,so,mc)||(i=[1,0,0,0,1,0,0,0,1],!Jh(i,io,ao,so,mc))?!1:(gc.crossVectors(_s,vs),i=[gc.x,gc.y,gc.z],Jh(i,io,ao,so,mc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(La[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),La[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),La[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),La[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),La[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),La[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),La[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),La[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(La),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const La=[new ft,new ft,new ft,new ft,new ft,new ft,new ft,new ft],Vi=new ft,pc=new Hl,io=new ft,ao=new ft,so=new ft,_s=new ft,vs=new ft,js=new ft,Ml=new ft,mc=new ft,gc=new ft,Qs=new ft;function Jh(s,e,i,r,l){for(let f=0,d=s.length-3;f<=d;f+=3){Qs.fromArray(s,f);const h=l.x*Math.abs(Qs.x)+l.y*Math.abs(Qs.y)+l.z*Math.abs(Qs.z),m=e.dot(Qs),p=i.dot(Qs),S=r.dot(Qs);if(Math.max(-Math.max(m,p,S),Math.min(m,p,S))>h)return!1}return!0}const xn=new ft,_c=new Ue;let F1=0;class tr extends ar{constructor(e,i,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F1++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=m1,this.updateRanges=[],this.gpuType=la,this.version=0,this._normalizationScale=e!==void 0?pm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)_c.fromBufferAttribute(this,i),_c.applyMatrix3(e),this.setXY(i,_c.x,_c.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,i,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),l=this._normalize(l),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):y1(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):E1(e,this.array)}}class Cx extends tr{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class wx extends tr{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Fa extends tr{constructor(e,i,r){super(new Float32Array(e),i,r)}}const z1=new Hl,yl=new ft,$h=new ft;class gm{constructor(e=new ft,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):z1.setFromPoints(e).getCenter(r);let l=0;for(let f=0,d=e.length;f<d;f++)l=Math.max(l,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yl.subVectors(e,this.center);const i=yl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(yl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yl.copy(e.center).add($h)),this.expandByPoint(yl.copy(e.center).sub($h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let H1=0;const Ni=new un,tp=new Wn,ro=new ft,_i=new Hl,El=new Hl,wn=new ft;class sr extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=zl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g1(e)?wx:Cx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new de().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,i,r){return Ni.makeTranslation(e,i,r),this.applyMatrix4(Ni),this}scale(e,i,r){return Ni.makeScale(e,i,r),this.applyMatrix4(Ni),this}lookAt(e){return tp.lookAt(e),tp.updateMatrix(),this.applyMatrix4(tp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,f=e.length;l<f;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Fa(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ft(-1/0,-1/0,-1/0),new ft(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const f=i[r];_i.setFromBufferAttribute(f),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ft,1/0);return}if(e){const r=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];El.setFromBufferAttribute(h),this.morphTargetsRelative?(wn.addVectors(_i.min,El.min),_i.expandByPoint(wn),wn.addVectors(_i.max,El.max),_i.expandByPoint(wn)):(_i.expandByPoint(El.min),_i.expandByPoint(El.max))}_i.getCenter(r);let l=0;for(let f=0,d=e.count;f<d;f++)wn.fromBufferAttribute(e,f),l=Math.max(l,r.distanceToSquared(wn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],m=this.morphTargetsRelative;for(let p=0,S=h.count;p<S;p++)wn.fromBufferAttribute(h,p),m&&(ro.fromBufferAttribute(e,p),wn.add(ro)),l=Math.max(l,r.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==r.count)&&(d=new tr(new Float32Array(4*r.count),4),this.setAttribute("tangent",d));const h=[],m=[],p=new Uint8Array(r.count);for(let W=0;W<r.count;W++)h[W]=new ft,m[W]=new ft;const S=new ft,_=new ft,v=new ft,E=new Ue,T=new Ue,D=new Ue,x=new ft,M=new ft;function w(W,k,Y){p[W]=p[k]=p[Y]=1,S.fromBufferAttribute(r,W),_.fromBufferAttribute(r,k),v.fromBufferAttribute(r,Y),E.fromBufferAttribute(f,W),T.fromBufferAttribute(f,k),D.fromBufferAttribute(f,Y),_.sub(S),v.sub(S),T.sub(E),D.sub(E);const J=1/(T.x*D.y-D.x*T.y);isFinite(J)&&(x.copy(_).multiplyScalar(D.y).addScaledVector(v,-T.y).multiplyScalar(J),M.copy(v).multiplyScalar(T.x).addScaledVector(_,-D.x).multiplyScalar(J),h[W].add(x),h[k].add(x),h[Y].add(x),m[W].add(M),m[k].add(M),m[Y].add(M))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let W=0,k=O.length;W<k;++W){const Y=O[W],J=Y.start,ht=Y.count;for(let X=J,et=J+ht;X<et;X+=3)w(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const L=new ft,B=new ft,P=new ft,y=new ft;function b(W){P.fromBufferAttribute(l,W),y.copy(P);const k=h[W];L.copy(k),L.sub(P.multiplyScalar(P.dot(k))).normalize(),B.crossVectors(y,k);const J=B.dot(m[W])<0?-1:1;d.setXYZW(W,L.x,L.y,L.z,J)}for(let W=0,k=r.count;W<k;++W)p[W]&&b(W);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new tr(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let v=0,E=r.count;v<E;v++)r.setXYZ(v,0,0,0);const l=new ft,f=new ft,d=new ft,h=new ft,m=new ft,p=new ft,S=new ft,_=new ft;if(e)for(let v=0,E=e.count;v<E;v+=3){const T=e.getX(v+0),D=e.getX(v+1),x=e.getX(v+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,D),d.fromBufferAttribute(i,x),S.subVectors(d,f),_.subVectors(l,f),S.cross(_),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,D),p.fromBufferAttribute(r,x),h.add(S),m.add(S),p.add(S),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(D,m.x,m.y,m.z),r.setXYZ(x,p.x,p.y,p.z)}else for(let v=0,E=i.count;v<E;v+=3)l.fromBufferAttribute(i,v+0),f.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),S.subVectors(d,f),_.subVectors(l,f),S.cross(_),r.setXYZ(v+0,S.x,S.y,S.z),r.setXYZ(v+1,S.x,S.y,S.z),r.setXYZ(v+2,S.x,S.y,S.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)wn.fromBufferAttribute(e,i),wn.normalize(),e.setXYZ(i,wn.x,wn.y,wn.z)}toNonIndexed(){function e(h,m){const p=h.array,S=h.itemSize,_=h.normalized,v=new p.constructor(m.length*S);let E=0,T=0;for(let D=0,x=m.length;D<x;D++){h.isInterleavedBufferAttribute?E=m[D]*h.data.stride+h.offset:E=m[D]*S;for(let M=0;M<S;M++)v[T++]=p[E++]}return new tr(v,S,_)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new sr,r=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=e(m,r);i.setAttribute(h,p)}const f=this.morphAttributes;for(const h in f){const m=[],p=f[h];for(let S=0,_=p.length;S<_;S++){const v=p[S],E=e(v,r);m.push(E)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let f=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],S=[];for(let _=0,v=p.length;_<v;_++){const E=p[_];S.push(E.toJSON(e.data))}S.length>0&&(l[m]=S,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const p in l){const S=l[p];this.setAttribute(p,S.clone(i))}const f=e.morphAttributes;for(const p in f){const S=[],_=f[p];for(let v=0,E=_.length;v<E;v++)S.push(_[v].clone(i));this.morphAttributes[p]=S}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,S=d.length;p<S;p++){const _=d[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ep=new ft,G1=new ft,V1=new de;class xs{constructor(e=new ft(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=ep.subVectors(r,i).cross(G1.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,r=!0){const l=e.delta(ep),f=this.normal.dot(l);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/f;return r===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(l,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||V1.getNormalMatrix(e),l=this.coplanarPoint(ep).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let k1=0;class Gl extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=zl(),this.name="",this.type="Material",this.blending=Rl,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ix,this.blendDst=ax,this.blendEquation=uo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Dl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ph,this.stencilZFail=Ph,this.stencilZPass=Ph,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){fe(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){fe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector2&&r&&r.isVector2||l&&l.isEuler&&r&&r.isEuler||l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(f){const d=[];for(const h in f){const m=f[h];delete m.metadata,d.push(m)}return d}if(i){const f=l(e.textures),d=l(e.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new xs().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ue().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let f=0;f!==l;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ua=new ft,np=new ft,vc=new ft,Sc=new ft;class X1{constructor(e=new ft,i=new ft(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ua)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ua.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ua.copy(this.origin).addScaledVector(this.direction,i),Ua.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){np.copy(e).add(i).multiplyScalar(.5),vc.copy(i).sub(e).normalize(),Sc.copy(this.origin).sub(np);const f=e.distanceTo(i)*.5,d=-this.direction.dot(vc),h=Sc.dot(this.direction),m=-Sc.dot(vc),p=Sc.lengthSq(),S=Math.abs(1-d*d);let _,v,E,T;if(S>0)if(_=d*m-h,v=d*h-m,T=f*S,_>=0)if(v>=-T)if(v<=T){const D=1/S;_*=D,v*=D,E=_*(_+d*v+2*h)+v*(d*_+v+2*m)+p}else v=f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*m)+p;else v=-f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*m)+p;else v<=-T?(_=Math.max(0,-(-d*f+h)),v=_>0?-f:Math.min(Math.max(-f,-m),f),E=-_*_+v*(v+2*m)+p):v<=T?(_=0,v=Math.min(Math.max(-f,-m),f),E=v*(v+2*m)+p):(_=Math.max(0,-(d*f+h)),v=_>0?f:Math.min(Math.max(-f,-m),f),E=-_*_+v*(v+2*m)+p);else v=d>0?-f:f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(np).addScaledVector(vc,v),E}intersectSphere(e,i){if(e.radius<0)return null;Ua.subVectors(e.center,this.origin);const r=Ua.dot(this.direction),l=Ua.dot(Ua)-r*r,f=e.radius*e.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=r-d,m=r+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,f,d,h,m;const p=1/this.direction.x,S=1/this.direction.y,_=1/this.direction.z,v=this.origin;return p>=0?(r=(e.min.x-v.x)*p,l=(e.max.x-v.x)*p):(r=(e.max.x-v.x)*p,l=(e.min.x-v.x)*p),S>=0?(f=(e.min.y-v.y)*S,d=(e.max.y-v.y)*S):(f=(e.max.y-v.y)*S,d=(e.min.y-v.y)*S),r>d||f>l||((f>r||isNaN(r))&&(r=f),(d<l||isNaN(l))&&(l=d),_>=0?(h=(e.min.z-v.z)*_,m=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,m=(e.min.z-v.z)*_),r>m||h>l)||((h>r||r!==r)&&(r=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Ua)!==null}intersectTriangle(e,i,r,l,f){const d=this.origin,h=this.direction,m=h.x,p=h.y,S=h.z,_=e.x-d.x,v=e.y-d.y,E=e.z-d.z,T=i.x-d.x,D=i.y-d.y,x=i.z-d.z,M=r.x-d.x,w=r.y-d.y,O=r.z-d.z,L=Math.abs(m),B=Math.abs(p),P=Math.abs(S);let y,b,W,k,Y,J,ht,X,et,Z,V,ct;if(L>=B&&L>=P?(W=m,J=_,et=T,ct=M,m>=0?(y=p,b=S,k=v,Y=E,ht=D,X=x,Z=w,V=O):(y=S,b=p,k=E,Y=v,ht=x,X=D,Z=O,V=w)):B>=P?(W=p,J=v,et=D,ct=w,p>=0?(y=S,b=m,k=E,Y=_,ht=x,X=T,Z=O,V=M):(y=m,b=S,k=_,Y=E,ht=T,X=x,Z=M,V=O)):(W=S,J=E,et=x,ct=O,S>=0?(y=m,b=p,k=_,Y=v,ht=T,X=D,Z=M,V=w):(y=p,b=m,k=v,Y=_,ht=D,X=T,Z=w,V=M)),W===0)return null;const at=y/W,ot=b/W,Mt=1/W,Xt=k-at*J,ie=Y-ot*J,N=ht-at*et,$=X-ot*et,xt=Z-at*ct,Et=V-ot*ct,bt=xt*$-Et*N,Ht=Xt*Et-ie*xt,ae=N*ie-$*Xt;if(l){if(bt<0||Ht<0||ae<0)return null}else if((bt<0||Ht<0||ae<0)&&(bt>0||Ht>0||ae>0))return null;const yt=bt+Ht+ae;if(yt===0)return null;const Gt=Mt*(bt*J+Ht*et+ae*ct);return(yt>0?Gt<0:Gt>0)?null:this.at(Gt/yt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class W1 extends Gl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.combine=sx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dS=new un,Js=new X1,xc=new gm,hS=new ft,Mc=new ft,yc=new ft,Ec=new ft,ip=new ft,bc=new ft,pS=new ft,Tc=new ft;class za extends Wn{constructor(e=new sr,i=new W1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(f&&h){bc.set(0,0,0);for(let m=0,p=f.length;m<p;m++){const S=h[m],_=f[m];S!==0&&(ip.fromBufferAttribute(_,e),d?bc.addScaledVector(ip,S):bc.addScaledVector(ip.sub(i),S))}i.add(bc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const r=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),xc.copy(r.boundingSphere),xc.applyMatrix4(f),Js.copy(e.ray).recast(e.near),!(xc.containsPoint(Js.origin)===!1&&(Js.intersectSphere(xc,hS)===null||Js.origin.distanceToSquared(hS)>(e.far-e.near)**2))&&(dS.copy(f).invert(),Js.copy(e.ray).applyMatrix4(dS),!(r.boundingBox!==null&&Js.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Js)))}_computeIntersections(e,i,r){let l;const f=this.geometry,d=this.material,h=f.index,m=f.attributes.position,p=f.attributes.uv,S=f.attributes.uv1,_=f.attributes.normal,v=f.groups,E=f.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,D=v.length;T<D;T++){const x=v[T],M=d[x.materialIndex],w=Math.max(x.start,E.start),O=Math.min(h.count,Math.min(x.start+x.count,E.start+E.count));for(let L=w,B=O;L<B;L+=3){const P=h.getX(L),y=h.getX(L+1),b=h.getX(L+2);l=Ac(this,M,e,r,p,S,_,P,y,b),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),D=Math.min(h.count,E.start+E.count);for(let x=T,M=D;x<M;x+=3){const w=h.getX(x),O=h.getX(x+1),L=h.getX(x+2);l=Ac(this,d,e,r,p,S,_,w,O,L),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let T=0,D=v.length;T<D;T++){const x=v[T],M=d[x.materialIndex],w=Math.max(x.start,E.start),O=Math.min(m.count,Math.min(x.start+x.count,E.start+E.count));for(let L=w,B=O;L<B;L+=3){const P=L,y=L+1,b=L+2;l=Ac(this,M,e,r,p,S,_,P,y,b),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),D=Math.min(m.count,E.start+E.count);for(let x=T,M=D;x<M;x+=3){const w=x,O=x+1,L=x+2;l=Ac(this,d,e,r,p,S,_,w,O,L),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function q1(s,e,i,r,l,f,d,h){let m;if(e.side===ri?m=r.intersectTriangle(d,f,l,!0,h):m=r.intersectTriangle(l,f,d,e.side===er,h),m===null)return null;Tc.copy(h),Tc.applyMatrix4(s.matrixWorld);const p=i.ray.origin.distanceTo(Tc);return p<i.near||p>i.far?null:{distance:p,point:Tc.clone(),object:s}}function Ac(s,e,i,r,l,f,d,h,m,p){s.getVertexPosition(h,Mc),s.getVertexPosition(m,yc),s.getVertexPosition(p,Ec);const S=q1(s,e,i,r,Mc,yc,Ec,pS);if(S){const _=new ft;Wi.getBarycoord(pS,Mc,yc,Ec,_),l&&(S.uv=Wi.getInterpolatedAttribute(l,h,m,p,_,new Ue)),f&&(S.uv1=Wi.getInterpolatedAttribute(f,h,m,p,_,new Ue)),d&&(S.normal=Wi.getInterpolatedAttribute(d,h,m,p,_,new ft),S.normal.dot(r.direction)>0&&S.normal.multiplyScalar(-1));const v={a:h,b:m,c:p,normal:new ft,materialIndex:0};Wi.getNormal(Mc,yc,Ec,v.normal),S.face=v,S.barycoord=_}return S}class Y1 extends Jn{constructor(e=null,i=1,r=1,l,f,d,h,m,p=Hn,S=Hn,_,v){super(null,d,h,m,p,S,l,f,_,v),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $s=new gm,Z1=new Ue(.5,.5),Rc=new ft;class Pl{constructor(e=new xs,i=new xs,r=new xs,l=new xs,f=new xs,d=new xs){this.planes=[e,i,r,l,f,d]}set(e,i,r,l,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=qi,r=!1){const l=this.planes,f=e.elements,d=f[0],h=f[1],m=f[2],p=f[3],S=f[4],_=f[5],v=f[6],E=f[7],T=f[8],D=f[9],x=f[10],M=f[11],w=f[12],O=f[13],L=f[14],B=f[15];if(l[0].setComponents(p-d,E-S,M-T,B-w).normalize(),l[1].setComponents(p+d,E+S,M+T,B+w).normalize(),l[2].setComponents(p+h,E+_,M+D,B+O).normalize(),l[3].setComponents(p-h,E-_,M-D,B-O).normalize(),r)l[4].setComponents(m,v,x,L).normalize(),l[5].setComponents(p-m,E-v,M-x,B-L).normalize();else if(l[4].setComponents(p-m,E-v,M-x,B-L).normalize(),i===qi)l[5].setComponents(p+m,E+v,M+x,B+L).normalize();else if(i===Ol)l[5].setComponents(m,v,x,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);const i=Z1.distanceTo(e.center);return $s.radius=.7071067811865476+i,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Rc.x=l.normal.x>0?e.max.x:e.min.x,Rc.y=l.normal.y>0?e.max.y:e.min.y,Rc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Rc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mS=new un;class _m{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,r=this._frustums;for(let l=0;l<i.length;l++){const f=i[l];mS.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r[l]===void 0&&(r[l]=new Pl),r[l].setFromProjectionMatrix(mS,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,r=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new Pl),i[l].copy(r[l]);return this._count=e._count,this}clone(){return new _m().copy(this)}}class Nx extends Jn{constructor(e=[],i=_o,r,l,f,d,h,m,p,S){super(e,i,r,l,f,d,h,m,p,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class So extends Jn{constructor(e,i,r=fa,l,f,d,h=Hn,m=Hn,p,S=As,_=1){if(S!==As&&S!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:i,depth:_};super(v,l,f,d,h,m,S,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class Dx extends So{constructor(e,i=fa,r=_o,l,f,d=Hn,h=Hn,m,p=As){const S={width:e,height:e,depth:1},_=[S,S,S,S,S,S];super(e,e,i,r,l,f,d,h,m,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lx extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class yo extends sr{constructor(e=1,i=1,r=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const m=[],p=[],S=[],_=[];let v=0,E=0;T("z","y","x",-1,-1,r,i,e,d,f,0),T("z","y","x",1,-1,r,i,-e,d,f,1),T("x","z","y",1,1,e,r,i,l,d,2),T("x","z","y",1,-1,e,r,-i,l,d,3),T("x","y","z",1,-1,e,i,r,l,f,4),T("x","y","z",-1,-1,e,i,-r,l,f,5),this.setIndex(m),this.setAttribute("position",new Fa(p,3)),this.setAttribute("normal",new Fa(S,3)),this.setAttribute("uv",new Fa(_,2));function T(D,x,M,w,O,L,B,P,y,b,W){const k=L/y,Y=B/b,J=L/2,ht=B/2,X=P/2,et=y+1,Z=b+1;let V=0,ct=0;const at=new ft;for(let ot=0;ot<Z;ot++){const Mt=ot*Y-ht;for(let Xt=0;Xt<et;Xt++){const ie=Xt*k-J;at[D]=ie*w,at[x]=Mt*O,at[M]=X,p.push(at.x,at.y,at.z),at[D]=0,at[x]=0,at[M]=P>0?1:-1,S.push(at.x,at.y,at.z),_.push(Xt/y),_.push(1-ot/b),V+=1}}for(let ot=0;ot<b;ot++)for(let Mt=0;Mt<y;Mt++){const Xt=v+Mt+et*ot,ie=v+Mt+et*(ot+1),N=v+(Mt+1)+et*(ot+1),$=v+(Mt+1)+et*ot;m.push(Xt,ie,$),m.push(ie,N,$),ct+=6}h.addGroup(E,ct,W),E+=ct,v+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Jc extends sr{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const f=e/2,d=i/2,h=Math.floor(r),m=Math.floor(l),p=h+1,S=m+1,_=e/h,v=i/m,E=[],T=[],D=[],x=[];for(let M=0;M<S;M++){const w=M*v-d;for(let O=0;O<p;O++){const L=O*_-f;T.push(L,-w,0),D.push(0,0,1),x.push(O/h),x.push(1-M/m)}}for(let M=0;M<m;M++)for(let w=0;w<h;w++){const O=w+p*M,L=w+p*(M+1),B=w+1+p*(M+1),P=w+1+p*M;E.push(O,L,P),E.push(L,B,P)}this.setIndex(E),this.setAttribute("position",new Fa(T,3)),this.setAttribute("normal",new Fa(D,3)),this.setAttribute("uv",new Fa(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jc(e.width,e.height,e.widthSegments,e.heightSegments)}}function xo(s){const e={};for(const i in s){e[i]={};for(const r in s[i]){const l=s[i][r];if(gS(l))l.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone();else if(Array.isArray(l))if(gS(l[0])){const f=[];for(let d=0,h=l.length;d<h;d++)f[d]=l[d].clone();e[i][r]=f}else e[i][r]=l.slice();else e[i][r]=l}}return e}function Qn(s){const e={};for(let i=0;i<s.length;i++){const r=xo(s[i]);for(const l in r)e[l]=r[l]}return e}function gS(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function K1(s){const e=[];for(let i=0;i<s.length;i++)e.push(s[i].clone());return e}function Ux(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ce.workingColorSpace}const j1={clone:xo,merge:Qn};var Q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ir extends Gl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q1,this.fragmentShader=J1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=K1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const r in e.uniforms){const l=e.uniforms[r];switch(this.uniforms[r]={},l.type){case"t":this.uniforms[r].value=i[l.value]||null;break;case"c":this.uniforms[r].value=new Le().setHex(l.value);break;case"v2":this.uniforms[r].value=new Ue().fromArray(l.value);break;case"v3":this.uniforms[r].value=new ft().fromArray(l.value);break;case"v4":this.uniforms[r].value=new ln().fromArray(l.value);break;case"m3":this.uniforms[r].value=new de().fromArray(l.value);break;case"m4":this.uniforms[r].value=new un().fromArray(l.value);break;default:this.uniforms[r].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class $1 extends ir{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tR extends Gl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qp,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class eR extends Gl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nR extends Gl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ox extends Wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}const ap=new un,_S=new ft,vS=new ft;class iR{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pl,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;_S.setFromMatrixPosition(e.matrixWorld),i.position.copy(_S),vS.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(vS),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,r,l){ap.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(ap,e.coordinateSystem,e.reversedDepth);const f=this._frameExtents,d=l?l.z/f.x:1,h=l?l.w/f.y:1,m=l?l.x/f.x:0,p=l?l.y/f.y:0;e.coordinateSystem===Ol||e.reversedDepth?i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+p,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+p,0,0,.5,.5,0,0,0,1),i.multiply(ap)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Cc=new ft,wc=new Mo,sa=new ft;class Px extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cc,wc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,wc,sa.set(1,1,1)).invert()}updateWorldMatrix(e,i,r=!1){super.updateWorldMatrix(e,i,r),this.matrixWorld.decompose(Cc,wc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,wc,sa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new ft,SS=new Ue,xS=new Ue;class Xi extends Px{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Jp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ih*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jp*2*Math.atan(Math.tan(Ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,i){return this.getViewBounds(e,SS,xS),i.subVectors(xS,SS)}setViewOffset(e,i,r,l,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ih*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;f+=d.offsetX*l/m,i-=d.offsetY*r/p,l*=d.width/m,r*=d.height/p}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class Ix extends Px{constructor(e=-1,i=1,r=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=r-e,d=r+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,d=f+p*this.view.width,h-=S*this.view.offsetY,m=h-S*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class aR extends iR{constructor(){super(new Ix(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sR extends Ox{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.target=new Wn,this.shadow=new aR}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class rR extends Ox{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const oo=-90,lo=1;class $p extends Wn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Xi(oo,lo,e,i);l.layers=this.layers,this.add(l);const f=new Xi(oo,lo,e,i);f.layers=this.layers,this.add(f);const d=new Xi(oo,lo,e,i);d.layers=this.layers,this.add(d);const h=new Xi(oo,lo,e,i);h.layers=this.layers,this.add(h);const m=new Xi(oo,lo,e,i);m.layers=this.layers,this.add(m);const p=new Xi(oo,lo,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,f,d,h,m]=i;for(const p of i)this.remove(p);if(e===qi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Ol)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,m,p,S]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const D=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(r,1,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(r,2,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(r,3,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(r,4,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),r.texture.mipmapsAutoUpdate=D,e.setRenderTarget(r,5,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,S),e.setRenderTarget(_,v,E),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class oR extends Xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function MS(s,e,i,r){const l=lR(r);switch(i){case vx:return s*e;case xx:return s*e/l.components*l.byteLength;case fm:return s*e/l.components*l.byteLength;case nr:return s*e*2/l.components*l.byteLength;case dm:return s*e*2/l.components*l.byteLength;case Sx:return s*e*3/l.components*l.byteLength;case ua:return s*e*4/l.components*l.byteLength;case hm:return s*e*4/l.components*l.byteLength;case Uc:case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pc:case Ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yp:case bp:return Math.max(s,16)*Math.max(e,8)/4;case Mp:case Ep:return Math.max(s,8)*Math.max(e,8)/2;case Tp:case Ap:case Cp:case wp:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Rp:case Vc:case Np:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dp:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lp:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Up:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Op:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Pp:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ip:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Bp:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fp:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case zp:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Hp:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Gp:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Vp:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case kp:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Xp:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Wp:case qp:case Yp:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Zp:case Kp:return Math.ceil(s/4)*Math.ceil(e/4)*8;case kc:case jp:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function lR(s){switch(s){case vi:case px:return{byteLength:1,components:1};case Ul:case mx:case da:return{byteLength:2,components:1};case um:case cm:return{byteLength:2,components:4};case fa:case lm:case la:return{byteLength:4,components:1};case gx:case _x:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:om}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=om);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bx(){let s=null,e=!1,i=null,r=null;function l(f,d){r=s.requestAnimationFrame(l),i(f,d)}return{start:function(){e!==!0&&i!==null&&s!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){s=f}}}function uR(s){const e=new WeakMap;function i(h,m){const p=h.array,S=h.usage,_=p.byteLength,v=s.createBuffer();s.bindBuffer(m,v),s.bufferData(m,p,S),h.onUploadCallback();let E;if(p instanceof Float32Array)E=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=s.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?E=s.HALF_FLOAT:E=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=s.SHORT;else if(p instanceof Uint32Array)E=s.UNSIGNED_INT;else if(p instanceof Int32Array)E=s.INT;else if(p instanceof Int8Array)E=s.BYTE;else if(p instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,m,p){const S=m.array,_=m.updateRanges;if(s.bindBuffer(p,h),_.length===0)s.bufferSubData(p,0,S);else{_.sort((E,T)=>E.start-T.start);let v=0;for(let E=1;E<_.length;E++){const T=_[v],D=_[E];D.start<=T.start+T.count+1?T.count=Math.max(T.count,D.start+D.count-T.start):(++v,_[v]=D)}_.length=v+1;for(let E=0,T=_.length;E<T;E++){const D=_[E];s.bufferSubData(p,D.start*S.BYTES_PER_ELEMENT,S,D.start,D.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(s.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const S=e.get(h);(!S||S.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,m),p.version=h.version}}return{get:l,remove:f,update:d}}var cR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fR=`#ifdef USE_ALPHAHASH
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
#endif`,dR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gR=`#ifdef USE_AOMAP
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
#endif`,_R=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vR=`#ifdef USE_BATCHING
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
#endif`,SR=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,MR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yR=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ER=`#ifdef USE_IRIDESCENCE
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
#endif`,bR=`#ifdef USE_BUMPMAP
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
#endif`,TR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,AR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,RR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,CR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,NR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,DR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,LR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,UR=`#define PI 3.141592653589793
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
} // validated`,OR=`vec3 transformedNormal = objectNormal;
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
#endif`,PR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,IR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,FR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zR="gl_FragColor = linearToOutputTexel( gl_FragColor );",HR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,GR=`#ifdef USE_ENVMAP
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
#endif`,VR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kR=`#ifdef USE_ENVMAP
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
#endif`,XR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WR=`#ifdef USE_ENVMAP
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
#endif`,qR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ZR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,KR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jR=`#ifdef USE_GRADIENTMAP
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
}`,QR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,JR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$R=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tC=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,eC=`#ifdef USE_ENVMAP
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
#endif`,nC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,aC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rC=`PhysicalMaterial material;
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
#endif`,oC=`uniform sampler2D dfgLUT;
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
}`,lC=`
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
#endif`,uC=`#if defined( RE_IndirectDiffuse )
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
#endif`,cC=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fC=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_C=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,SC=`#if defined( USE_POINTS_UV )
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
#endif`,xC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,EC=`#if defined( USE_MORPHCOLORS )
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
#endif`,bC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TC=`#ifdef USE_MORPHTARGETS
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
#endif`,AC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,CC=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,LC=`#ifdef USE_NORMALMAP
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
#endif`,UC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,OC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,PC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,IC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FC=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,XC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WC=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qC=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,YC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ZC=`float getShadowMask() {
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
}`,KC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jC=`#ifdef USE_SKINNING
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
#endif`,QC=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JC=`#ifdef USE_SKINNING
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
#endif`,$C=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i3=`#ifdef USE_TRANSMISSION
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
#endif`,a3=`#ifdef USE_TRANSMISSION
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
#endif`,s3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c3=`uniform sampler2D t2D;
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
}`,f3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d3=`uniform float backgroundBlurriness;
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
}`,h3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m3=`#include <common>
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
}`,g3=`#if DEPTH_PACKING == 3200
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
}`,_3=`#define DISTANCE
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
}`,v3=`#define DISTANCE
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
}`,S3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M3=`uniform float scale;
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
}`,y3=`uniform vec3 diffuse;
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
}`,E3=`#include <common>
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
}`,b3=`uniform vec3 diffuse;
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
}`,T3=`#define LAMBERT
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
}`,A3=`#define LAMBERT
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
}`,R3=`#define MATCAP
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
}`,C3=`#define MATCAP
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
}`,w3=`#define NORMAL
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
}`,N3=`#define NORMAL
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
}`,D3=`#define PHONG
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
}`,L3=`#define PHONG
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
}`,U3=`#define STANDARD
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
}`,O3=`#define STANDARD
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
}`,P3=`#define TOON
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
}`,I3=`#define TOON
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
}`,B3=`uniform float size;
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
}`,F3=`uniform vec3 diffuse;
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
}`,z3=`#include <common>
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
}`,H3=`uniform vec3 color;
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
}`,G3=`uniform float rotation;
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
}`,V3=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:cR,alphahash_pars_fragment:fR,alphamap_fragment:dR,alphamap_pars_fragment:hR,alphatest_fragment:pR,alphatest_pars_fragment:mR,aomap_fragment:gR,aomap_pars_fragment:_R,batching_pars_vertex:vR,batching_vertex:SR,begin_vertex:xR,beginnormal_vertex:MR,bsdfs:yR,iridescence_fragment:ER,bumpmap_pars_fragment:bR,clipping_planes_fragment:TR,clipping_planes_pars_fragment:AR,clipping_planes_pars_vertex:RR,clipping_planes_vertex:CR,color_fragment:wR,color_pars_fragment:NR,color_pars_vertex:DR,color_vertex:LR,common:UR,defaultnormal_vertex:OR,displacementmap_pars_vertex:PR,displacementmap_vertex:IR,emissivemap_fragment:BR,emissivemap_pars_fragment:FR,colorspace_fragment:zR,colorspace_pars_fragment:HR,envmap_fragment:GR,envmap_common_pars_fragment:VR,envmap_pars_fragment:kR,envmap_pars_vertex:XR,envmap_physical_pars_fragment:eC,envmap_vertex:WR,fog_vertex:qR,fog_pars_vertex:YR,fog_fragment:ZR,fog_pars_fragment:KR,gradientmap_pars_fragment:jR,lightmap_pars_fragment:QR,lights_lambert_fragment:JR,lights_lambert_pars_fragment:$R,lights_pars_begin:tC,lights_toon_fragment:nC,lights_toon_pars_fragment:iC,lights_phong_fragment:aC,lights_phong_pars_fragment:sC,lights_physical_fragment:rC,lights_physical_pars_fragment:oC,lights_fragment_begin:lC,lights_fragment_maps:uC,lights_fragment_end:cC,lightprobes_pars_fragment:fC,logdepthbuf_fragment:dC,logdepthbuf_pars_fragment:hC,logdepthbuf_pars_vertex:pC,logdepthbuf_vertex:mC,map_fragment:gC,map_pars_fragment:_C,map_particle_fragment:vC,map_particle_pars_fragment:SC,metalnessmap_fragment:xC,metalnessmap_pars_fragment:MC,morphinstance_vertex:yC,morphcolor_vertex:EC,morphnormal_vertex:bC,morphtarget_pars_vertex:TC,morphtarget_vertex:AC,normal_fragment_begin:RC,normal_fragment_maps:CC,normal_pars_fragment:wC,normal_pars_vertex:NC,normal_vertex:DC,normalmap_pars_fragment:LC,clearcoat_normal_fragment_begin:UC,clearcoat_normal_fragment_maps:OC,clearcoat_pars_fragment:PC,iridescence_pars_fragment:IC,opaque_fragment:BC,packing:FC,premultiplied_alpha_fragment:zC,project_vertex:HC,dithering_fragment:GC,dithering_pars_fragment:VC,roughnessmap_fragment:kC,roughnessmap_pars_fragment:XC,shadowmap_pars_fragment:WC,shadowmap_pars_vertex:qC,shadowmap_vertex:YC,shadowmask_pars_fragment:ZC,skinbase_vertex:KC,skinning_pars_vertex:jC,skinning_vertex:QC,skinnormal_vertex:JC,specularmap_fragment:$C,specularmap_pars_fragment:t3,tonemapping_fragment:e3,tonemapping_pars_fragment:n3,transmission_fragment:i3,transmission_pars_fragment:a3,uv_pars_fragment:s3,uv_pars_vertex:r3,uv_vertex:o3,worldpos_vertex:l3,background_vert:u3,background_frag:c3,backgroundCube_vert:f3,backgroundCube_frag:d3,cube_vert:h3,cube_frag:p3,depth_vert:m3,depth_frag:g3,distance_vert:_3,distance_frag:v3,equirect_vert:S3,equirect_frag:x3,linedashed_vert:M3,linedashed_frag:y3,meshbasic_vert:E3,meshbasic_frag:b3,meshlambert_vert:T3,meshlambert_frag:A3,meshmatcap_vert:R3,meshmatcap_frag:C3,meshnormal_vert:w3,meshnormal_frag:N3,meshphong_vert:D3,meshphong_frag:L3,meshphysical_vert:U3,meshphysical_frag:O3,meshtoon_vert:P3,meshtoon_frag:I3,points_vert:B3,points_frag:F3,shadow_vert:z3,shadow_frag:H3,sprite_vert:G3,sprite_frag:V3},Vt={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},oa={basic:{uniforms:Qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Qn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Qn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Le(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Qn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Qn([Vt.points,Vt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Qn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Qn([Vt.common,Vt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Qn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Qn([Vt.sprite,Vt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:Qn([Vt.common,Vt.displacementmap,{referencePosition:{value:new ft},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:Qn([Vt.lights,Vt.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};oa.physical={uniforms:Qn([oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};const Nc={r:0,b:0,g:0},k3=new un,Fx=new de;Fx.set(-1,0,0,0,1,0,0,0,1);function X3(s,e,i,r,l,f){const d=new Le(0);let h=l===!0?0:1,m,p,S=null,_=0,v=null;function E(w){let O=w.isScene===!0?w.background:null;if(O&&O.isTexture){const L=w.backgroundBlurriness>0;O=e.get(O,L)}return O}function T(w){let O=!1;const L=E(w);L===null?x(d,h):L&&L.isColor&&(x(L,1),O=!0);const B=s.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,f):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(s.autoClear||O)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function D(w,O){const L=E(O);L&&L.isCubeTexture?(p===void 0&&(p=new za(new yo(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:xo(oa.backgroundCube.uniforms),vertexShader:oa.backgroundCube.vertexShader,fragmentShader:oa.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(B,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=L,p.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(k3.makeRotationFromEuler(O.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Fx),p.material.toneMapped=Ce.getTransfer(L.colorSpace)!==qe,(S!==L||_!==L.version||v!==s.toneMapping)&&(p.material.needsUpdate=!0,S=L,_=L.version,v=s.toneMapping),p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null)):L&&L.isTexture&&(m===void 0&&(m=new za(new Jc(2,2),new ir({name:"BackgroundMaterial",uniforms:xo(oa.background.uniforms),vertexShader:oa.background.vertexShader,fragmentShader:oa.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=L,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.toneMapped=Ce.getTransfer(L.colorSpace)!==qe,L.matrixAutoUpdate===!0&&L.updateMatrix(),m.material.uniforms.uvTransform.value.copy(L.matrix),(S!==L||_!==L.version||v!==s.toneMapping)&&(m.material.needsUpdate=!0,S=L,_=L.version,v=s.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null))}function x(w,O){w.getRGB(Nc,Ux(s)),i.buffers.color.setClear(Nc.r,Nc.g,Nc.b,O,f)}function M(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(w,O=1){d.set(w),h=O,x(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(w){h=w,x(d,h)},render:T,addToRenderList:D,dispose:M}}function W3(s,e){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=v(null);let f=l,d=!1;function h(Y,J,ht,X,et){let Z=!1;const V=_(Y,X,ht,J);f!==V&&(f=V,p(f.object)),Z=E(Y,X,ht,et),Z&&T(Y,X,ht,et),et!==null&&e.update(et,s.ELEMENT_ARRAY_BUFFER),(Z||d)&&(d=!1,L(Y,J,ht,X),et!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(et).buffer))}function m(){return s.createVertexArray()}function p(Y){return s.bindVertexArray(Y)}function S(Y){return s.deleteVertexArray(Y)}function _(Y,J,ht,X){const et=X.wireframe===!0;let Z=r[J.id];Z===void 0&&(Z={},r[J.id]=Z);const V=Y.isInstancedMesh===!0?Y.id:0;let ct=Z[V];ct===void 0&&(ct={},Z[V]=ct);let at=ct[ht.id];at===void 0&&(at={},ct[ht.id]=at);let ot=at[et];return ot===void 0&&(ot=v(m()),at[et]=ot),ot}function v(Y){const J=[],ht=[],X=[];for(let et=0;et<i;et++)J[et]=0,ht[et]=0,X[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:ht,attributeDivisors:X,object:Y,attributes:{},index:null}}function E(Y,J,ht,X){const et=f.attributes,Z=J.attributes;let V=0;const ct=ht.getAttributes();for(const at in ct)if(ct[at].location>=0){const Mt=et[at];let Xt=Z[at];if(Xt===void 0&&(at==="instanceMatrix"&&Y.instanceMatrix&&(Xt=Y.instanceMatrix),at==="instanceColor"&&Y.instanceColor&&(Xt=Y.instanceColor)),Mt===void 0||Mt.attribute!==Xt||Xt&&Mt.data!==Xt.data)return!0;V++}return f.attributesNum!==V||f.index!==X}function T(Y,J,ht,X){const et={},Z=J.attributes;let V=0;const ct=ht.getAttributes();for(const at in ct)if(ct[at].location>=0){let Mt=Z[at];Mt===void 0&&(at==="instanceMatrix"&&Y.instanceMatrix&&(Mt=Y.instanceMatrix),at==="instanceColor"&&Y.instanceColor&&(Mt=Y.instanceColor));const Xt={};Xt.attribute=Mt,Mt&&Mt.data&&(Xt.data=Mt.data),et[at]=Xt,V++}f.attributes=et,f.attributesNum=V,f.index=X}function D(){const Y=f.newAttributes;for(let J=0,ht=Y.length;J<ht;J++)Y[J]=0}function x(Y){M(Y,0)}function M(Y,J){const ht=f.newAttributes,X=f.enabledAttributes,et=f.attributeDivisors;ht[Y]=1,X[Y]===0&&(s.enableVertexAttribArray(Y),X[Y]=1),et[Y]!==J&&(s.vertexAttribDivisor(Y,J),et[Y]=J)}function w(){const Y=f.newAttributes,J=f.enabledAttributes;for(let ht=0,X=J.length;ht<X;ht++)J[ht]!==Y[ht]&&(s.disableVertexAttribArray(ht),J[ht]=0)}function O(Y,J,ht,X,et,Z,V){V===!0?s.vertexAttribIPointer(Y,J,ht,et,Z):s.vertexAttribPointer(Y,J,ht,X,et,Z)}function L(Y,J,ht,X){D();const et=X.attributes,Z=ht.getAttributes(),V=J.defaultAttributeValues;for(const ct in Z){const at=Z[ct];if(at.location>=0){let ot=et[ct];if(ot===void 0&&(ct==="instanceMatrix"&&Y.instanceMatrix&&(ot=Y.instanceMatrix),ct==="instanceColor"&&Y.instanceColor&&(ot=Y.instanceColor)),ot!==void 0){const Mt=ot.normalized,Xt=ot.itemSize,ie=e.get(ot);if(ie===void 0)continue;const N=ie.buffer,$=ie.type,xt=ie.bytesPerElement,Et=$===s.INT||$===s.UNSIGNED_INT||ot.gpuType===lm;if(ot.isInterleavedBufferAttribute){const bt=ot.data,Ht=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,ae=ot.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let yt=0;yt<at.locationSize;yt++)M(at.location+yt,bt.meshPerAttribute);Y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let yt=0;yt<at.locationSize;yt++)x(at.location+yt);s.bindBuffer(s.ARRAY_BUFFER,N);for(let yt=0;yt<at.locationSize;yt++)O(at.location+yt,Xt/at.locationSize,$,Mt,Ht*xt,(ae+Xt/at.locationSize*yt)*xt,Et)}else{if(ot.isInstancedBufferAttribute){for(let bt=0;bt<at.locationSize;bt++)M(at.location+bt,ot.meshPerAttribute);Y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let bt=0;bt<at.locationSize;bt++)x(at.location+bt);s.bindBuffer(s.ARRAY_BUFFER,N);for(let bt=0;bt<at.locationSize;bt++)O(at.location+bt,Xt/at.locationSize,$,Mt,Xt*xt,Xt/at.locationSize*bt*xt,Et)}}else if(V!==void 0){const Mt=V[ct];if(Mt!==void 0)switch(Mt.length){case 2:s.vertexAttrib2fv(at.location,Mt);break;case 3:s.vertexAttrib3fv(at.location,Mt);break;case 4:s.vertexAttrib4fv(at.location,Mt);break;default:s.vertexAttrib1fv(at.location,Mt)}}}}w()}function B(){W();for(const Y in r){const J=r[Y];for(const ht in J){const X=J[ht];for(const et in X){const Z=X[et];for(const V in Z)S(Z[V].object),delete Z[V];delete X[et]}}delete r[Y]}}function P(Y){if(r[Y.id]===void 0)return;const J=r[Y.id];for(const ht in J){const X=J[ht];for(const et in X){const Z=X[et];for(const V in Z)S(Z[V].object),delete Z[V];delete X[et]}}delete r[Y.id]}function y(Y){for(const J in r){const ht=r[J];for(const X in ht){const et=ht[X];if(et[Y.id]===void 0)continue;const Z=et[Y.id];for(const V in Z)S(Z[V].object),delete Z[V];delete et[Y.id]}}}function b(Y){for(const J in r){const ht=r[J],X=Y.isInstancedMesh===!0?Y.id:0,et=ht[X];if(et!==void 0){for(const Z in et){const V=et[Z];for(const ct in V)S(V[ct].object),delete V[ct];delete et[Z]}delete ht[X],Object.keys(ht).length===0&&delete r[J]}}}function W(){k(),d=!0,f!==l&&(f=l,p(f.object))}function k(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:W,resetDefaultState:k,dispose:B,releaseStatesOfGeometry:P,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:D,enableAttribute:x,disableUnusedAttributes:w}}function q3(s,e,i){let r;function l(m){r=m}function f(m,p){s.drawArrays(r,m,p),i.update(p,r,1)}function d(m,p,S){S!==0&&(s.drawArraysInstanced(r,m,p,S),i.update(p,r,S))}function h(m,p,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,p,0,S);let v=0;for(let E=0;E<S;E++)v+=p[E];i.update(v,r,1)}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function Y3(s,e,i,r){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(y){return!(y!==ua&&r.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(y){const b=y===da&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==vi&&y!==la&&!b&&r.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function m(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const S=m(p);S!==p&&(fe("WebGLRenderer:",p,"not supported, using",S,"instead."),p=S);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),M=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),O=s.getParameter(s.MAX_VARYING_VECTORS),L=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=s.getParameter(s.MAX_SAMPLES),P=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:E,maxVertexTextures:T,maxTextureSize:D,maxCubemapSize:x,maxAttributes:M,maxVertexUniforms:w,maxVaryings:O,maxFragmentUniforms:L,maxSamples:B,samples:P}}function Z3(s){const e=this;let i=null,r=0,l=!1,f=!1;const d=new xs,h=new de,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const E=_.length!==0||v||r!==0||l;return l=v,r=_.length,E},this.beginShadows=function(){f=!0,S(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,v){i=S(_,v,0)},this.setState=function(_,v,E){const T=_.clippingPlanes,D=_.clipIntersection,x=_.clipShadows,M=s.get(_);if(!l||T===null||T.length===0||f&&!x)f?S(null):p();else{const w=f?0:r,O=w*4;let L=M.clippingState||null;m.value=L,L=S(T,v,O,E);for(let B=0;B!==O;++B)L[B]=i[B];M.clippingState=L,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=w}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function S(_,v,E,T){const D=_!==null?_.length:0;let x=null;if(D!==0){if(x=m.value,T!==!0||x===null){const M=E+D*4,w=v.matrixWorldInverse;h.getNormalMatrix(w),(x===null||x.length<M)&&(x=new Float32Array(M));for(let O=0,L=E;O!==D;++O,L+=4)d.copy(_[O]).applyMatrix4(w,h),d.normal.toArray(x,L),x[L+3]=d.constant}m.value=x,m.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,x}}class vm extends ca{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new Nx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new yo(5,5,5),f=new ir({name:"CubemapFromEquirect",uniforms:xo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ri,blending:fo});f.uniforms.tEquirect.value=i;const d=new za(l,f),h=i.minFilter;return i.minFilter===Es&&(i.minFilter=si),new $p(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,l);e.setRenderTarget(f)}}const yS=256,K3=3,j3=20,zx=256,Hx=16,Q3=3,J3=new ft,$3=new Le;class Yc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $p(1,10,null),this._boxMesh=new za(new yo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,r=.1,l=100,f={}){const{size:d=256,position:h=J3}=f,m=this._renderer;this._setSize(d);const p=this._allocateTarget(),S=this._getSourceTarget(!0);i>0&&(S.texture.mipmapsAutoUpdate=!1);const _=m.autoClear,v=m.autoClearColor,E=m.autoClearDepth,T=m.autoClearStencil,D=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,D===null&&(e.background=m.getClearColor($3));const x=new $p(r,l,S);return x.position.copy(h),x.update(m,e),m.autoClear=_,m.autoClearColor=v,m.autoClearDepth=E,m.autoClearStencil=T,e.background=D,i>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=TS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(yS,M1(e))}_fromTexture(e,i){e.mapping===_o||e.mapping===Ll?this._setSize(e.image.length===0?yS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,i=ES(e,!1,!1),r=Math.log2(e)-K3;for(let l=0;l<=r;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=ES(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,r){const l=this._boxMesh,f=this._cubeCamera;l.material=r,f.renderTarget=e,f.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),f.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===_o||e.mapping===Ll?(this._cubemapMaterial===null&&(this._cubemapMaterial=TS()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bS()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tw(),this._integrationMaterial=ew());const i=this._cubeSize,r=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/Hx);for(let d=0;d<=r;d++){const h=Yc.lodToRoughness(d,r);if(d>r-Q3)f.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const m=h>0?Math.log2(i)+.5*Math.log2(6/(zx*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=m,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=nw());const r=this._blurMaterial,l=r.uniforms,f=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=f.texture,this._renderCube(e,0,r),l.envMap.value=e.texture,this._renderCube(f,0,r)}}function ES(s,e,i){return new vm(s,{minFilter:Es,generateMipmaps:e,type:da,colorSpace:Xc,depthBuffer:i})}function Vl(s,e,i){return new ir({name:s,uniforms:e,vertexShader:Se.cube_vert,fragmentShader:i,side:ri,blending:fo,depthTest:!1,depthWrite:!1})}function tw(){return Vl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zx}u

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
	`)}function ew(){return Vl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hx}},`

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
	`)}function nw(){return Vl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j3}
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
	`)}function bS(){return Vl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function TS(){return Vl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iw(s){let e=new WeakMap,i=new WeakMap,r=null;function l(v,E=!1){return v==null?null:E?d(v):f(v)}function f(v){if(v&&v.isTexture){const E=v.mapping;if(E===Lh||E===Uh)if(e.has(v)){const T=e.get(v).texture;return h(T,v.mapping)}else{const T=v.image;if(T&&T.height>0){const D=new vm(T.height);return D.fromEquirectangularTexture(s,v),e.set(v,D),v.addEventListener("dispose",p),h(D.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const E=v.mapping,T=E===Lh||E===Uh,D=E===_o||E===Ll;if(T||D){let x=i.get(v);const M=x!==void 0?x.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==M)return r===null&&(r=new Yc(s)),x=T?r.fromEquirectangular(v,x):r.fromCubemap(v,x),x.texture.pmremVersion=v.pmremVersion,i.set(v,x),x.texture;if(x!==void 0)return x.texture;{const w=v.image;return T&&w&&w.height>0||D&&w&&m(w)?(r===null&&(r=new Yc(s)),x=T?r.fromEquirectangular(v):r.fromCubemap(v),x.texture.pmremVersion=v.pmremVersion,i.set(v,x),v.addEventListener("dispose",S),x.texture):null}}}return v}function h(v,E){return E===Lh?v.mapping=_o:E===Uh&&(v.mapping=Ll),v}function m(v){let E=0;const T=6;for(let D=0;D<T;D++)v[D]!==void 0&&E++;return E===T}function p(v){const E=v.target;E.removeEventListener("dispose",p);const T=e.get(E);T!==void 0&&(e.delete(E),T.dispose())}function S(v){const E=v.target;E.removeEventListener("dispose",S);const T=i.get(E);T!==void 0&&(i.delete(E),T.dispose())}function _(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:_}}function aw(s){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=s.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Bc("WebGLRenderer: "+r+" extension not supported."),l}}}function sw(s,e,i,r){const l={},f=new WeakMap,d=new FinalizationRegistry(T=>delete l[T]);function h(T){m(T.target)}function m(T){T.index!==null&&e.remove(T.index);for(const x in T.attributes)e.remove(T.attributes[x]);T.removeEventListener("dispose",h),delete l[T.id],d.unregister(T);const D=f.get(T);D&&(e.remove(D),f.delete(T)),r.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function p(T,D){return l[D.id]!==void 0||(D.addEventListener("dispose",h),l[D.id]=new WeakRef(D),d.register(D,D.id,D),i.memory.geometries++),D}function S(T){const D=T.attributes;for(const x in D)e.update(D[x],s.ARRAY_BUFFER)}function _(T){const D=T.index,x=T.attributes.position;let M=0;if(x===void 0)return;const w=D!==null?D.array.length:x.array.length/3-1,O=x.count>=65535?wx:Cx,L=new O(Math.ceil(w/3)*6,1),B=L.array;if(D!==null){const y=D.array;M=D.version;for(let b=0,W=0;b<w;b+=3){const k=y[b+0],Y=y[b+1],J=y[b+2];B[W++]=k,B[W++]=Y,B[W++]=Y,B[W++]=J,B[W++]=J,B[W++]=k}}else{M=x.version;for(let y=0,b=0;y<w;y+=3){const W=y+0,k=y+1,Y=y+2;B[b++]=W,B[b++]=k,B[b++]=k,B[b++]=Y,B[b++]=Y,B[b++]=W}}L.version=M;const P=f.get(T);P&&e.remove(P),f.set(T,L)}function v(T){const D=f.get(T);if(D){const x=T.index;x!==null&&D.version<x.version&&_(T)}else _(T);return f.get(T)}function E(){for(const T in l){const D=l[T].deref();D!==void 0&&m(D)}}return{get:p,update:S,getWireframeAttribute:v,dispose:E}}function rw(s,e,i){let r;function l(_){r=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function m(_,v){s.drawElements(r,v,f,_*d),i.update(v,r,1)}function p(_,v,E){E!==0&&(s.drawElementsInstanced(r,v,f,_*d,E),i.update(v,r,E))}function S(_,v,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,f,_,0,E);let D=0;for(let x=0;x<E;x++)D+=v[x];i.update(D,r,1)}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=S}function ow(s){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(i.calls++,d){case s.TRIANGLES:i.triangles+=h*(f/3);break;case s.LINES:i.lines+=h*(f/2);break;case s.LINE_STRIP:i.lines+=h*(f-1);break;case s.LINE_LOOP:i.lines+=h*f;break;case s.POINTS:i.points+=h*f;break;default:Fe("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function lw(s,e,i){const r=new WeakMap,l=new ln;function f(d,h,m){const p=d.morphTargetInfluences,S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=S!==void 0?S.length:0;let v=r.get(h);if(v===void 0||v.count!==_){let k=function(){b.dispose(),r.delete(h),h.removeEventListener("dispose",k)};var E=k;v!==void 0&&v.texture.dispose();const T=h.morphAttributes.position!==void 0,D=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let L=0;T===!0&&(L=1),D===!0&&(L=2),x===!0&&(L=3);let B=h.attributes.position.count*L,P=1;B>e.maxTextureSize&&(P=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const y=new Float32Array(B*P*4*_),b=new Tx(y,B,P,_);b.type=la,b.needsUpdate=!0;const W=L*4;for(let Y=0;Y<_;Y++){const J=M[Y],ht=w[Y],X=O[Y],et=B*P*4*Y;for(let Z=0;Z<J.count;Z++){const V=Z*W;T===!0&&(l.fromBufferAttribute(J,Z),y[et+V+0]=l.x,y[et+V+1]=l.y,y[et+V+2]=l.z,y[et+V+3]=0),D===!0&&(l.fromBufferAttribute(ht,Z),y[et+V+4]=l.x,y[et+V+5]=l.y,y[et+V+6]=l.z,y[et+V+7]=0),x===!0&&(l.fromBufferAttribute(X,Z),y[et+V+8]=l.x,y[et+V+9]=l.y,y[et+V+10]=l.z,y[et+V+11]=X.itemSize===4?l.w:1)}}v={count:_,texture:b,size:new Ue(B,P)},r.set(h,v),h.addEventListener("dispose",k)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",d.morphTexture,i);else{let T=0;for(let x=0;x<p.length;x++)T+=p[x];const D=h.morphTargetsRelative?1:1-T;m.getUniforms().setValue(s,"morphTargetBaseInfluence",D),m.getUniforms().setValue(s,"morphTargetInfluences",p)}m.getUniforms().setValue(s,"morphTargetsTexture",v.texture,i),m.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:f}}function uw(s,e,i,r,l){let f=new WeakMap;function d(p){const S=l.render.frame,_=p.geometry,v=e.get(p,_);if(f.get(v)!==S&&(e.update(v),f.set(v,S)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),f.get(p)!==S&&(i.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,s.ARRAY_BUFFER),f.set(p,S))),p.isSkinnedMesh){const E=p.skeleton;f.get(E)!==S&&(E.update(),f.set(E,S))}return v}function h(){f=new WeakMap}function m(p){const S=p.target;S.removeEventListener("dispose",m),r.releaseStatesOfObject(S),i.remove(S.instanceMatrix),S.instanceColor!==null&&i.remove(S.instanceColor)}return{update:d,dispose:h}}const cw={[rx]:"LINEAR_TONE_MAPPING",[ox]:"REINHARD_TONE_MAPPING",[lx]:"CINEON_TONE_MAPPING",[ux]:"ACES_FILMIC_TONE_MAPPING",[fx]:"AGX_TONE_MAPPING",[dx]:"NEUTRAL_TONE_MAPPING",[cx]:"CUSTOM_TONE_MAPPING"};function fw(s,e,i,r,l,f){const d=new ca(e,i,{type:s,depthBuffer:l,stencilBuffer:f,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,m=null,p=null;const S=new sr;S.setAttribute("position",new Fa([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new Fa([0,2,0,0,2,0],2));const _=new $1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new za(S,_),E=new Ix(-1,1,1,-1,0,1);let T=null,D=null,x=!1,M,w=null,O=[],L=!1;this.setSize=function(B,P){d.setSize(B,P),h!==null&&h.setSize(B,P),m!==null&&m.setSize(B,P);for(let y=0;y<O.length;y++){const b=O[y];b.setSize&&b.setSize(B,P)}},this.setEffects=function(B){O=B,L=O.length>0&&O[0].isRenderPass===!0;const P=d.width,y=d.height;O.length>0&&h===null&&(h=new ca(P,y,{type:da,depthBuffer:!1,stencilBuffer:!1}),m=new ca(P,y,{type:da,depthBuffer:!1,stencilBuffer:!1}));const b=l===!0&&O.some(W=>W.needsDepthTexture===!0);b!==(d.depthTexture!==null)&&(b===!0&&p===null&&(p=new So(P,y),f===!0&&(p.format=bs,p.type=vo)),d.dispose(),d.depthTexture=b?p:null,d.resolveDepthBuffer=b,d.storeMultisampledDepthBuffer=b);for(let W=0;W<O.length;W++){const k=O[W];k.setSize&&k.setSize(P,y),b&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(p)}},this.begin=function(B,P){if(x||B.toneMapping===Ia&&O.length===0)return!1;if(w=P,P!==null){const y=P.width,b=P.height;(d.width!==y||d.height!==b)&&this.setSize(y,b)}return L===!1&&B.setRenderTarget(d),M=B.toneMapping,B.toneMapping=Ia,!0},this.hasRenderPass=function(){return L},this.end=function(B,P){B.toneMapping=M,x=!0;let y=d,b=h;for(let W=0;W<O.length;W++){const k=O[W];k.enabled!==!1&&(k.render(B,b,y,P),k.needsSwap!==!1&&(y=b,b=b===h?m:h))}if(T!==B.outputColorSpace||D!==B.toneMapping){T=B.outputColorSpace,D=B.toneMapping,_.defines={},Ce.getTransfer(T)===qe&&(_.defines.SRGB_TRANSFER="");const W=cw[D];W&&(_.defines[W]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=y.texture,B.setRenderTarget(w),B.render(v,E),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),m!==null&&m.dispose(),S.dispose(),_.dispose()}}const Gx=new Jn,Vx=new So(1,1),kx=new Dx(1),Xx=new Tx,Wx=new w1,qx=new Nx,AS=[],RS=[],CS=new Float32Array(16),wS=new Float32Array(9),NS=new Float32Array(4);function Eo(s,e,i){const r=s[0];if(r<=0||r>0)return s;const l=e*i;let f=AS[l];if(f===void 0&&(f=new Float32Array(l),AS[l]=f),e!==0){r.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,s[d].toArray(f,h)}return f}function En(s,e){if(s.length!==e.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==e[i])return!1;return!0}function bn(s,e){for(let i=0,r=e.length;i<r;i++)s[i]=e[i]}function $c(s,e){let i=RS[e];i===void 0&&(i=new Int32Array(e),RS[e]=i);for(let r=0;r!==e;++r)i[r]=s.allocateTextureUnit();return i}function dw(s,e){const i=this.cache;i[0]!==e&&(s.uniform1f(this.addr,e),i[0]=e)}function hw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;s.uniform2fv(this.addr,e),bn(i,e)}}function pw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(En(i,e))return;s.uniform3fv(this.addr,e),bn(i,e)}}function mw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;s.uniform4fv(this.addr,e),bn(i,e)}}function gw(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;s.uniformMatrix2fv(this.addr,!1,e),bn(i,e)}else{if(En(i,r))return;NS.set(r),s.uniformMatrix2fv(this.addr,!1,NS),bn(i,r)}}function _w(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;s.uniformMatrix3fv(this.addr,!1,e),bn(i,e)}else{if(En(i,r))return;wS.set(r),s.uniformMatrix3fv(this.addr,!1,wS),bn(i,r)}}function vw(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;s.uniformMatrix4fv(this.addr,!1,e),bn(i,e)}else{if(En(i,r))return;CS.set(r),s.uniformMatrix4fv(this.addr,!1,CS),bn(i,r)}}function Sw(s,e){const i=this.cache;i[0]!==e&&(s.uniform1i(this.addr,e),i[0]=e)}function xw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;s.uniform2iv(this.addr,e),bn(i,e)}}function Mw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;s.uniform3iv(this.addr,e),bn(i,e)}}function yw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;s.uniform4iv(this.addr,e),bn(i,e)}}function Ew(s,e){const i=this.cache;i[0]!==e&&(s.uniform1ui(this.addr,e),i[0]=e)}function bw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;s.uniform2uiv(this.addr,e),bn(i,e)}}function Tw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;s.uniform3uiv(this.addr,e),bn(i,e)}}function Aw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;s.uniform4uiv(this.addr,e),bn(i,e)}}function tf(s){return s.version===0&&(s.compareFunction=Ex,s.needsUpdate=!0),s}function Rw(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let f;this.type===s.SAMPLER_2D_SHADOW?f=tf(Vx):f=Gx,i.setTexture2D(e||f,l)}function Cw(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||Wx,l)}function ww(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let f;this.type===s.SAMPLER_CUBE_SHADOW?f=tf(kx):f=qx,i.setTextureCube(e||f,l)}function Nw(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||Xx,l)}function Dw(s){switch(s){case 5126:return dw;case 35664:return hw;case 35665:return pw;case 35666:return mw;case 35674:return gw;case 35675:return _w;case 35676:return vw;case 5124:case 35670:return Sw;case 35667:case 35671:return xw;case 35668:case 35672:return Mw;case 35669:case 35673:return yw;case 5125:return Ew;case 36294:return bw;case 36295:return Tw;case 36296:return Aw;case 35678:case 36198:case 36298:case 36306:case 35682:return Rw;case 35679:case 36299:case 36307:return Cw;case 35680:case 36300:case 36308:case 36293:return ww;case 36289:case 36303:case 36311:case 36292:return Nw}}function Lw(s,e){s.uniform1fv(this.addr,e)}function Uw(s,e){const i=Eo(e,this.size,2);s.uniform2fv(this.addr,i)}function Ow(s,e){const i=Eo(e,this.size,3);s.uniform3fv(this.addr,i)}function Pw(s,e){const i=Eo(e,this.size,4);s.uniform4fv(this.addr,i)}function Iw(s,e){const i=Eo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function Bw(s,e){const i=Eo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function Fw(s,e){const i=Eo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function zw(s,e){s.uniform1iv(this.addr,e)}function Hw(s,e){s.uniform2iv(this.addr,e)}function Gw(s,e){s.uniform3iv(this.addr,e)}function Vw(s,e){s.uniform4iv(this.addr,e)}function kw(s,e){s.uniform1uiv(this.addr,e)}function Xw(s,e){s.uniform2uiv(this.addr,e)}function Ww(s,e){s.uniform3uiv(this.addr,e)}function qw(s,e){s.uniform4uiv(this.addr,e)}function Yw(s,e,i){const r=this.cache,l=e.length,f=$c(i,l);En(r,f)||(s.uniform1iv(this.addr,f),bn(r,f));let d;this.type===s.SAMPLER_2D_SHADOW?d=tf(Vx):d=Gx;for(let h=0;h!==l;++h)i.setTexture2D(e[h]||d,f[h])}function Zw(s,e,i){const r=this.cache,l=e.length,f=$c(i,l);En(r,f)||(s.uniform1iv(this.addr,f),bn(r,f));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||Wx,f[d])}function Kw(s,e,i){const r=this.cache,l=e.length,f=$c(i,l);En(r,f)||(s.uniform1iv(this.addr,f),bn(r,f));let d;this.type===s.SAMPLER_CUBE_SHADOW?d=tf(kx):d=qx;for(let h=0;h!==l;++h)i.setTextureCube(e[h]||d,f[h])}function jw(s,e,i){const r=this.cache,l=e.length,f=$c(i,l);En(r,f)||(s.uniform1iv(this.addr,f),bn(r,f));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||Xx,f[d])}function Qw(s){switch(s){case 5126:return Lw;case 35664:return Uw;case 35665:return Ow;case 35666:return Pw;case 35674:return Iw;case 35675:return Bw;case 35676:return Fw;case 5124:case 35670:return zw;case 35667:case 35671:return Hw;case 35668:case 35672:return Gw;case 35669:case 35673:return Vw;case 5125:return kw;case 36294:return Xw;case 36295:return Ww;case 36296:return qw;case 35678:case 36198:case 36298:case 36306:case 35682:return Yw;case 35679:case 36299:case 36307:return Zw;case 35680:case 36300:case 36308:case 36293:return Kw;case 36289:case 36303:case 36311:case 36292:return jw}}class Jw{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=Dw(i.type)}}class $w{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Qw(i.type)}}class t2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(e,i[h.id],r)}}}const sp=/(\w+)(\])?(\[|\.)?/g;function DS(s,e){s.seq.push(e),s.map[e.id]=e}function e2(s,e,i){const r=s.name,l=r.length;for(sp.lastIndex=0;;){const f=sp.exec(r),d=sp.lastIndex;let h=f[1];const m=f[2]==="]",p=f[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){DS(i,p===void 0?new Jw(h,s,e):new $w(h,s,e));break}else{let _=i.map[h];_===void 0&&(_=new t2(h),DS(i,_)),i=_}}}class Fc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const h=e.getActiveUniform(i,d),m=e.getUniformLocation(i,h.name);e2(h,m,this)}const l=[],f=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):f.push(d);l.length>0&&(this.seq=l.concat(f))}setValue(e,i,r,l){const f=this.map[i];f!==void 0&&f.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],m=r[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,f=e.length;l!==f;++l){const d=e[l];d.id in i&&r.push(d)}return r}}function LS(s,e,i){const r=s.createShader(e);return s.shaderSource(r,i),s.compileShader(r),r}const n2=37297;let i2=0;function a2(s,e){const i=s.split(`
`),r=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=l;d<f;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const US=new de;function s2(s){Ce._getMatrix(US,Ce.workingColorSpace,s);const e=`mat3( ${US.elements.map(i=>i.toFixed(4))} )`;switch(Ce.getTransfer(s)){case Wc:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function OS(s,e,i){const r=s.getShaderParameter(e,s.COMPILE_STATUS),f=(s.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+a2(s.getShaderSource(e),h)}else return f}function r2(s,e){const i=s2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const o2={[rx]:"Linear",[ox]:"Reinhard",[lx]:"Cineon",[ux]:"ACESFilmic",[fx]:"AgX",[dx]:"Neutral",[cx]:"Custom"};function l2(s,e){const i=o2[e];return i===void 0?(fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Dc=new ft;function u2(){Ce.getLuminanceCoefficients(Dc);const s=Dc.x.toFixed(4),e=Dc.y.toFixed(4),i=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function f2(s){const e=[];for(const i in s){const r=s[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function d2(s,e){const i={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const f=s.getActiveAttrib(e,l),d=f.name;let h=1;f.type===s.FLOAT_MAT2&&(h=2),f.type===s.FLOAT_MAT3&&(h=3),f.type===s.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:s.getAttribLocation(e,d),locationSize:h}}return i}function Al(s){return s!==""}function PS(s,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function IS(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const h2=/^[ \t]*#include +<([\w\d./]+)>/gm;function tm(s){return s.replace(h2,p2)}function p2(s,e){const i=Se[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tm(i)}const m2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function BS(s){return s.replace(m2,g2)}function g2(s,e,i,r){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function FS(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const _2={[Lc]:"SHADOWMAP_TYPE_PCF",[Tl]:"SHADOWMAP_TYPE_VSM"};function v2(s){return _2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const S2={[Ll]:"ENVMAP_MODE_REFRACTION"};function x2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":S2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const M2={[sx]:"ENVMAP_BLENDING_MULTIPLY",[a1]:"ENVMAP_BLENDING_MIX",[s1]:"ENVMAP_BLENDING_ADD"};function y2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":M2[s.combine]||"ENVMAP_BLENDING_NONE"}function E2(s,e,i,r){const l=s.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=v2(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=x2(i),_=y2(i),v=c2(i),E=f2(f),T=l.createProgram();let D,x,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(D=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Al).join(`
`),D.length>0&&(D+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Al).join(`
`),x.length>0&&(x+=`
`)):(D=[FS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+S:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),x=[FS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+S:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ia?"#define TONE_MAPPING":"",i.toneMapping!==Ia?Se.tonemapping_pars_fragment:"",i.toneMapping!==Ia?l2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,r2("linearToOutputTexel",i.outputColorSpace),u2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Al).join(`
`)),d=tm(d),d=PS(d,i),d=IS(d,i),h=tm(h),h=PS(h,i),h=IS(h,i),d=BS(d),h=BS(h),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,D=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,x=["#define varying in",i.glslVersion===Jv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Jv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const w=M+D+d,O=M+x+h,L=LS(l,l.VERTEX_SHADER,w),B=LS(l,l.FRAGMENT_SHADER,O);l.attachShader(T,L),l.attachShader(T,B),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function P(k){if(s.debug.checkShaderErrors){const Y=l.getProgramInfoLog(T)||"",J=l.getShaderInfoLog(L)||"",ht=l.getShaderInfoLog(B)||"",X=Y.trim(),et=J.trim(),Z=ht.trim();let V=!0,ct=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,T,L,B);else{const at=OS(l,L,"vertex"),ot=OS(l,B,"fragment");Fe("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+X+`
`+at+`
`+ot)}else X!==""?fe("WebGLProgram: Program Info Log:",X):(et===""||Z==="")&&(ct=!1);ct&&(k.diagnostics={runnable:V,programLog:X,vertexShader:{log:et,prefix:D},fragmentShader:{log:Z,prefix:x}})}l.deleteShader(L),l.deleteShader(B),y=new Fc(l,T),b=d2(l,T)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let W=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=l.getProgramParameter(T,n2)),W},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=i2++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=L,this.fragmentShader=B,this}let b2=0;class T2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,r){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(r)===!1&&(l.add(r),r.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new A2(e),i.set(e,r)),r}}class A2{constructor(e){this.id=b2++,this.code=e,this.usedTimes=0}}function R2(s){return s===nr||s===Vc||s===kc}function C2(s,e,i,r,l,f){const d=new Ax,h=new T2,m=new Set,p=[],S=new Map,_=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(y){return m.add(y),y===0?"uv":`uv${y}`}function T(y,b,W,k,Y,J){const ht=k.fog,X=Y.geometry,et=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=e.get(y.envMap||et,Z),ct=v[y.type];let at=r.precision;y.precision!==null&&(at=r.getMaxPrecision(y.precision),at!==y.precision&&fe("WebGLProgram.getParameters:",y.precision,"not supported, using",at,"instead."));const ot=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Mt=ot!==void 0?ot.length:0;let Xt=0;X.morphAttributes.position!==void 0&&(Xt=1),X.morphAttributes.normal!==void 0&&(Xt=2),X.morphAttributes.color!==void 0&&(Xt=3);let ie,N,$,xt;if(ct){const zt=oa[ct];ie=zt.vertexShader,N=zt.fragmentShader}else{ie=y.vertexShader,N=y.fragmentShader;const zt=h.getVertexShaderStage(y),Pe=h.getFragmentShaderStage(y);h.update(y,zt,Pe),$=zt.id,xt=Pe.id}const Et=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Ht=Y.isInstancedMesh===!0,ae=Y.isBatchedMesh===!0,yt=!!y.map,Gt=!!y.matcap,ye=!!V,ve=ye&&V.isPMREMTexture===!0,tn=!!y.aoMap,ze=!!y.lightMap,Oe=!!y.bumpMap&&y.wireframe===!1,se=!!y.normalMap,hn=!!y.displacementMap,en=!!y.emissiveMap,pn=!!y.metalnessMap,Nn=!!y.roughnessMap,Dn=y.anisotropy>0,q=y.clearcoat>0,Gn=y.diffuseRoughness>0,Ge=y.dispersion>0,Ye=y.retroreflectivity>0,It=y.iridescence>0,Ze=y.sheen>0,te=y.transmission>0,le=Dn&&!!y.anisotropyMap,U=q&&!!y.clearcoatMap,A=q&&!!y.clearcoatNormalMap,nt=q&&!!y.clearcoatRoughnessMap,At=Gn&&!!y.diffuseRoughnessMap,St=It&&!!y.iridescenceMap,Nt=It&&!!y.iridescenceThicknessMap,Ot=Ze&&!!y.sheenColorMap,dt=Ze&&!!y.sheenRoughnessMap,gt=!!y.specularMap,Dt=!!y.specularColorMap,F=!!y.specularIntensityMap,mt=te&&!!y.transmissionMap,pt=te&&!!y.thicknessMap,Lt=!!y.gradientMap,Rt=!!y.alphaMap,Ut=y.alphaTest>0,Qt=!!y.alphaHash,ee=!!y.extensions;let Tt=Ia;y.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Tt=s.toneMapping);const qt=ve?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,he={shaderID:ct,shaderType:y.type,shaderName:y.name,vertexShader:ie,fragmentShader:N,defines:y.defines,customVertexShaderID:$,customFragmentShaderID:xt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:at,batching:ae,batchingColor:ae&&Y._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&Y.instanceColor!==null,instancingMorph:Ht&&Y.morphTexture!==null,outputColorSpace:Et===null?s.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:yt,matcap:Gt,envMap:ye,envMapMode:ye&&V.mapping,envMapPMREM:ve,envMapMaxLod:ve?qt.length-1:null,envMapSize:ve?qt[0].width:null,aoMap:tn,lightMap:ze,bumpMap:Oe,normalMap:se,displacementMap:hn,emissiveMap:en,normalMapObjectSpace:se&&y.normalMapType===l1,normalMapTangentSpace:se&&y.normalMapType===Qp,packedNormalMap:se&&y.normalMapType===Qp&&R2(y.normalMap.format),metalnessMap:pn,roughnessMap:Nn,anisotropy:Dn,anisotropyMap:le,clearcoat:q,clearcoatMap:U,clearcoatNormalMap:A,clearcoatRoughnessMap:nt,diffuseRoughness:Gn,diffuseRoughnessMap:At,dispersion:Ge,retroreflection:Ye,iridescence:It,iridescenceMap:St,iridescenceThicknessMap:Nt,sheen:Ze,sheenColorMap:Ot,sheenRoughnessMap:dt,specularMap:gt,specularColorMap:Dt,specularIntensityMap:F,transmission:te,transmissionMap:mt,thicknessMap:pt,gradientMap:Lt,opaque:y.transparent===!1&&y.blending===Rl&&y.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Ut,alphaHash:Qt,combine:y.combine,mapUv:yt&&E(y.map.channel),aoMapUv:tn&&E(y.aoMap.channel),lightMapUv:ze&&E(y.lightMap.channel),bumpMapUv:Oe&&E(y.bumpMap.channel),normalMapUv:se&&E(y.normalMap.channel),displacementMapUv:hn&&E(y.displacementMap.channel),emissiveMapUv:en&&E(y.emissiveMap.channel),metalnessMapUv:pn&&E(y.metalnessMap.channel),roughnessMapUv:Nn&&E(y.roughnessMap.channel),anisotropyMapUv:le&&E(y.anisotropyMap.channel),clearcoatMapUv:U&&E(y.clearcoatMap.channel),clearcoatNormalMapUv:A&&E(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&E(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&E(y.diffuseRoughnessMap.channel),iridescenceMapUv:St&&E(y.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&E(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&E(y.sheenColorMap.channel),sheenRoughnessMapUv:dt&&E(y.sheenRoughnessMap.channel),specularMapUv:gt&&E(y.specularMap.channel),specularColorMapUv:Dt&&E(y.specularColorMap.channel),specularIntensityMapUv:F&&E(y.specularIntensityMap.channel),transmissionMapUv:mt&&E(y.transmissionMap.channel),thicknessMapUv:pt&&E(y.thicknessMap.channel),alphaMapUv:Rt&&E(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(se||Dn),vertexNormals:!!X.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!X.attributes.uv&&(yt||Rt),fog:!!ht,useFog:y.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||X.attributes.normal===void 0&&se===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:bt,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Xt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:J.filter(zt=>zt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&W.length>0,shadowMapType:s.shadowMap.type,toneMapping:Tt,decodeVideoTexture:yt&&y.map.isVideoTexture===!0&&Ce.getTransfer(y.map.colorSpace)===qe,decodeVideoTextureEmissive:en&&y.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(y.emissiveMap.colorSpace)===qe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Oa,flipSided:y.side===ri,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ee&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&y.extensions.multiDraw===!0||ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=m.has(1),he.vertexUv2s=m.has(2),he.vertexUv3s=m.has(3),m.clear(),he}function D(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const W in y.defines)b.push(W),b.push(y.defines[W]);return y.isRawShaderMaterial===!1&&(x(b,y),M(b,y),b.push(s.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function x(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function M(y,b){d.disableAll(),b.instancing&&d.enable(0),b.instancingColor&&d.enable(1),b.instancingMorph&&d.enable(2),b.matcap&&d.enable(3),b.envMap&&d.enable(4),b.normalMapObjectSpace&&d.enable(5),b.normalMapTangentSpace&&d.enable(6),b.clearcoat&&d.enable(7),b.iridescence&&d.enable(8),b.alphaTest&&d.enable(9),b.vertexColors&&d.enable(10),b.vertexAlphas&&d.enable(11),b.vertexUv1s&&d.enable(12),b.vertexUv2s&&d.enable(13),b.vertexUv3s&&d.enable(14),b.vertexTangents&&d.enable(15),b.anisotropy&&d.enable(16),b.alphaHash&&d.enable(17),b.batching&&d.enable(18),b.dispersion&&d.enable(19),b.retroreflection&&d.enable(24),b.diffuseRoughness&&d.enable(25),b.batchingColor&&d.enable(20),b.gradientMap&&d.enable(21),b.packedNormalMap&&d.enable(22),b.vertexNormals&&d.enable(23),y.push(d.mask),d.disableAll(),b.fog&&d.enable(0),b.useFog&&d.enable(1),b.flatShading&&d.enable(2),b.logarithmicDepthBuffer&&d.enable(3),b.reversedDepthBuffer&&d.enable(4),b.skinning&&d.enable(5),b.morphTargets&&d.enable(6),b.morphNormals&&d.enable(7),b.morphColors&&d.enable(8),b.premultipliedAlpha&&d.enable(9),b.shadowMapEnabled&&d.enable(10),b.doubleSided&&d.enable(11),b.flipSided&&d.enable(12),b.useDepthPacking&&d.enable(13),b.dithering&&d.enable(14),b.transmission&&d.enable(15),b.sheen&&d.enable(16),b.opaque&&d.enable(17),b.pointsUvs&&d.enable(18),b.decodeVideoTexture&&d.enable(19),b.decodeVideoTextureEmissive&&d.enable(20),b.alphaToCoverage&&d.enable(21),b.numLightProbeGrids>0&&d.enable(22),b.hasPositionAttribute&&d.enable(23),y.push(d.mask)}function w(y){const b=v[y.type];let W;if(b){const k=oa[b];W=j1.clone(k.uniforms)}else W=y.uniforms;return W}function O(y,b){let W=S.get(b);return W!==void 0?++W.usedTimes:(W=new E2(s,b,y,l),p.push(W),S.set(b,W)),W}function L(y){if(--y.usedTimes===0){const b=p.indexOf(y);p[b]=p[p.length-1],p.pop(),S.delete(y.cacheKey),y.destroy()}}function B(y){h.remove(y)}function P(){h.dispose()}return{getParameters:T,getProgramCacheKey:D,getUniforms:w,acquireProgram:O,releaseProgram:L,releaseShaderCache:B,programs:p,dispose:P}}function w2(){let s=new WeakMap;function e(d){return s.has(d)}function i(d){let h=s.get(d);return h===void 0&&(h={},s.set(d,h)),h}function r(d){s.delete(d)}function l(d,h,m){s.get(d)[h]=m}function f(){s=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:f}}function N2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function zS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function HS(){const s=[];let e=0;const i=[],r=[],l=[];function f(){e=0,i.length=0,r.length=0,l.length=0}function d(v){let E=0;return v.isInstancedMesh&&(E+=2),v.isSkinnedMesh&&(E+=1),E}function h(v,E,T,D,x,M){let w=s[e];return w===void 0?(w={id:v.id,object:v,geometry:E,material:T,materialVariant:d(v),groupOrder:D,renderOrder:v.renderOrder,z:x,group:M},s[e]=w):(w.id=v.id,w.object=v,w.geometry=E,w.material=T,w.materialVariant=d(v),w.groupOrder=D,w.renderOrder=v.renderOrder,w.z=x,w.group=M),e++,w}function m(v,E,T,D,x,M,w){w.reversedDepth===!0&&(x=-x);const O=h(v,E,T,D,x,M);T.transmission>0?r.push(O):T.transparent===!0?l.push(O):i.push(O)}function p(v,E,T,D,x,M){const w=h(v,E,T,D,x,M);T.transmission>0?r.unshift(w):T.transparent===!0?l.unshift(w):i.unshift(w)}function S(v,E){i.length>1&&i.sort(v||N2),r.length>1&&r.sort(E||zS),l.length>1&&l.sort(E||zS)}function _(){for(let v=e,E=s.length;v<E;v++){const T=s[v];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:r,transparent:l,init:f,push:m,unshift:p,finish:_,sort:S}}function D2(){let s=new WeakMap;function e(r,l){const f=s.get(r);let d;return f===void 0?(d=new HS,s.set(r,[d])):l>=f.length?(d=new HS,f.push(d)):d=f[l],d}function i(){s=new WeakMap}return{get:e,dispose:i}}function L2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new ft,color:new Le};break;case"SpotLight":i={position:new ft,direction:new ft,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ft,color:new Le,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ft,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":i={color:new Le,position:new ft,halfWidth:new ft,halfHeight:new ft};break}return s[e.id]=i,i}}}function U2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=i,i}}}let O2=0;function P2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function I2(s){const e=new L2,i=U2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new ft);const l=new ft,f=new un,d=new un;function h(p){let S=0,_=0,v=0;for(let J=0;J<9;J++)r.probe[J].set(0,0,0);let E=0,T=0,D=0,x=0,M=0,w=0,O=0,L=0,B=0,P=0,y=0,b=0,W=0,k=0;p.sort(P2);for(let J=0,ht=p.length;J<ht;J++){const X=p[J],et=X.color,Z=X.intensity,V=X.distance;let ct=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===nr?ct=X.shadow.map.texture:ct=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)S+=et.r*Z,_+=et.g*Z,v+=et.b*Z;else if(X.isLightProbe){for(let at=0;at<9;at++)r.probe[at].addScaledVector(X.sh.coefficients[at],Z);k++}else if(X.isSunLight){const at=e.get(X);if(at.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const ot=X.shadow,Mt=i.get(X);Mt.shadowIntensity=ot.intensity,Mt.shadowBias=ot.bias,Mt.shadowNormalBias=ot.normalBias,Mt.shadowRadius=ot.radius,Mt.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),r.sunShadow[T]=Mt,r.sunShadowMap[T]=ct;const Xt=ot.getViewportCount();for(let ie=0;ie<Xt;ie++)r.sunShadowMatrix[D+ie]=ot.getMatrix(ie),r.sunShadowCascade[D+ie]=ot._cascadeData[ie];D+=Xt,T++}r.sun[E]=at,E++}else if(X.isDirectionalLight){const at=e.get(X);if(at.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const ot=X.shadow,Mt=i.get(X);Mt.shadowIntensity=ot.intensity,Mt.shadowBias=ot.bias,Mt.shadowNormalBias=ot.normalBias,Mt.shadowRadius=ot.radius,Mt.shadowMapSize=ot.mapSize,r.directionalShadow[x]=Mt,r.directionalShadowMap[x]=ct,r.directionalShadowMatrix[x]=X.shadow.matrix,B++}r.directional[x]=at,x++}else if(X.isSpotLight){const at=e.get(X);at.position.setFromMatrixPosition(X.matrixWorld),at.color.copy(et).multiplyScalar(Z),at.distance=V,at.coneCos=Math.cos(X.angle),at.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),at.decay=X.decay,r.spot[w]=at;const ot=X.shadow;if(X.map&&(r.spotLightMap[b]=X.map,b++,ot.updateMatrices(X),X.castShadow&&W++),r.spotLightMatrix[w]=ot.matrix,X.castShadow){const Mt=i.get(X);Mt.shadowIntensity=ot.intensity,Mt.shadowBias=ot.bias,Mt.shadowNormalBias=ot.normalBias,Mt.shadowRadius=ot.radius,Mt.shadowMapSize=ot.mapSize,r.spotShadow[w]=Mt,r.spotShadowMap[w]=ct,y++}w++}else if(X.isRectAreaLight){const at=e.get(X);at.color.copy(et).multiplyScalar(Z),at.halfWidth.set(X.width*.5,0,0),at.halfHeight.set(0,X.height*.5,0),r.rectArea[O]=at,O++}else if(X.isPointLight){const at=e.get(X);if(at.color.copy(X.color).multiplyScalar(X.intensity),at.distance=X.distance,at.decay=X.decay,X.castShadow){const ot=X.shadow,Mt=i.get(X);Mt.shadowIntensity=ot.intensity,Mt.shadowBias=ot.bias,Mt.shadowNormalBias=ot.normalBias,Mt.shadowRadius=ot.radius,Mt.shadowMapSize=ot.mapSize,Mt.shadowCameraNear=ot.camera.near,Mt.shadowCameraFar=ot.camera.far,r.pointShadow[M]=Mt,r.pointShadowMap[M]=ct,r.pointShadowMatrix[M]=X.shadow.matrix,P++}r.point[M]=at,M++}else if(X.isHemisphereLight){const at=e.get(X);at.skyColor.copy(X.color).multiplyScalar(Z),at.groundColor.copy(X.groundColor).multiplyScalar(Z),r.hemi[L]=at,L++}}O>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Vt.LTC_FLOAT_1,r.rectAreaLTC2=Vt.LTC_FLOAT_2):(r.rectAreaLTC1=Vt.LTC_HALF_1,r.rectAreaLTC2=Vt.LTC_HALF_2)),r.ambient[0]=S,r.ambient[1]=_,r.ambient[2]=v;const Y=r.hash;(Y.sunLength!==E||Y.directionalLength!==x||Y.pointLength!==M||Y.spotLength!==w||Y.rectAreaLength!==O||Y.hemiLength!==L||Y.numSunShadows!==T||Y.numDirectionalShadows!==B||Y.numPointShadows!==P||Y.numSpotShadows!==y||Y.numSpotMaps!==b||Y.numLightProbes!==k)&&(r.sun.length=E,r.directional.length=x,r.spot.length=w,r.rectArea.length=O,r.point.length=M,r.hemi.length=L,r.sunShadow.length=T,r.sunShadowMap.length=T,r.sunShadowMatrix.length=D,r.sunShadowCascade.length=D,r.directionalShadow.length=B,r.directionalShadowMap.length=B,r.directionalShadowMatrix.length=B,r.pointShadow.length=P,r.pointShadowMap.length=P,r.pointShadowMatrix.length=P,r.spotShadow.length=y,r.spotShadowMap.length=y,r.spotLightMatrix.length=y+b-W,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=W,r.numLightProbes=k,Y.sunLength=E,Y.directionalLength=x,Y.pointLength=M,Y.spotLength=w,Y.rectAreaLength=O,Y.hemiLength=L,Y.numSunShadows=T,Y.numDirectionalShadows=B,Y.numPointShadows=P,Y.numSpotShadows=y,Y.numSpotMaps=b,Y.numLightProbes=k,r.version=O2++)}function m(p,S){let _=0,v=0,E=0,T=0,D=0,x=0;const M=S.matrixWorldInverse;for(let w=0,O=p.length;w<O;w++){const L=p[w];if(L.isSunLight){const B=r.sun[_];B.direction.setFromMatrixPosition(L.matrixWorld),B.direction.transformDirection(M),_++}else if(L.isDirectionalLight){const B=r.directional[v];B.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),B.direction.sub(l),B.direction.transformDirection(M),v++}else if(L.isSpotLight){const B=r.spot[T];B.position.setFromMatrixPosition(L.matrixWorld),B.position.applyMatrix4(M),B.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),B.direction.sub(l),B.direction.transformDirection(M),T++}else if(L.isRectAreaLight){const B=r.rectArea[D];B.position.setFromMatrixPosition(L.matrixWorld),B.position.applyMatrix4(M),d.identity(),f.copy(L.matrixWorld),f.premultiply(M),d.extractRotation(f),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),B.halfWidth.applyMatrix4(d),B.halfHeight.applyMatrix4(d),D++}else if(L.isPointLight){const B=r.point[E];B.position.setFromMatrixPosition(L.matrixWorld),B.position.applyMatrix4(M),E++}else if(L.isHemisphereLight){const B=r.hemi[x];B.direction.setFromMatrixPosition(L.matrixWorld),B.direction.transformDirection(M),x++}}}return{setup:h,setupView:m,state:r}}function GS(s){const e=new I2(s),i=[],r=[],l=[];function f(_){S.camera=_,i.length=0,r.length=0,l.length=0}function d(_){_.isLightProbeGrid?l.push(_):i.push(_)}function h(_){r.push(_)}function m(){e.setup(i),l.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function p(_){e.setupView(i,_)}const S={lightsArray:i,shadowsArray:r,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:S,setupLights:m,setupLightsView:p,pushLight:d,pushShadow:h}}function B2(s){let e=new WeakMap;function i(l,f=0){const d=e.get(l);let h;return d===void 0?(h=new GS(s),e.set(l,[h])):f>=d.length?(h=new GS(s),d.push(h)):h=d[f],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const F2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z2=`uniform sampler2D shadow_pass;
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
}`,H2=[new ft(1,0,0),new ft(-1,0,0),new ft(0,1,0),new ft(0,-1,0),new ft(0,0,1),new ft(0,0,-1)],G2=[new ft(0,-1,0),new ft(0,-1,0),new ft(0,0,1),new ft(0,0,-1),new ft(0,-1,0),new ft(0,-1,0)],VS=new un,bl=new ft,rp=new ft;function V2(s,e,i){let r=new Pl;const l=new Ue,f=new Ue,d=new ln,h=new eR,m=new nR,p={},S=i.maxTextureSize,_={[er]:ri,[ri]:er,[Oa]:Oa},v=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:F2,fragmentShader:z2}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const T=new sr;T.setAttribute("position",new tr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new za(T,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let M=this.type;this.render=function(P,y,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;this.type===zA&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lc);const W=s.getRenderTarget(),k=s.getActiveCubeFace(),Y=s.getActiveMipmapLevel(),J=s.state;J.setBlending(fo),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const ht=M!==this.type;ht&&y.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(et=>et.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,et=P.length;X<et;X++){const Z=P[X],V=Z.shadow;if(V===void 0){fe("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;l.copy(V.mapSize);const ct=V.getFrameExtents();l.multiply(ct),f.copy(V.mapSize),(l.x>S||l.y>S)&&(l.x>S&&(f.x=Math.floor(S/ct.x),l.x=f.x*ct.x,V.mapSize.x=f.x),l.y>S&&(f.y=Math.floor(S/ct.y),l.y=f.y*ct.y,V.mapSize.y=f.y));const at=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=at,V.map===null||ht===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Tl){if(Z.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ca(l.x,l.y,{format:nr,type:da,minFilter:si,magFilter:si,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new So(l.x,l.y,la),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=As,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Hn,V.map.depthTexture.magFilter=Hn}else Z.isPointLight?(V.map=new vm(l.x),V.map.depthTexture=new Dx(l.x,fa)):(V.map=new ca(l.x,l.y),V.map.depthTexture=new So(l.x,l.y,fa)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=As,this.type===Lc?(V.map.depthTexture.compareFunction=at?yx:Mx,V.map.depthTexture.minFilter=si,V.map.depthTexture.magFilter=si):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Hn,V.map.depthTexture.magFilter=Hn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==l.x||V.map.height!==l.y)&&V.map.setSize(l.x,l.y);const ot=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,b);const Mt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Xt=0;Xt<ot;Xt++){const ie=V.getCamera(Xt);if(Z.isPointLight){const N=V.camera,$=V.matrix,xt=Z.distance||N.far;xt!==N.far&&(N.far=xt,N.updateProjectionMatrix()),bl.setFromMatrixPosition(Z.matrixWorld),N.position.copy(bl),rp.copy(N.position),rp.add(H2[Xt]),N.up.copy(G2[Xt]),N.lookAt(rp),N.updateMatrixWorld(),$.makeTranslation(-bl.x,-bl.y,-bl.z),VS.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),V._frustum.setFromProjectionMatrix(VS,N.coordinateSystem,N.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,Xt),s.clear();else{Xt===0&&(s.setRenderTarget(V.map),s.clear());const N=V.getViewport(Xt);d.set(f.x*N.x,f.y*N.y,f.x*N.z,f.y*N.w),J.viewport(d)}r=V.getFrustum(Xt),L(y,b,ie,Z,Mt,this.type)}V.isPointLightShadow!==!0&&this.type===Tl&&w(V,b),V.needsUpdate=!1}M=this.type,x.needsUpdate=!1,s.setRenderTarget(W,k,Y)};function w(P,y){const b=e.update(D);v.defines.VSM_SAMPLES!==P.blurSamples&&(v.defines.VSM_SAMPLES=P.blurSamples,E.defines.VSM_SAMPLES=P.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),P.mapPass===null?P.mapPass=new ca(l.x,l.y,{format:nr,type:da}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),v.uniforms.shadow_pass.value=P.map.depthTexture,v.uniforms.resolution.value.set(P.map.width,P.map.height),v.uniforms.radius.value=P.radius,s.setRenderTarget(P.mapPass),s.clear(),s.renderBufferDirect(y,null,b,v,D,null),E.uniforms.shadow_pass.value=P.mapPass.texture,E.uniforms.resolution.value.set(P.map.width,P.map.height),E.uniforms.radius.value=P.radius,s.setRenderTarget(P.map),s.clear(),s.renderBufferDirect(y,null,b,E,D,null)}function O(P,y,b,W){let k=null;const Y=b.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(Y!==void 0)k=Y;else if(k=b.isPointLight===!0?m:h,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const J=k.uuid,ht=y.uuid;let X=p[J];X===void 0&&(X={},p[J]=X);let et=X[ht];et===void 0&&(et=k.clone(),X[ht]=et,y.addEventListener("dispose",B)),k=et}if(k.visible=y.visible,k.wireframe=y.wireframe,W===Tl?k.side=y.shadowSide!==null?y.shadowSide:y.side:k.side=y.shadowSide!==null?y.shadowSide:_[y.side],k.alphaMap=y.alphaMap,k.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,k.map=y.map,k.clipShadows=y.clipShadows,k.clippingPlanes=y.clippingPlanes,k.clipIntersection=y.clipIntersection,k.displacementMap=y.displacementMap,k.displacementScale=y.displacementScale,k.displacementBias=y.displacementBias,k.wireframeLinewidth=y.wireframeLinewidth,k.linewidth=y.linewidth,b.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const J=s.properties.get(k);J.light=b}return k}function L(P,y,b,W,k,Y){if(P.visible===!1)return;if(P.layers.test(k)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&Y===Tl)&&(!P.frustumCulled||P.intersectsFrustum(r))){P.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,P.matrixWorld);const X=e.update(P),et=P.material;if(Array.isArray(et)){const Z=X.groups;for(let V=0,ct=Z.length;V<ct;V++){const at=Z[V],ot=et[at.materialIndex];if(ot&&ot.visible){const Mt=O(P,ot,W,Y);P.onBeforeShadow(s,P,y,b,X,Mt,at),s.renderBufferDirect(b,null,X,Mt,P,at),P.onAfterShadow(s,P,y,b,X,Mt,at)}}}else if(et.visible){const Z=O(P,et,W,Y);P.onBeforeShadow(s,P,y,b,X,Z,null),s.renderBufferDirect(b,null,X,Z,P,null),P.onAfterShadow(s,P,y,b,X,Z,null)}}const ht=P.children;for(let X=0,et=ht.length;X<et;X++)L(ht[X],y,b,W,k,Y)}function B(P){P.target.removeEventListener("dispose",B);for(const b in p){const W=p[b],k=P.target.uuid;k in W&&(W[k].dispose(),delete W[k])}}}function k2(s,e){function i(){let F=!1;const mt=new ln;let pt=null;const Lt=new ln(0,0,0,0);return{setMask:function(Rt){pt!==Rt&&!F&&(s.colorMask(Rt,Rt,Rt,Rt),pt=Rt)},setLocked:function(Rt){F=Rt},setClear:function(Rt,Ut,Qt,ee,Tt){Tt===!0&&(Rt*=ee,Ut*=ee,Qt*=ee),mt.set(Rt,Ut,Qt,ee),Lt.equals(mt)===!1&&(s.clearColor(Rt,Ut,Qt,ee),Lt.copy(mt))},reset:function(){F=!1,pt=null,Lt.set(-1,0,0,0)}}}function r(){let F=!1,mt=!1,pt=null,Lt=null,Rt=null;return{setReversed:function(Ut){if(mt!==Ut){const Qt=e.get("EXT_clip_control");Ut?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),mt=Ut;const ee=Rt;Rt=null,this.setClear(ee)}},getReversed:function(){return mt},setTest:function(Ut){Ut?bt(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(Ut){pt!==Ut&&!F&&(s.depthMask(Ut),pt=Ut)},setFunc:function(Ut){if(mt&&(Ut=S1[Ut]),Lt!==Ut){switch(Ut){case dp:s.depthFunc(s.NEVER);break;case hp:s.depthFunc(s.ALWAYS);break;case pp:s.depthFunc(s.LESS);break;case Dl:s.depthFunc(s.LEQUAL);break;case mp:s.depthFunc(s.EQUAL);break;case gp:s.depthFunc(s.GEQUAL);break;case _p:s.depthFunc(s.GREATER);break;case vp:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Lt=Ut}},setLocked:function(Ut){F=Ut},setClear:function(Ut){Rt!==Ut&&(Rt=Ut,mt&&(Ut=1-Ut),s.clearDepth(Ut))},reset:function(){F=!1,pt=null,Lt=null,Rt=null,mt=!1}}}function l(){let F=!1,mt=null,pt=null,Lt=null,Rt=null,Ut=null,Qt=null,ee=null,Tt=null;return{setTest:function(qt){F||(qt?bt(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(qt){mt!==qt&&!F&&(s.stencilMask(qt),mt=qt)},setFunc:function(qt,he,zt){(pt!==qt||Lt!==he||Rt!==zt)&&(s.stencilFunc(qt,he,zt),pt=qt,Lt=he,Rt=zt)},setOp:function(qt,he,zt){(Ut!==qt||Qt!==he||ee!==zt)&&(s.stencilOp(qt,he,zt),Ut=qt,Qt=he,ee=zt)},setLocked:function(qt){F=qt},setClear:function(qt){Tt!==qt&&(s.clearStencil(qt),Tt=qt)},reset:function(){F=!1,mt=null,pt=null,Lt=null,Rt=null,Ut=null,Qt=null,ee=null,Tt=null}}}const f=new i,d=new r,h=new l;let m={};const p=new WeakMap;let S={},_={},v={},E=new WeakMap,T=[],D=null,x=!1,M=null,w=null,O=null,L=null,B=null,P=null,y=null,b=new Le(0,0,0),W=0,k=!1,Y=null,J=null,ht=null,X=null,et=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ct=0;const at=s.getParameter(s.VERSION);at.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(at)[1]),V=ct>=1):at.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),V=ct>=2);let ot=null,Mt={};const Xt=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),N=new ln().fromArray(Xt),$=new ln().fromArray(ie);function xt(F,mt,pt,Lt){const Rt=new Uint8Array(4),Ut=s.createTexture();s.bindTexture(F,Ut),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<pt;Qt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,Lt,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(mt+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return Ut}const Et={};Et[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),bt(s.DEPTH_TEST),d.setFunc(Dl),Oe(!1),se(Zv),bt(s.CULL_FACE),tn(fo);function bt(F){S[F]!==!0&&(s.enable(F),S[F]=!0)}function Ht(F){S[F]!==!1&&(s.disable(F),S[F]=!1)}function ae(F,mt){return v[F]!==mt?(s.bindFramebuffer(F,mt),v[F]=mt,F===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=mt),F===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function yt(F,mt){let pt=T,Lt=!1;if(F){pt=E.get(mt),pt===void 0&&(pt=[],E.set(mt,pt));const Rt=F.textures;if(pt.length!==Rt.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let Ut=0,Qt=Rt.length;Ut<Qt;Ut++)pt[Ut]=s.COLOR_ATTACHMENT0+Ut;pt.length=Rt.length,Lt=!0}}else pt[0]!==s.BACK&&(pt[0]=s.BACK,Lt=!0);Lt&&s.drawBuffers(pt)}function Gt(F){return D!==F?(s.useProgram(F),D=F,!0):!1}const ye={[uo]:s.FUNC_ADD,[GA]:s.FUNC_SUBTRACT,[VA]:s.FUNC_REVERSE_SUBTRACT};ye[kA]=s.MIN,ye[XA]=s.MAX;const ve={[WA]:s.ZERO,[qA]:s.ONE,[YA]:s.SRC_COLOR,[ix]:s.SRC_ALPHA,[$A]:s.SRC_ALPHA_SATURATE,[QA]:s.DST_COLOR,[KA]:s.DST_ALPHA,[ZA]:s.ONE_MINUS_SRC_COLOR,[ax]:s.ONE_MINUS_SRC_ALPHA,[JA]:s.ONE_MINUS_DST_COLOR,[jA]:s.ONE_MINUS_DST_ALPHA,[t1]:s.CONSTANT_COLOR,[e1]:s.ONE_MINUS_CONSTANT_COLOR,[n1]:s.CONSTANT_ALPHA,[i1]:s.ONE_MINUS_CONSTANT_ALPHA};function tn(F,mt,pt,Lt,Rt,Ut,Qt,ee,Tt,qt){if(F===fo){x===!0&&(Ht(s.BLEND),x=!1);return}if(x===!1&&(bt(s.BLEND),x=!0),F!==HA){if(F!==M||qt!==k){if((w!==uo||B!==uo)&&(s.blendEquation(s.FUNC_ADD),w=uo,B=uo),qt)switch(F){case Rl:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kv:s.blendFunc(s.ONE,s.ONE);break;case jv:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qv:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Fe("WebGLState: Invalid blending: ",F);break}else switch(F){case Rl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kv:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case jv:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qv:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",F);break}O=null,L=null,P=null,y=null,b.set(0,0,0),W=0,M=F,k=qt}return}Rt=Rt||mt,Ut=Ut||pt,Qt=Qt||Lt,(mt!==w||Rt!==B)&&(s.blendEquationSeparate(ye[mt],ye[Rt]),w=mt,B=Rt),(pt!==O||Lt!==L||Ut!==P||Qt!==y)&&(s.blendFuncSeparate(ve[pt],ve[Lt],ve[Ut],ve[Qt]),O=pt,L=Lt,P=Ut,y=Qt),(ee.equals(b)===!1||Tt!==W)&&(s.blendColor(ee.r,ee.g,ee.b,Tt),b.copy(ee),W=Tt),M=F,k=!1}function ze(F,mt){F.side===Oa?Ht(s.CULL_FACE):bt(s.CULL_FACE);let pt=F.side===ri;mt&&(pt=!pt),Oe(pt),F.blending===Rl&&F.transparent===!1?tn(fo):tn(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),d.setFunc(F.depthFunc),d.setTest(F.depthTest),d.setMask(F.depthWrite),f.setMask(F.colorWrite);const Lt=F.stencilWrite;h.setTest(Lt),Lt&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),en(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?bt(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(F){Y!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),Y=F)}function se(F){F!==BA?(bt(s.CULL_FACE),F!==J&&(F===Zv?s.cullFace(s.BACK):F===FA?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),J=F}function hn(F){F!==ht&&(V&&s.lineWidth(F),ht=F)}function en(F,mt,pt){F?(bt(s.POLYGON_OFFSET_FILL),(X!==mt||et!==pt)&&(X=mt,et=pt,d.getReversed()&&(mt=-mt,pt=-pt),s.polygonOffset(mt,pt))):Ht(s.POLYGON_OFFSET_FILL)}function pn(F){F?bt(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function Nn(F){F===void 0&&(F=s.TEXTURE0+Z-1),ot!==F&&(s.activeTexture(F),ot=F)}function Dn(F,mt,pt){pt===void 0&&(ot===null?pt=s.TEXTURE0+Z-1:pt=ot);let Lt=Mt[pt];Lt===void 0&&(Lt={type:void 0,texture:void 0},Mt[pt]=Lt),(Lt.type!==F||Lt.texture!==mt)&&(ot!==pt&&(s.activeTexture(pt),ot=pt),s.bindTexture(F,mt||Et[F]),Lt.type=F,Lt.texture=mt)}function q(){const F=Mt[ot];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Gn(){try{s.compressedTexImage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function Ge(){try{s.compressedTexImage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function Ye(){try{s.texSubImage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function It(){try{s.texSubImage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function Ze(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function te(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function le(){try{s.texStorage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function U(){try{s.texStorage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function A(){try{s.texImage2D(...arguments)}catch(F){Fe("WebGLState:",F)}}function nt(){try{s.texImage3D(...arguments)}catch(F){Fe("WebGLState:",F)}}function At(F){return _[F]!==void 0?_[F]:s.getParameter(F)}function St(F,mt){_[F]!==mt&&(s.pixelStorei(F,mt),_[F]=mt)}function Nt(F){N.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),N.copy(F))}function Ot(F){$.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function dt(F,mt){let pt=p.get(mt);pt===void 0&&(pt=new WeakMap,p.set(mt,pt));let Lt=pt.get(F);Lt===void 0&&(Lt=s.getUniformBlockIndex(mt,F.name),s.uniformBlockBinding(mt,Lt,Lt),pt.set(F,Lt))}function gt(F,mt,pt){const Rt=p.get(mt).get(F);m[Rt]!==pt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Rt,pt),m[Rt]=pt)}function Dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),S={},_={},ot=null,Mt={},v={},m={},E=new WeakMap,T=[],D=null,x=!1,M=null,w=null,O=null,L=null,B=null,P=null,y=null,b=new Le(0,0,0),W=0,k=!1,Y=null,J=null,ht=null,X=null,et=null,N.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:bt,disable:Ht,bindFramebuffer:ae,drawBuffers:yt,useProgram:Gt,setBlending:tn,setMaterial:ze,setFlipSided:Oe,setCullFace:se,setLineWidth:hn,setPolygonOffset:en,setScissorTest:pn,activeTexture:Nn,bindTexture:Dn,unbindTexture:q,compressedTexImage2D:Gn,compressedTexImage3D:Ge,texImage2D:A,texImage3D:nt,pixelStorei:St,getParameter:At,updateUBOMapping:dt,uniformBlockBinding:gt,texStorage2D:le,texStorage3D:U,texSubImage2D:Ye,texSubImage3D:It,compressedTexSubImage2D:Ze,compressedTexSubImage3D:te,scissor:Nt,viewport:Ot,reset:Dt}}function X2(s,e,i,r,l,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ue,S=new WeakMap,_=new Set;let v;const E=new WeakMap,T=new Set,D=new FinalizationRegistry(U=>T.delete(U));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(U,A){return x?new OffscreenCanvas(U,A):qc("canvas")}function w(U,A,nt){let At=1;const St=le(U);if((St.width>nt||St.height>nt)&&(At=nt/Math.max(St.width,St.height)),At<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Nt=Math.floor(At*St.width),Ot=Math.floor(At*St.height);v===void 0&&(v=M(Nt,Ot));const dt=A?M(Nt,Ot):v;return dt.width=Nt,dt.height=Ot,dt.getContext("2d").drawImage(U,0,0,Nt,Ot),fe("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Nt+"x"+Ot+")."),dt}else return"data"in U&&fe("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),U;return U}function O(U){return U.generateMipmaps}function L(U){s.generateMipmap(U)}function B(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(U,A,nt,At,St,Nt=!1){if(U!==null){if(s[U]!==void 0)return s[U];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ot;At&&(Ot=e.get("EXT_texture_norm16"),Ot||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=A;if(A===s.RED&&(nt===s.FLOAT&&(dt=s.R32F),nt===s.HALF_FLOAT&&(dt=s.R16F),nt===s.UNSIGNED_BYTE&&(dt=s.R8),nt===s.UNSIGNED_SHORT&&Ot&&(dt=Ot.R16_EXT),nt===s.SHORT&&Ot&&(dt=Ot.R16_SNORM_EXT)),A===s.RED_INTEGER&&(nt===s.UNSIGNED_BYTE&&(dt=s.R8UI),nt===s.UNSIGNED_SHORT&&(dt=s.R16UI),nt===s.UNSIGNED_INT&&(dt=s.R32UI),nt===s.BYTE&&(dt=s.R8I),nt===s.SHORT&&(dt=s.R16I),nt===s.INT&&(dt=s.R32I)),A===s.RG&&(nt===s.FLOAT&&(dt=s.RG32F),nt===s.HALF_FLOAT&&(dt=s.RG16F),nt===s.UNSIGNED_BYTE&&(dt=s.RG8),nt===s.UNSIGNED_SHORT&&Ot&&(dt=Ot.RG16_EXT),nt===s.SHORT&&Ot&&(dt=Ot.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(nt===s.UNSIGNED_BYTE&&(dt=s.RG8UI),nt===s.UNSIGNED_SHORT&&(dt=s.RG16UI),nt===s.UNSIGNED_INT&&(dt=s.RG32UI),nt===s.BYTE&&(dt=s.RG8I),nt===s.SHORT&&(dt=s.RG16I),nt===s.INT&&(dt=s.RG32I)),A===s.RGB_INTEGER&&(nt===s.UNSIGNED_BYTE&&(dt=s.RGB8UI),nt===s.UNSIGNED_SHORT&&(dt=s.RGB16UI),nt===s.UNSIGNED_INT&&(dt=s.RGB32UI),nt===s.BYTE&&(dt=s.RGB8I),nt===s.SHORT&&(dt=s.RGB16I),nt===s.INT&&(dt=s.RGB32I)),A===s.RGBA_INTEGER&&(nt===s.UNSIGNED_BYTE&&(dt=s.RGBA8UI),nt===s.UNSIGNED_SHORT&&(dt=s.RGBA16UI),nt===s.UNSIGNED_INT&&(dt=s.RGBA32UI),nt===s.BYTE&&(dt=s.RGBA8I),nt===s.SHORT&&(dt=s.RGBA16I),nt===s.INT&&(dt=s.RGBA32I)),A===s.RGB&&(nt===s.UNSIGNED_SHORT&&Ot&&(dt=Ot.RGB16_EXT),nt===s.SHORT&&Ot&&(dt=Ot.RGB16_SNORM_EXT),nt===s.UNSIGNED_INT_5_9_9_9_REV&&(dt=s.RGB9_E5),nt===s.UNSIGNED_INT_10F_11F_11F_REV&&(dt=s.R11F_G11F_B10F)),A===s.RGBA){const gt=Nt?Wc:Ce.getTransfer(St);nt===s.FLOAT&&(dt=s.RGBA32F),nt===s.HALF_FLOAT&&(dt=s.RGBA16F),nt===s.UNSIGNED_BYTE&&(dt=gt===qe?s.SRGB8_ALPHA8:s.RGBA8),nt===s.UNSIGNED_SHORT&&Ot&&(dt=Ot.RGBA16_EXT),nt===s.SHORT&&Ot&&(dt=Ot.RGBA16_SNORM_EXT),nt===s.UNSIGNED_SHORT_4_4_4_4&&(dt=s.RGBA4),nt===s.UNSIGNED_SHORT_5_5_5_1&&(dt=s.RGB5_A1)}return(dt===s.R16F||dt===s.R32F||dt===s.RG16F||dt===s.RG32F||dt===s.RGBA16F||dt===s.RGBA32F)&&e.get("EXT_color_buffer_float"),dt}function y(U,A){let nt;return U?A===null||A===fa||A===vo?nt=s.DEPTH24_STENCIL8:A===la?nt=s.DEPTH32F_STENCIL8:A===Ul&&(nt=s.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===fa||A===vo?nt=s.DEPTH_COMPONENT24:A===la?nt=s.DEPTH_COMPONENT32F:A===Ul&&(nt=s.DEPTH_COMPONENT16),nt}function b(U,A){return O(U)===!0||U.isFramebufferTexture&&U.minFilter!==Hn&&U.minFilter!==si?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function W(U){const A=new WeakRef(U);r.get(U).__ref=A,T.add(A),D.register(U,A,A)}function k(U){const A=r.get(U).__ref;A!==void 0&&(T.delete(A),D.unregister(A))}function Y(U){ht(U.target)}function J(U){X(U.target)}function ht(U){U.removeEventListener("dispose",Y),k(U),Z(U),U.isVideoTexture&&S.delete(U),U.isHTMLTexture&&_.delete(U)}function X(U){U.removeEventListener("dispose",J),k(U),ct(U)}function et(){for(const U of T){const A=U.deref();A!==void 0&&(A.isRenderTarget===!0?X(A):ht(A))}T.clear(),_.clear()}function Z(U){const A=r.get(U);if(A.__webglInit===void 0)return;const nt=U.source,At=E.get(nt);if(At){const St=At[A.__cacheKey];St.usedTimes--,St.usedTimes===0&&V(U),Object.keys(At).length===0&&E.delete(nt)}r.remove(U)}function V(U){const A=r.get(U);s.deleteTexture(A.__webglTexture);const nt=U.source,At=E.get(nt);delete At[A.__cacheKey],d.memory.textures--}function ct(U){const A=r.get(U);A.__depthDisposeCallback&&A.__depthDisposeCallback();const nt=U.depthTexture;if(nt&&nt.renderTarget===U&&ht(nt),U.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(A.__webglFramebuffer[St]))for(let Nt=0;Nt<A.__webglFramebuffer[St].length;Nt++)s.deleteFramebuffer(A.__webglFramebuffer[St][Nt]);else s.deleteFramebuffer(A.__webglFramebuffer[St]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[St])}else{if(Array.isArray(A.__webglFramebuffer))for(let St=0;St<A.__webglFramebuffer.length;St++)s.deleteFramebuffer(A.__webglFramebuffer[St]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let St=0;St<A.__webglColorRenderbuffer.length;St++)A.__webglColorRenderbuffer[St]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[St]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const At=U.textures;for(let St=0,Nt=At.length;St<Nt;St++){const Ot=r.get(At[St]);Ot.__webglTexture&&(s.deleteTexture(Ot.__webglTexture),d.memory.textures--),r.remove(At[St])}r.remove(U)}let at=0;function ot(){at=0}function Mt(){return at}function Xt(U){at=U}function ie(){const U=at;return U>=l.maxTextures&&fe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+l.maxTextures),at+=1,U}function N(U){const A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.mipmapsAutoUpdate),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function $(U,A){const nt=r.get(U);if(U.isVideoTexture&&Ze(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&nt.__version!==U.version){const At=U.image;if(At===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(nt,U,A);return}}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(s.TEXTURE_2D,nt.__webglTexture,s.TEXTURE0+A)}function xt(U,A){const nt=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){ze(nt,U,A);return}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(s.TEXTURE_2D_ARRAY,nt.__webglTexture,s.TEXTURE0+A)}function Et(U,A){const nt=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){ze(nt,U,A);return}i.bindTexture(s.TEXTURE_3D,nt.__webglTexture,s.TEXTURE0+A)}function bt(U,A){const nt=r.get(U);if(U.version>0&&nt.__version!==U.version){Oe(nt,U,A);return}i.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture,s.TEXTURE0+A)}const Ht={[Sp]:s.REPEAT,[Pa]:s.CLAMP_TO_EDGE,[xp]:s.MIRRORED_REPEAT},ae={[Hn]:s.NEAREST,[r1]:s.NEAREST_MIPMAP_NEAREST,[uc]:s.NEAREST_MIPMAP_LINEAR,[si]:s.LINEAR,[Oh]:s.LINEAR_MIPMAP_NEAREST,[Es]:s.LINEAR_MIPMAP_LINEAR},yt={[c1]:s.NEVER,[Ex]:s.ALWAYS,[f1]:s.LESS,[Mx]:s.LEQUAL,[d1]:s.EQUAL,[yx]:s.GEQUAL,[h1]:s.GREATER,[p1]:s.NOTEQUAL};function Gt(U,A){if(A.type===la&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===si||A.magFilter===Oh||A.magFilter===uc||A.magFilter===Es||A.minFilter===si||A.minFilter===Oh||A.minFilter===uc||A.minFilter===Es)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,Ht[A.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,Ht[A.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,Ht[A.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,ae[A.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,yt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Hn||A.minFilter!==uc&&A.minFilter!==Es||A.type===la&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function ye(U,A){let nt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",Y),W(A));const At=A.source;let St=E.get(At);St===void 0&&(St={},E.set(At,St));const Nt=N(A);if(Nt!==U.__cacheKey){St[Nt]===void 0&&(St[Nt]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,nt=!0),St[Nt].usedTimes++;const Ot=St[U.__cacheKey];Ot!==void 0&&(St[U.__cacheKey].usedTimes--,Ot.usedTimes===0&&V(A)),U.__cacheKey=Nt,U.__webglTexture=St[Nt].texture}return nt}function ve(U,A,nt){return Math.floor(Math.floor(U/nt)/A)}function tn(U,A,nt,At){const Nt=U.updateRanges;if(Nt.length===0)i.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,nt,At,A.data);else{Nt.sort((F,mt)=>F.start-mt.start);let Ot=0;for(let F=1;F<Nt.length;F++){const mt=Nt[Ot],pt=Nt[F],Lt=mt.start+mt.count,Rt=ve(pt.start,A.width,4),Ut=ve(mt.start,A.width,4);pt.start<=Lt+1&&Rt===Ut&&ve(pt.start+pt.count-1,A.width,4)===Rt?mt.count=Math.max(mt.count,pt.start+pt.count-mt.start):(++Ot,Nt[Ot]=pt)}Nt.length=Ot+1;const dt=i.getParameter(s.UNPACK_ROW_LENGTH),gt=i.getParameter(s.UNPACK_SKIP_PIXELS),Dt=i.getParameter(s.UNPACK_SKIP_ROWS);i.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let F=0,mt=Nt.length;F<mt;F++){const pt=Nt[F],Lt=Math.floor(pt.start/4),Rt=Math.ceil(pt.count/4),Ut=Lt%A.width,Qt=Math.floor(Lt/A.width),ee=Rt,Tt=1;i.pixelStorei(s.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(s.UNPACK_SKIP_ROWS,Qt),i.texSubImage2D(s.TEXTURE_2D,0,Ut,Qt,ee,Tt,nt,At,A.data)}U.clearUpdateRanges(),i.pixelStorei(s.UNPACK_ROW_LENGTH,dt),i.pixelStorei(s.UNPACK_SKIP_PIXELS,gt),i.pixelStorei(s.UNPACK_SKIP_ROWS,Dt)}}function ze(U,A,nt){let At=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(At=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(At=s.TEXTURE_3D);const St=ye(U,A),Nt=A.source;i.bindTexture(At,U.__webglTexture,s.TEXTURE0+nt);const Ot=r.get(Nt);if(Nt.version!==Ot.__version||St===!0){if(i.activeTexture(s.TEXTURE0+nt),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Tt=Ce.getPrimaries(Ce.workingColorSpace),qt=A.colorSpace===Ms?null:Ce.getPrimaries(A.colorSpace),he=A.colorSpace===Ms||Tt===qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}i.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let gt=w(A.image,!1,l.maxTextureSize);gt=te(A,gt);const Dt=f.convert(A.format,A.colorSpace),F=f.convert(A.type);let mt=P(A.internalFormat,Dt,F,A.normalized,A.colorSpace,A.isVideoTexture);Gt(At,A);let pt;const Lt=A.mipmaps,Rt=A.isVideoTexture!==!0,Ut=Ot.__version===void 0||St===!0,Qt=Nt.dataReady,ee=b(A,gt);if(A.isDepthTexture)mt=y(A.format===bs,A.type),Ut&&(Rt?i.texStorage2D(s.TEXTURE_2D,1,mt,gt.width,gt.height):i.texImage2D(s.TEXTURE_2D,0,mt,gt.width,gt.height,0,Dt,F,null));else if(A.isDataTexture)if(Lt.length>0){Rt&&Ut&&i.texStorage2D(s.TEXTURE_2D,ee,mt,Lt[0].width,Lt[0].height);for(let Tt=0,qt=Lt.length;Tt<qt;Tt++)pt=Lt[Tt],Rt?Qt&&i.texSubImage2D(s.TEXTURE_2D,Tt,0,0,pt.width,pt.height,Dt,F,pt.data):i.texImage2D(s.TEXTURE_2D,Tt,mt,pt.width,pt.height,0,Dt,F,pt.data);A.generateMipmaps=!1}else Rt?(Ut&&i.texStorage2D(s.TEXTURE_2D,ee,mt,gt.width,gt.height),Qt&&tn(A,gt,Dt,F)):i.texImage2D(s.TEXTURE_2D,0,mt,gt.width,gt.height,0,Dt,F,gt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Rt&&Ut&&i.texStorage3D(s.TEXTURE_2D_ARRAY,ee,mt,Lt[0].width,Lt[0].height,gt.depth);for(let Tt=0,qt=Lt.length;Tt<qt;Tt++)if(pt=Lt[Tt],A.format!==ua)if(Dt!==null)if(Rt){if(Qt)if(A.layerUpdates.size>0){const he=MS(pt.width,pt.height,A.format,A.type);for(const zt of A.layerUpdates){const Pe=pt.data.subarray(zt*he/pt.data.BYTES_PER_ELEMENT,(zt+1)*he/pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Tt,0,0,zt,pt.width,pt.height,1,Dt,Pe)}}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Tt,0,0,0,pt.width,pt.height,gt.depth,Dt,pt.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Tt,mt,pt.width,pt.height,gt.depth,0,pt.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?Qt&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,Tt,0,0,0,pt.width,pt.height,gt.depth,Dt,F,pt.data):i.texImage3D(s.TEXTURE_2D_ARRAY,Tt,mt,pt.width,pt.height,gt.depth,0,Dt,F,pt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Rt&&Ut&&i.texStorage2D(s.TEXTURE_2D,ee,mt,Lt[0].width,Lt[0].height);for(let Tt=0,qt=Lt.length;Tt<qt;Tt++)pt=Lt[Tt],A.format!==ua?Dt!==null?Rt?Qt&&i.compressedTexSubImage2D(s.TEXTURE_2D,Tt,0,0,pt.width,pt.height,Dt,pt.data):i.compressedTexImage2D(s.TEXTURE_2D,Tt,mt,pt.width,pt.height,0,pt.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?Qt&&i.texSubImage2D(s.TEXTURE_2D,Tt,0,0,pt.width,pt.height,Dt,F,pt.data):i.texImage2D(s.TEXTURE_2D,Tt,mt,pt.width,pt.height,0,Dt,F,pt.data)}else if(A.isDataArrayTexture)if(Rt){if(Ut&&i.texStorage3D(s.TEXTURE_2D_ARRAY,ee,mt,gt.width,gt.height,gt.depth),Qt)if(A.layerUpdates.size>0){const Tt=MS(gt.width,gt.height,A.format,A.type);for(const qt of A.layerUpdates){const he=gt.data.subarray(qt*Tt/gt.data.BYTES_PER_ELEMENT,(qt+1)*Tt/gt.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,qt,gt.width,gt.height,1,Dt,F,he)}A.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Dt,F,gt.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,mt,gt.width,gt.height,gt.depth,0,Dt,F,gt.data);else if(A.isData3DTexture)Rt?(Ut&&i.texStorage3D(s.TEXTURE_3D,ee,mt,gt.width,gt.height,gt.depth),Qt&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Dt,F,gt.data)):i.texImage3D(s.TEXTURE_3D,0,mt,gt.width,gt.height,gt.depth,0,Dt,F,gt.data);else if(A.isFramebufferTexture){if(Ut)if(Rt)i.texStorage2D(s.TEXTURE_2D,ee,mt,gt.width,gt.height);else{let Tt=gt.width,qt=gt.height;for(let he=0;he<ee;he++)i.texImage2D(s.TEXTURE_2D,he,mt,Tt,qt,0,Dt,F,null),Tt>>=1,qt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){const Tt=s.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),gt.parentNode!==Tt){Tt.appendChild(gt),_.add(A),Tt.onpaint=qt=>{const he=qt.changedElements;for(const zt of _)he.includes(zt.image)&&(zt.needsUpdate=!0)},Tt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,gt);else{const he=s.RGBA,zt=s.RGBA,Pe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,he,zt,Pe,gt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Rt&&Ut){const Tt=le(Lt[0]);i.texStorage2D(s.TEXTURE_2D,ee,mt,Tt.width,Tt.height)}for(let Tt=0,qt=Lt.length;Tt<qt;Tt++)pt=Lt[Tt],Rt?Qt&&i.texSubImage2D(s.TEXTURE_2D,Tt,0,0,Dt,F,pt):i.texImage2D(s.TEXTURE_2D,Tt,mt,Dt,F,pt);A.generateMipmaps=!1}else if(Rt){if(Ut){const Tt=le(gt);i.texStorage2D(s.TEXTURE_2D,ee,mt,Tt.width,Tt.height)}Qt&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Dt,F,gt)}else i.texImage2D(s.TEXTURE_2D,0,mt,Dt,F,gt);O(A)&&A.mipmapsAutoUpdate===!0&&L(At),Ot.__version=Nt.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Oe(U,A,nt){if(A.image.length!==6)return;const At=ye(U,A),St=A.source;i.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+nt);const Nt=r.get(St);if(St.version!==Nt.__version||At===!0){i.activeTexture(s.TEXTURE0+nt);const Ot=Ce.getPrimaries(Ce.workingColorSpace),dt=A.colorSpace===Ms?null:Ce.getPrimaries(A.colorSpace),gt=A.colorSpace===Ms||Ot===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Dt=A.isCompressedTexture||A.image[0].isCompressedTexture,F=A.image[0]&&A.image[0].isDataTexture,mt=[];for(let zt=0;zt<6;zt++)!Dt&&!F?mt[zt]=w(A.image[zt],!0,l.maxCubemapSize):mt[zt]=F?A.image[zt].image:A.image[zt],mt[zt]=te(A,mt[zt]);const pt=mt[0],Lt=f.convert(A.format,A.colorSpace),Rt=f.convert(A.type);let Ut=P(A.internalFormat,Lt,Rt,A.normalized,A.colorSpace);const Qt=A.isVideoTexture!==!0,ee=Nt.__version===void 0||At===!0,Tt=St.dataReady;let qt=b(A,pt);Gt(s.TEXTURE_CUBE_MAP,A);let he;if(A.isDepthTexture){if(Ut=y(A.format===bs,A.type),ee)if(Qt)i.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ut,pt.width,pt.height);else for(let zt=0;zt<6;zt++)i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,pt.width,pt.height,0,Lt,Rt,null)}else if(Dt){Qt&&ee&&i.texStorage2D(s.TEXTURE_CUBE_MAP,qt,Ut,pt.width,pt.height);for(let zt=0;zt<6;zt++){he=mt[zt].mipmaps;for(let Pe=0;Pe<he.length;Pe++){const an=he[Pe];A.format!==ua?Lt!==null?Qt?Tt&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe,0,0,an.width,an.height,Lt,an.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe,Ut,an.width,an.height,0,an.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?Tt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe,0,0,an.width,an.height,Lt,Rt,an.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe,Ut,an.width,an.height,0,Lt,Rt,an.data)}}}else{if(he=A.mipmaps,Qt&&ee){he.length>0&&qt++;const zt=le(mt[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,qt,Ut,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(F){Qt?Tt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,mt[zt].width,mt[zt].height,Lt,Rt,mt[zt].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,mt[zt].width,mt[zt].height,0,Lt,Rt,mt[zt].data);for(let Pe=0;Pe<he.length;Pe++){const oi=he[Pe].image[zt].image;Qt?Tt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe+1,0,0,oi.width,oi.height,Lt,Rt,oi.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe+1,Ut,oi.width,oi.height,0,Lt,Rt,oi.data)}}else{Qt?Tt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Lt,Rt,mt[zt]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,Lt,Rt,mt[zt]);for(let Pe=0;Pe<he.length;Pe++){const an=he[Pe];Qt?Tt&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe+1,0,0,Lt,Rt,an.image[zt]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Pe+1,Ut,Lt,Rt,an.image[zt])}}}O(A)&&A.mipmapsAutoUpdate===!0&&L(s.TEXTURE_CUBE_MAP),Nt.__version=St.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function se(U,A,nt,At,St,Nt){const Ot=f.convert(nt.format,nt.colorSpace),dt=f.convert(nt.type),gt=P(nt.internalFormat,Ot,dt,nt.normalized,nt.colorSpace),Dt=r.get(A),F=r.get(nt);if(F.__renderTarget=A,!Dt.__hasExternalTextures){const mt=Math.max(1,A.width>>Nt),pt=Math.max(1,A.height>>Nt);St===s.TEXTURE_3D||St===s.TEXTURE_2D_ARRAY?i.texImage3D(St,Nt,gt,mt,pt,A.depth,0,Ot,dt,null):i.texImage2D(St,Nt,gt,mt,pt,0,Ot,dt,null)}i.bindFramebuffer(s.FRAMEBUFFER,U),It(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,St,F.__webglTexture,0,Ye(A)):(St===s.TEXTURE_2D||St>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,At,St,F.__webglTexture,Nt),i.bindFramebuffer(s.FRAMEBUFFER,null)}function hn(U,A,nt){if(s.bindRenderbuffer(s.RENDERBUFFER,U),A.depthBuffer){const At=A.depthTexture,St=At&&At.isDepthTexture?At.type:null,Nt=y(A.stencilBuffer,St),Ot=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;It(A)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye(A),Nt,A.width,A.height):nt?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye(A),Nt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Nt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ot,s.RENDERBUFFER,U)}else{const At=A.textures;for(let St=0;St<At.length;St++){const Nt=At[St],Ot=f.convert(Nt.format,Nt.colorSpace),dt=f.convert(Nt.type),gt=P(Nt.internalFormat,Ot,dt,Nt.normalized,Nt.colorSpace);It(A)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye(A),gt,A.width,A.height):nt?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye(A),gt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,gt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function en(U,A,nt){const At=A.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(s.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const St=r.get(A.depthTexture);St.__renderTarget=A;const Nt=At?A.depthTexture.image[0]:A.depthTexture.image;(!St.__webglTexture||Nt.width!==A.width||Nt.height!==A.height)&&(Nt.width=A.width,Nt.height=A.height,A.depthTexture.needsUpdate=!0),At?bt(A.depthTexture,0):$(A.depthTexture,0);const Ot=St.__webglTexture,dt=Ye(A),gt=At?s.TEXTURE_CUBE_MAP_POSITIVE_X+nt:s.TEXTURE_2D,Dt=A.depthTexture.format===bs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===As)It(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Dt,gt,Ot,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,Dt,gt,Ot,0);else if(A.depthTexture.format===bs)It(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Dt,gt,Ot,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,Dt,gt,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(U){const A=r.get(U),nt=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){const At=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),At){const St=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,At.removeEventListener("dispose",St)};At.addEventListener("dispose",St),A.__depthDisposeCallback=St}A.__boundDepthTexture=At}if(U.depthTexture&&!A.__autoAllocateDepthBuffer)if(nt)for(let At=0;At<6;At++)en(A.__webglFramebuffer[At],U,At);else U.texture.mipmaps.length>0?en(A.__webglFramebuffer[0],U,0):en(A.__webglFramebuffer,U,0);else if(nt){A.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(i.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[At]),A.__webglDepthbuffer[At]===void 0)A.__webglDepthbuffer[At]=s.createRenderbuffer(),hn(A.__webglDepthbuffer[At],U,!1);else{const St=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Nt=A.__webglDepthbuffer[At];s.bindRenderbuffer(s.RENDERBUFFER,Nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,Nt)}}else if(U.texture.mipmaps.length>0?i.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),hn(A.__webglDepthbuffer,U,!1);else{const St=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Nt=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,Nt)}i.bindFramebuffer(s.FRAMEBUFFER,null)}function Nn(U,A,nt){const At=r.get(U);A!==void 0&&se(At.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),nt!==void 0&&pn(U)}function Dn(U){const A=U.texture,nt=r.get(U),At=r.get(A);U.addEventListener("dispose",J),W(U);const St=U.textures,Nt=U.isWebGLCubeRenderTarget===!0,Ot=St.length>1;if(Ot||(At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture()),At.__version=A.version,d.memory.textures++),Nt){nt.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(A.mipmaps.length>0){nt.__webglFramebuffer[dt]=[];for(let gt=0;gt<A.mipmaps.length;gt++)nt.__webglFramebuffer[dt][gt]=s.createFramebuffer()}else nt.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let dt=0;dt<A.mipmaps.length;dt++)nt.__webglFramebuffer[dt]=s.createFramebuffer()}else nt.__webglFramebuffer=s.createFramebuffer();if(Ot)for(let dt=0,gt=St.length;dt<gt;dt++){const Dt=r.get(St[dt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=s.createTexture(),d.memory.textures++)}if(U.samples>0&&It(U)===!1){nt.__webglMultisampledFramebuffer=s.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let dt=0;dt<St.length;dt++){const gt=St[dt];nt.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,nt.__webglColorRenderbuffer[dt]);const Dt=f.convert(gt.format,gt.colorSpace),F=f.convert(gt.type),mt=P(gt.internalFormat,Dt,F,gt.normalized,gt.colorSpace,U.isXRRenderTarget===!0),pt=Ye(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,mt,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,nt.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(nt.__webglDepthRenderbuffer=s.createRenderbuffer(),hn(nt.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Nt){i.bindTexture(s.TEXTURE_CUBE_MAP,At.__webglTexture),Gt(s.TEXTURE_CUBE_MAP,A);for(let dt=0;dt<6;dt++)if(A.mipmaps.length>0)for(let gt=0;gt<A.mipmaps.length;gt++)se(nt.__webglFramebuffer[dt][gt],U,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else se(nt.__webglFramebuffer[dt],U,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);O(A)?L(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}else if(Ot){for(let dt=0,gt=St.length;dt<gt;dt++){const Dt=St[dt],F=r.get(Dt);let mt=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(mt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(mt,F.__webglTexture),Gt(mt,Dt),se(nt.__webglFramebuffer,U,Dt,s.COLOR_ATTACHMENT0+dt,mt,0),O(Dt)&&L(mt)}i.unbindTexture()}else{let dt=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(dt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(dt,At.__webglTexture),Gt(dt,A),A.mipmaps.length>0)for(let gt=0;gt<A.mipmaps.length;gt++)se(nt.__webglFramebuffer[gt],U,A,s.COLOR_ATTACHMENT0,dt,gt);else se(nt.__webglFramebuffer,U,A,s.COLOR_ATTACHMENT0,dt,0);O(A)?L(dt):A.mipmaps.length>0&&s.texParameteri(dt,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}U.depthBuffer&&pn(U)}function q(U){const A=U.textures;for(let nt=0,At=A.length;nt<At;nt++){const St=A[nt];if(O(St)&&St.mipmapsAutoUpdate===!0){const Nt=B(U),Ot=r.get(St).__webglTexture;i.bindTexture(Nt,Ot),L(Nt),i.unbindTexture()}}}const Gn=[];function Ge(U){if(U.samples>0){if(It(U)===!1){const A=U.textures,nt=U.width,At=U.height;let St=s.COLOR_BUFFER_BIT;const Nt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ot=r.get(U),dt=A.length>1;if(dt)for(let Dt=0;Dt<A.length;Dt++)i.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Dt=0;Dt<A.length;Dt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(St|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(St|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const F=r.get(A[Dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,nt,At,0,0,nt,At,St,s.NEAREST),m===!0&&(Gn.length=0,Gn.push(s.COLOR_ATTACHMENT0+Dt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Gn.push(Nt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Gn))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let Dt=0;Dt<A.length;Dt++){i.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const F=r.get(A[Dt]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,F,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&m){const A=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ye(U){return Math.min(l.maxSamples,U.samples)}function It(U){const A=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ze(U){const A=d.render.frame;S.get(U)!==A&&(S.set(U,A),U.update())}function te(U,A){const nt=U.colorSpace,At=U.format,St=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||nt!==Xc&&nt!==Ms&&(Ce.getTransfer(nt)===qe?(At!==ua||St!==vi)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",nt)),A}function le(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(p.width=U.naturalWidth||U.width,p.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(p.width=U.displayWidth,p.height=U.displayHeight):(p.width=U.width,p.height=U.height),p}this.allocateTextureUnit=ie,this.resetTextureUnits=ot,this.getTextureUnits=Mt,this.setTextureUnits=Xt,this.setTexture2D=$,this.setTexture2DArray=xt,this.setTexture3D=Et,this.setTextureCube=bt,this.rebindTextures=Nn,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=se,this.useMultisampledRTT=It,this.dispose=et}function W2(s,e){function i(r,l=Ms){let f;const d=Ce.getTransfer(l);if(r===vi)return s.UNSIGNED_BYTE;if(r===um)return s.UNSIGNED_SHORT_4_4_4_4;if(r===cm)return s.UNSIGNED_SHORT_5_5_5_1;if(r===gx)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===_x)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===px)return s.BYTE;if(r===mx)return s.SHORT;if(r===Ul)return s.UNSIGNED_SHORT;if(r===lm)return s.INT;if(r===fa)return s.UNSIGNED_INT;if(r===la)return s.FLOAT;if(r===da)return s.HALF_FLOAT;if(r===vx)return s.ALPHA;if(r===Sx)return s.RGB;if(r===ua)return s.RGBA;if(r===As)return s.DEPTH_COMPONENT;if(r===bs)return s.DEPTH_STENCIL;if(r===xx)return s.RED;if(r===fm)return s.RED_INTEGER;if(r===nr)return s.RG;if(r===dm)return s.RG_INTEGER;if(r===hm)return s.RGBA_INTEGER;if(r===Uc||r===Oc||r===Pc||r===Ic)if(d===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Uc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Oc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Pc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ic)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Uc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Oc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Pc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ic)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Mp||r===yp||r===Ep||r===bp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===Mp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===yp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ep)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===bp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Tp||r===Ap||r===Rp||r===Cp||r===wp||r===Vc||r===Np)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===Tp||r===Ap)return d===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===Rp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(r===Cp)return f.COMPRESSED_R11_EAC;if(r===wp)return f.COMPRESSED_SIGNED_R11_EAC;if(r===Vc)return f.COMPRESSED_RG11_EAC;if(r===Np)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Dp||r===Lp||r===Up||r===Op||r===Pp||r===Ip||r===Bp||r===Fp||r===zp||r===Hp||r===Gp||r===Vp||r===kp||r===Xp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===Dp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Lp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Up)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Op)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Pp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ip)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Bp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Hp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Gp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Vp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===kp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Xp)return d===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wp||r===qp||r===Yp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Wp)return d===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===qp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Yp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Zp||r===Kp||r===kc||r===jp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Zp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Kp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===kc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===jp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===vo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const q2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y2=`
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

}`;class Z2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new Lx(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new ir({vertexShader:q2,fragmentShader:Y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new za(new Jc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K2 extends ar{constructor(e,i){super();const r=this;let l=null,f=1,d=null,h="local-floor",m=1,p=null,S=null,_=null,v=null,E=null,T=null;const D=typeof XRWebGLBinding<"u",x=new Z2,M={},w=i.getContextAttributes();let O=null,L=null;const B=[],P=[],y=new Ue;let b=null,W=null;const k=new Xi;k.viewport=new ln;const Y=new Xi;Y.viewport=new ln;const J=[k,Y],ht=new oR;let X=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let $=B[N];return $===void 0&&($=new kh,B[N]=$),$.getTargetRaySpace()},this.getControllerGrip=function(N){let $=B[N];return $===void 0&&($=new kh,B[N]=$),$.getGripSpace()},this.getHand=function(N){let $=B[N];return $===void 0&&($=new kh,B[N]=$),$.getHandSpace()};function Z(N){const $=P.indexOf(N.inputSource);if($===-1)return;const xt=B[$];xt!==void 0&&(xt.update(N.inputSource,N.frame,p||d),xt.dispatchEvent({type:N.type,data:N.inputSource}))}function V(){l.removeEventListener("select",Z),l.removeEventListener("selectstart",Z),l.removeEventListener("selectend",Z),l.removeEventListener("squeeze",Z),l.removeEventListener("squeezestart",Z),l.removeEventListener("squeezeend",Z),l.removeEventListener("end",V),l.removeEventListener("inputsourceschange",ct);for(let N=0;N<B.length;N++){const $=P[N];$!==null&&(P[N]=null,B[N].disconnect($))}X=null,et=null,x.reset();for(const N in M)delete M[N];if(e.setRenderTarget(O),E=null,v=null,_=null,l=null,L=null,ie.stop(),r.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),W!==null){const N=W.camera;N.fov=W.fov,N.zoom=W.zoom,N.updateProjectionMatrix(),W=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){f=N,r.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){h=N,r.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(N){p=N},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return _===null&&D&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(N){if(l=N,l!==null){if(O=e.getRenderTarget(),l.addEventListener("select",Z),l.addEventListener("selectstart",Z),l.addEventListener("selectend",Z),l.addEventListener("squeeze",Z),l.addEventListener("squeezestart",Z),l.addEventListener("squeezeend",Z),l.addEventListener("end",V),l.addEventListener("inputsourceschange",ct),w.xrCompatible!==!0&&await i.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Et=null,bt=null;w.depth&&(bt=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,xt=w.stencil?bs:As,Et=w.stencil?vo:fa);const Ht={colorFormat:i.RGBA8,depthFormat:bt,scaleFactor:f};_=this.getBinding(),v=_.createProjectionLayer(Ht),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new ca(v.textureWidth,v.textureHeight,{format:ua,type:vi,depthTexture:new So(v.textureWidth,v.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const xt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(l,i,xt),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new ca(E.framebufferWidth,E.framebufferHeight,{format:ua,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),ie.setContext(l),ie.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ct(N){for(let $=0;$<N.removed.length;$++){const xt=N.removed[$],Et=P.indexOf(xt);Et>=0&&(P[Et]=null,B[Et].disconnect(xt))}for(let $=0;$<N.added.length;$++){const xt=N.added[$];let Et=P.indexOf(xt);if(Et===-1){for(let Ht=0;Ht<B.length;Ht++)if(Ht>=P.length){P.push(xt),Et=Ht;break}else if(P[Ht]===null){P[Ht]=xt,Et=Ht;break}if(Et===-1)break}const bt=B[Et];bt&&bt.connect(xt)}}function at(N,$){$===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices($.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(l===null)return;let $=N.near,xt=N.far;x.texture!==null&&(x.depthNear>0&&($=x.depthNear),x.depthFar>0&&(xt=x.depthFar)),ht.near=Y.near=k.near=$,ht.far=Y.far=k.far=xt,(X!==ht.near||et!==ht.far)&&(l.updateRenderState({depthNear:ht.near,depthFar:ht.far}),X=ht.near,et=ht.far),ht.layers.mask=N.layers.mask|6,k.layers.mask=ht.layers.mask&-5,Y.layers.mask=ht.layers.mask&-3;const Et=N.parent,bt=ht.cameras;at(ht,Et);for(let Ht=0;Ht<bt.length;Ht++)at(bt[Ht],Et);ht.projectionMatrix.copy(k.projectionMatrix),ht.projectionMatrixInverse.copy(k.projectionMatrixInverse),W===null&&N.isPerspectiveCamera&&(W={camera:N,fov:N.fov,zoom:N.zoom}),ot(N,ht,Et)};function ot(N,$,xt){xt===null?N.matrix.copy($.matrixWorld):(N.matrix.copy(xt.matrixWorld),N.matrix.invert(),N.matrix.multiply($.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy($.projectionMatrix),N.projectionMatrixInverse.copy($.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Jp*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return ht},this.getFoveation=function(){if(!(v===null&&E===null))return m},this.setFoveation=function(N){m=N,v!==null&&(v.fixedFoveation=N),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=N)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ht)},this.getCameraTexture=function(N){return M[N]};let Mt=null;function Xt(N,$){if(S=$.getViewerPose(p||d),T=$,S!==null){const xt=S.views;E!==null&&(e.setRenderTargetFramebuffer(L,E.framebuffer),e.setRenderTarget(L));let Et=!1;xt.length!==ht.cameras.length&&(ht.cameras.length=0,Et=!0);for(let yt=0;yt<xt.length;yt++){const Gt=xt[yt];let ye=null;if(E!==null)ye=E.getViewport(Gt);else{const tn=_.getViewSubImage(v,Gt);ye=tn.viewport,yt===0&&(e.setRenderTargetTextures(L,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(L))}let ve=J[yt];ve===void 0&&(ve=new Xi,ve.layers.enable(yt),ve.viewport=new ln,J[yt]=ve),ve.matrix.fromArray(Gt.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Gt.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(ye.x,ye.y,ye.width,ye.height),yt===0&&(ht.matrix.copy(ve.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale)),Et===!0&&ht.cameras.push(ve)}const bt=l.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&D){_=r.getBinding();const yt=_.getDepthInformation(xt[0]);yt&&yt.isValid&&yt.texture&&x.init(yt,l.renderState)}if(bt&&bt.includes("camera-access")&&D){e.state.unbindTexture(),_=r.getBinding();for(let yt=0;yt<xt.length;yt++){const Gt=xt[yt].camera;if(Gt){let ye=M[Gt];ye||(ye=new Lx,M[Gt]=ye);const ve=_.getCameraImage(Gt);ye.sourceTexture=ve}}}}for(let xt=0;xt<B.length;xt++){const Et=P[xt],bt=B[xt];Et!==null&&bt!==void 0&&bt.update(Et,$,p||d)}Mt&&Mt(N,$),$.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:$}),T=null}const ie=new Bx;ie.setAnimationLoop(Xt),this.setAnimationLoop=function(N){Mt=N},this.dispose=function(){}}}const j2=new un,Yx=new de;Yx.set(-1,0,0,0,1,0,0,0,1);function Q2(s,e){function i(x,M){x.matrixAutoUpdate===!0&&x.updateMatrix(),M.value.copy(x.matrix)}function r(x,M){M.color.getRGB(x.fogColor.value,Ux(s)),M.isFog?(x.fogNear.value=M.near,x.fogFar.value=M.far):M.isFogExp2&&(x.fogDensity.value=M.density)}function l(x,M,w,O,L){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?f(x,M):M.isMeshLambertMaterial?(f(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(f(x,M),_(x,M)):M.isMeshPhongMaterial?(f(x,M),S(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(f(x,M),v(x,M),M.isMeshPhysicalMaterial&&E(x,M,L)):M.isMeshMatcapMaterial?(f(x,M),T(x,M)):M.isMeshDepthMaterial?f(x,M):M.isMeshDistanceMaterial?(f(x,M),D(x,M)):M.isMeshNormalMaterial?f(x,M):M.isLineBasicMaterial?(d(x,M),M.isLineDashedMaterial&&h(x,M)):M.isPointsMaterial?m(x,M,w,O):M.isSpriteMaterial?p(x,M):M.isShadowMaterial?(x.color.value.copy(M.color),x.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function f(x,M){x.opacity.value=M.opacity,M.color&&x.diffuse.value.copy(M.color),M.emissive&&x.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.bumpMap&&(x.bumpMap.value=M.bumpMap,i(M.bumpMap,x.bumpMapTransform),x.bumpScale.value=M.bumpScale,M.side===ri&&(x.bumpScale.value*=-1)),M.normalMap&&(x.normalMap.value=M.normalMap,i(M.normalMap,x.normalMapTransform),x.normalScale.value.copy(M.normalScale),M.side===ri&&x.normalScale.value.negate()),M.displacementMap&&(x.displacementMap.value=M.displacementMap,i(M.displacementMap,x.displacementMapTransform),x.displacementScale.value=M.displacementScale,x.displacementBias.value=M.displacementBias),M.emissiveMap&&(x.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,x.emissiveMapTransform)),M.specularMap&&(x.specularMap.value=M.specularMap,i(M.specularMap,x.specularMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest);const w=e.get(M),O=w.envMap,L=w.envMapRotation;O&&(x.envMap.value=O,x.envMapRotation.value.setFromMatrix4(j2.makeRotationFromEuler(L)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Yx),x.reflectivity.value=M.reflectivity,x.ior.value=M.ior,x.refractionRatio.value=M.refractionRatio),M.lightMap&&(x.lightMap.value=M.lightMap,x.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,x.lightMapTransform)),M.aoMap&&(x.aoMap.value=M.aoMap,x.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,x.aoMapTransform))}function d(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform))}function h(x,M){x.dashSize.value=M.dashSize,x.totalSize.value=M.dashSize+M.gapSize,x.scale.value=M.scale}function m(x,M,w,O){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.size.value=M.size*w,x.scale.value=O*.5,M.map&&(x.map.value=M.map,i(M.map,x.uvTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function p(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.rotation.value=M.rotation,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function S(x,M){x.specular.value.copy(M.specular),x.shininess.value=Math.max(M.shininess,1e-4)}function _(x,M){M.gradientMap&&(x.gradientMap.value=M.gradientMap)}function v(x,M){x.metalness.value=M.metalness,M.metalnessMap&&(x.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,x.metalnessMapTransform)),x.roughness.value=M.roughness,M.roughnessMap&&(x.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,x.roughnessMapTransform)),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)}function E(x,M,w){x.ior.value=M.ior,M.diffuseRoughness>0&&(x.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),M.sheen>0&&(x.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),x.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(x.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,x.sheenColorMapTransform)),M.sheenRoughnessMap&&(x.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,x.sheenRoughnessMapTransform))),M.clearcoat>0&&(x.clearcoat.value=M.clearcoat,x.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(x.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,x.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(x.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===ri&&x.clearcoatNormalScale.value.negate())),M.dispersion>0&&(x.dispersion.value=M.dispersion),M.retroreflectivity>0&&(x.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(x.iridescence.value=M.iridescence,x.iridescenceIOR.value=M.iridescenceIOR,x.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(x.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,x.iridescenceMapTransform)),M.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),M.transmission>0&&(x.transmission.value=M.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),M.transmissionMap&&(x.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,x.transmissionMapTransform)),x.thickness.value=M.thickness,M.thicknessMap&&(x.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=M.attenuationDistance,x.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(x.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(x.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=M.specularIntensity,x.specularColor.value.copy(M.specularColor),M.specularColorMap&&(x.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,x.specularColorMapTransform)),M.specularIntensityMap&&(x.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,x.specularIntensityMapTransform))}function T(x,M){M.matcap&&(x.matcap.value=M.matcap)}function D(x,M){const w=e.get(M).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function J2(s,e,i,r){let l={},f={};function d(w,O){const L=O.program;r.uniformBlockBinding(w,L,l[w.id])}function h(w,O){let L=l[w.id];L===void 0&&(T(w),L=m(w),l[w.id]=L,w.addEventListener("dispose",x));const B=O.program;r.updateUBOMapping(w,B);const P=e.render.frame;f[w.id]!==P&&(p(w),f[w.id]=P)}function m(w){const O=s.createBuffer(),L=w.__size,B=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,O),s.bufferData(s.UNIFORM_BUFFER,L,B),s.bindBuffer(s.UNIFORM_BUFFER,null),O}function p(w){const O=l[w.id],L=w.uniforms,B=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,O);for(let P=0,y=L.length;P<y;P++){const b=L[P];if(Array.isArray(b))for(let W=0,k=b.length;W<k;W++)S(b[W],P,W,B);else S(b,P,0,B)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(w,O,L,B){if(v(w,O,L,B)===!0){const P=w.__offset,y=w.value;if(Array.isArray(y)){let b=0;for(let W=0;W<y.length;W++){const k=y[W],Y=D(k,!0);_(k,w.__data,b),b+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else _(y,w.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,P,w.__data)}}function _(w,O,L){typeof w=="number"||typeof w=="boolean"?O[L]=w:w.isMatrix3?(O[L]=w.elements[0],O[L+1]=w.elements[1],O[L+2]=w.elements[2],O[L+3]=0,O[L+4]=w.elements[3],O[L+5]=w.elements[4],O[L+6]=w.elements[5],O[L+7]=0,O[L+8]=w.elements[6],O[L+9]=w.elements[7],O[L+10]=w.elements[8],O[L+11]=0):ArrayBuffer.isView(w)?O.set(w.subarray(0,O.length-L),L):w.toArray(O,L)}function v(w,O,L,B){const P=w.value,y=O+"_"+L;if(Array.isArray(P)){B[y]===void 0&&(B[y]=[]);const b=B[y];let W=!1;for(let k=0;k<P.length;k++)E(P[k],b,k)===!0&&(W=!0);return W}return E(P,B,y)}function E(w,O,L){if(O[L]===void 0)return typeof w=="number"||typeof w=="boolean"?O[L]=w:ArrayBuffer.isView(w)?O[L]=w.slice():O[L]=w.clone(),!0;{const B=O[L];if(typeof w=="number"||typeof w=="boolean"){if(B!==w)return O[L]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(B.equals(w)===!1)return B.copy(w),!0}}return!1}function T(w){const O=w.uniforms;let L=0;const B=16;for(let y=0,b=O.length;y<b;y++){const W=Array.isArray(O[y])?O[y]:[O[y]];for(let k=0,Y=W.length;k<Y;k++){const J=W[k],ht=Array.isArray(J.value)?J.value:[J.value],X=Array.isArray(O[y])||Array.isArray(J.value);let et=L;for(let V=0,ct=ht.length;V<ct;V++){const at=ht[V],ot=D(at,X),Mt=L%B,Xt=Mt%ot.boundary,ie=Mt+Xt;L+=Xt,ie!==0&&B-ie<ot.storage&&(L+=B-ie),V===0&&(et=L),L+=ot.storage}const Z=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new Z((L-et)/Float32Array.BYTES_PER_ELEMENT),J.__offset=et}}const P=L%B;return P>0&&(L+=B-P),w.__size=L,w.__cache={},this}function D(w,O){const L={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(L.boundary=4,L.storage=4):w.isVector2?(L.boundary=8,L.storage=8):w.isVector3||w.isColor?(L.boundary=16,L.storage=12):w.isVector4?(L.boundary=16,L.storage=16):w.isMatrix3?(L.boundary=16,L.storage=48):w.isMatrix4?(L.boundary=16,L.storage=64):w.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(L.boundary=16,L.storage=w.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",w),O===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function x(w){const O=w.target;O.removeEventListener("dispose",x),s.deleteBuffer(l[O.id]),delete l[O.id],delete f[O.id]}function M(){for(const w in l)s.deleteBuffer(l[w]);l={},f={}}return{bind:d,update:h,dispose:M}}const $2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ra=null;function tN(){return ra===null&&(ra=new Y1($2,16,16,nr,da),ra.name="DFG_LUT",ra.minFilter=si,ra.magFilter=si,ra.wrapS=Pa,ra.wrapT=Pa,ra.generateMipmaps=!1,ra.needsUpdate=!0),ra}class eN{constructor(e={}){const{canvas:i=_1(),context:r=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:E=vi}=e;this.isWebGLRenderer=!0;let T;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=r.getContextAttributes().alpha}else T=d;const D=E,x=new Set([hm,dm,fm]),M=new Set([vi,fa,Ul,vo,um,cm]),w=new Uint32Array(4),O=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let B=null,P=null;const y=[],b=[];let W=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ia,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let Y=!1,J=null,ht=null,X=null,et=null;this._outputColorSpace=Di;let Z=0,V=0,ct=null,at=-1,ot=null;const Mt=new ln,Xt=new ln;let ie=null;const N=new Le(0);let $=0,xt=i.width,Et=i.height,bt=1,Ht=null,ae=null;const yt=new ln(0,0,xt,Et),Gt=new ln(0,0,xt,Et);let ye=!1;const ve=new Pl,tn=new _m;let ze=!1,Oe=!1;const se=new un,hn=new ft,en=new ln,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nn=!1;function Dn(){return ct===null?bt:1}let q=r;function Gn(C,H){return i.getContext(C,H)}let Ge,Ye,It,Ze,te,le,U,A,nt,At,St,Nt,Ot,dt,gt,Dt,F,mt,pt,Lt,Rt,Ut,Qt;try{const C={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:S,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${om}`),i.addEventListener("webglcontextlost",qt,!1),i.addEventListener("webglcontextrestored",he,!1),i.addEventListener("webglcontextcreationerror",zt,!1),q===null){const H="webgl2";if(q=Gn(H,C),q===null)throw Gn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(C){throw i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",he,!1),i.removeEventListener("webglcontextcreationerror",zt,!1),Fe("WebGLRenderer: "+C.message),C}function ee(){Ge=new aw(q),Ge.init(),Rt=new W2(q,Ge),Ye=new Y3(q,Ge,e,Rt),It=new k2(q,Ge),Ye.reversedDepthBuffer&&v&&It.buffers.depth.setReversed(!0),ht=q.createFramebuffer(),X=q.createFramebuffer(),et=q.createFramebuffer(),Ze=new ow(q),te=new w2,le=new X2(q,Ge,It,te,Ye,Rt,Ze),U=new iw(k),A=new uR(q),Ut=new W3(q,A),nt=new sw(q,A,Ze,Ut),At=new uw(q,nt,A,Ut,Ze),mt=new lw(q,Ye,le),gt=new Z3(te),St=new C2(k,U,Ge,Ye,Ut,gt),Nt=new Q2(k,te),Ot=new D2,dt=new B2(Ge),F=new X3(k,U,It,At,T,m),Dt=new V2(k,At,Ye),Qt=new J2(q,Ze,Ye,It),pt=new q3(q,Ge,Ze),Lt=new rw(q,Ge,Ze),Ze.programs=St.programs,k.capabilities=Ye,k.extensions=Ge,k.properties=te,k.renderLists=Ot,k.shadowMap=Dt,k.state=It,k.info=Ze}D!==vi&&(W=new fw(D,i.width,i.height,h,l,f));const Tt=new K2(k,q);this.xr=Tt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const C=Ge.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ge.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(C){C!==void 0&&(bt=C,this.setSize(xt,Et,!1))},this.getSize=function(C){return C.set(xt,Et)},this.setSize=function(C,H,ut=!0){if(Tt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=C,Et=H,i.width=Math.floor(C*bt),i.height=Math.floor(H*bt),ut===!0&&(i.style.width=C+"px",i.style.height=H+"px"),W!==null&&W.setSize(i.width,i.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(xt*bt,Et*bt).floor()},this.setDrawingBufferSize=function(C,H,ut){xt=C,Et=H,bt=ut,i.width=Math.floor(C*ut),i.height=Math.floor(H*ut),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(D===vi){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Mt)},this.getViewport=function(C){return C.copy(yt)},this.setViewport=function(C,H,ut,it){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,H,ut,it),It.viewport(Mt.copy(yt).multiplyScalar(Dn()).round())},this.getScissor=function(C){return C.copy(Gt)},this.setScissor=function(C,H,ut,it){C.isVector4?Gt.set(C.x,C.y,C.z,C.w):Gt.set(C,H,ut,it),It.scissor(Xt.copy(Gt).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(C){It.setScissorTest(ye=C)},this.setOpaqueSort=function(C){Ht=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,ut=!0){let it=0;if(C){let st=!1;if(ct!==null){const Ct=ct.texture.format;st=x.has(Ct)}if(st){const Ct=ct.texture.type,Wt=M.has(Ct),wt=F.getClearColor(),Bt=F.getClearAlpha(),Zt=wt.r,re=wt.g,pe=wt.b;Wt?(w[0]=Zt,w[1]=re,w[2]=pe,w[3]=Bt,q.clearBufferuiv(q.COLOR,0,w)):(O[0]=Zt,O[1]=re,O[2]=pe,O[3]=Bt,q.clearBufferiv(q.COLOR,0,O))}else it|=q.COLOR_BUFFER_BIT}H&&(it|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(it|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&q.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),J=C},this.dispose=function(){i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",he,!1),i.removeEventListener("webglcontextcreationerror",zt,!1),F.dispose(),Ot.dispose(),dt.dispose(),le.dispose(),te.dispose(),U.dispose(),At.dispose(),nt.dispose(),Ut.dispose(),Qt.dispose(),St.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Ha),Tt.removeEventListener("sessionend",bo),ha.stop()};function qt(C){C.preventDefault(),tS("WebGLRenderer: Context Lost."),Y=!0}function he(){tS("WebGLRenderer: Context Restored."),Y=!1;const C=Ze.autoReset,H=Dt.enabled,ut=Dt.autoUpdate,it=Dt.needsUpdate,st=Dt.type;ee(),Ze.autoReset=C,Dt.enabled=H,Dt.autoUpdate=ut,Dt.needsUpdate=it,Dt.type=st}function zt(C){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Pe(C){const H=C.target;H.removeEventListener("dispose",Pe),an(H)}function an(C){oi(C),te.remove(C)}function oi(C){const H=te.get(C).programs;H!==void 0&&(H.forEach(function(ut){St.releaseProgram(ut)}),C.isShaderMaterial&&St.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,ut,it,st,Ct){H===null&&(H=pn);const Wt=st.isMesh&&st.matrixWorld.determinantAffine()<0,wt=kl(C,H,ut,it,st);It.setMaterial(it,Wt);let Bt=ut.index,Zt=1;if(it.wireframe===!0){if(Bt=nt.getWireframeAttribute(ut),Bt===void 0)return;Zt=2}const re=ut.drawRange,pe=ut.attributes.position;let Pt=re.start*Zt,xe=(re.start+re.count)*Zt;Ct!==null&&(Pt=Math.max(Pt,Ct.start*Zt),xe=Math.min(xe,(Ct.start+Ct.count)*Zt)),Bt!==null?(Pt=Math.max(Pt,0),xe=Math.min(xe,Bt.count)):pe!=null&&(Pt=Math.max(Pt,0),xe=Math.min(xe,pe.count));const sn=xe-Pt;if(sn<0||sn===1/0)return;Ut.setup(st,it,wt,ut,Bt);let Ve,Re=pt;if(Bt!==null&&(Ve=A.get(Bt),Re=Lt,Re.setIndex(Ve)),st.isMesh)it.wireframe===!0?(It.setLineWidth(it.wireframeLinewidth*Dn()),Re.setMode(q.LINES)):Re.setMode(q.TRIANGLES);else if(st.isLine){let rn=it.linewidth;rn===void 0&&(rn=1),It.setLineWidth(rn*Dn()),st.isLineSegments?Re.setMode(q.LINES):st.isLineLoop?Re.setMode(q.LINE_LOOP):Re.setMode(q.LINE_STRIP)}else st.isPoints?Re.setMode(q.POINTS):st.isSprite&&Re.setMode(q.TRIANGLES);if(st.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))Re.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const rn=st._multiDrawStarts,Kt=st._multiDrawCounts,Tn=st._multiDrawCount,Ne=Bt?A.get(Bt).bytesPerElement:1,pa=te.get(it).currentProgram.getUniforms();for(let ue=0;ue<Tn;ue++)pa.setValue(q,"_gl_DrawID",ue),Re.render(rn[ue]/Ne,Kt[ue])}else if(st.isInstancedMesh)Re.renderInstances(Pt,sn,st.count);else if(ut.isInstancedBufferGeometry){const rn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Kt=Math.min(ut.instanceCount,rn);Re.renderInstances(Pt,sn,Kt)}else Re.render(Pt,sn)};function Cs(C,H,ut,it){J!==null&&C.isNodeMaterial&&J.setObject(it,C),ze===!0&&gt.setState(C,ut,!1),C.transparent===!0&&C.side===Oa&&C.forceSinglePass===!1?(C.side=ri,C.needsUpdate=!0,Va(C,H,it),C.side=er,C.needsUpdate=!0,Va(C,H,it),C.side=Oa):Va(C,H,it)}this.compile=function(C,H,ut=null){ut===null&&(ut=C),J!==null&&J.renderStart(C,H,ut),P=dt.get(ut),P.init(H),b.push(P),ut.traverseVisible(function(st){st.isLight&&st.layers.test(H.layers)&&(P.pushLight(st),st.castShadow&&P.pushShadow(st))}),C!==ut&&C.traverseVisible(function(st){st.isLight&&st.layers.test(H.layers)&&(P.pushLight(st),st.castShadow&&P.pushShadow(st))}),P.setupLights(),J!==null&&J.updateLights(P.state.lightsArray),Oe=this.localClippingEnabled,ze=gt.init(this.clippingPlanes,Oe),ze===!0&&gt.setGlobalState(this.clippingPlanes,H),J!==null&&Dt.render(P.state.shadowsArray,ut,H);const it=new Set;return C.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const Ct=st.material;if(Ct)if(Array.isArray(Ct))for(let Wt=0;Wt<Ct.length;Wt++){const wt=Ct[Wt];Cs(wt,ut,H,st),it.add(wt)}else Cs(Ct,ut,H,st),it.add(Ct)}),P=b.pop(),J!==null&&J.renderEnd(),it},this.compileAsync=function(C,H,ut=null){const it=this.compile(C,H,ut);return new Promise(st=>{function Ct(){if(it.forEach(function(Wt){const Bt=te.get(Wt).currentProgram;(Bt===void 0||Bt.isReady())&&it.delete(Wt)}),it.size===0){st(C);return}setTimeout(Ct,10)}Ge.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Li=null;function rr(C){Li&&Li(C)}function Ha(){ha.stop()}function bo(){ha.start()}const ha=new Bx;ha.setAnimationLoop(rr),typeof self<"u"&&ha.setContext(self),this.setAnimationLoop=function(C){Li=C,Tt.setAnimationLoop(C),C===null?ha.stop():ha.start()},Tt.addEventListener("sessionstart",Ha),Tt.addEventListener("sessionend",bo),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;J!==null&&J.renderStart(C,H);const ut=Tt.enabled===!0&&Tt.isPresenting===!0,it=W!==null&&(ct===null||ut)&&W.begin(k,ct);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(H),H=Tt.getCamera()),C.isScene===!0&&C.onBeforeRender(k,C,H,ct),P=dt.get(C,b.length),P.init(H),P.state.textureUnits=le.getTextureUnits(),b.push(P),se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?tn.setFromArrayCamera(H):ve.setFromProjectionMatrix(se,qi,H.reversedDepth),Oe=this.localClippingEnabled,ze=gt.init(this.clippingPlanes,Oe),B=Ot.get(C,y.length),B.init(),y.push(B),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){const Wt=k.xr.getDepthSensingMesh();Wt!==null&&or(Wt,H,-1/0,k.sortObjects)}or(C,H,0,k.sortObjects),B.finish(),J!==null&&J.updateLights(P.state.lightsArray),k.sortObjects===!0&&B.sort(Ht,ae),Nn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Nn&&F.addToRenderList(B,C),this.info.autoReset===!0&&this.info.reset(),ze===!0&&gt.beginShadows();const st=P.state.shadowsArray;if(Dt.render(st,C,H),ze===!0&&gt.endShadows(),(it&&W.hasRenderPass())===!1){const Wt=B.opaque,wt=B.transmissive;if(P.setupLights(),H.isArrayCamera){const Bt=H.cameras;if(wt.length>0)for(let Zt=0,re=Bt.length;Zt<re;Zt++){const pe=Bt[Zt];Ga(Wt,wt,C,pe)}Nn&&F.render(C);for(let Zt=0,re=Bt.length;Zt<re;Zt++){const pe=Bt[Zt];lr(B,C,pe,pe.viewport)}}else wt.length>0&&Ga(Wt,wt,C,H),Nn&&F.render(C),lr(B,C,H)}ct!==null&&V===0&&(le.updateMultisampleRenderTarget(ct),le.updateRenderTargetMipmap(ct)),it&&W.end(k),C.isScene===!0&&C.onAfterRender(k,C,H),Ut.resetDefaultState(),at=-1,ot=null,b.pop(),b.length>0?(P=b[b.length-1],le.setTextureUnits(P.state.textureUnits),ze===!0&&gt.setGlobalState(k.clippingPlanes,P.state.camera)):P=null,y.pop(),y.length>0?B=y[y.length-1]:B=null,J!==null&&J.renderEnd()};function or(C,H,ut,it){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)ut=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)P.pushLight(C),C.castShadow&&P.pushShadow(C);else if(C.isSprite){const Wt=H.isArrayCamera?tn:ve;if(!C.frustumCulled||C.intersectsFrustum(Wt)){it&&en.setFromMatrixPosition(C.matrixWorld).applyMatrix4(se);const wt=At.update(C),Bt=C.material;Bt.visible&&B.push(C,wt,Bt,ut,en.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){const Wt=H.isArrayCamera?tn:ve;if(!C.frustumCulled||C.intersectsFrustum(Wt)){const wt=At.update(C),Bt=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),en.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),en.copy(wt.boundingSphere.center)),en.applyMatrix4(C.matrixWorld).applyMatrix4(se)),Array.isArray(Bt)){const Zt=wt.groups;for(let re=0,pe=Zt.length;re<pe;re++){const Pt=Zt[re],xe=Bt[Pt.materialIndex];xe&&xe.visible&&B.push(C,wt,xe,ut,en.z,Pt,H)}}else Bt.visible&&B.push(C,wt,Bt,ut,en.z,null,H)}}}const Ct=C.children;for(let Wt=0,wt=Ct.length;Wt<wt;Wt++)or(Ct[Wt],H,ut,it)}function lr(C,H,ut,it){const{opaque:st,transmissive:Ct,transparent:Wt}=C;P.setupLightsView(ut),ze===!0&&gt.setGlobalState(k.clippingPlanes,ut),it&&It.viewport(Mt.copy(it)),st.length>0&&ur(st,H,ut),Ct.length>0&&ur(Ct,H,ut),Wt.length>0&&ur(Wt,H,ut),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Ga(C,H,ut,it){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[it.id]===void 0){const Pt=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[it.id]=new ca(1,1,{generateMipmaps:!0,type:Pt?da:vi,minFilter:Es,samples:Math.max(4,Ye.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}const Ct=P.state.transmissionRenderTarget[it.id],Wt=it.viewport||Mt;Ct.setSize(Wt.z*k.transmissionResolutionScale,Wt.w*k.transmissionResolutionScale);const wt=k.getRenderTarget(),Bt=k.getActiveCubeFace(),Zt=k.getActiveMipmapLevel();k.setRenderTarget(Ct),k.getClearColor(N),$=k.getClearAlpha(),$<1&&k.setClearColor(16777215,.5),k.clear(),Nn&&F.render(ut);const re=k.toneMapping;k.toneMapping=Ia;const pe=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),P.setupLightsView(it),ze===!0&&gt.setGlobalState(k.clippingPlanes,it),ur(C,ut,it),le.updateMultisampleRenderTarget(Ct),le.updateRenderTargetMipmap(Ct),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let xe=0,sn=H.length;xe<sn;xe++){const Ve=H[xe],{object:Re,geometry:rn,material:Kt,group:Tn}=Ve;if(Kt.side===Oa&&Re.layers.test(it.layers)){const Ne=Kt.side;Kt.side=ri,Kt.needsUpdate=!0,To(Re,ut,it,rn,Kt,Tn),Kt.side=Ne,Kt.needsUpdate=!0,Pt=!0}}Pt===!0&&(le.updateMultisampleRenderTarget(Ct),le.updateRenderTargetMipmap(Ct))}k.setRenderTarget(wt,Bt,Zt),k.setClearColor(N,$),pe!==void 0&&(it.viewport=pe),k.toneMapping=re}function ur(C,H,ut){const it=H.isScene===!0?H.overrideMaterial:null;for(let st=0,Ct=C.length;st<Ct;st++){const Wt=C[st],{object:wt,geometry:Bt,group:Zt}=Wt;let re=Wt.material;re.allowOverride===!0&&it!==null&&(re=it),wt.layers.test(ut.layers)&&To(wt,H,ut,Bt,re,Zt)}}function To(C,H,ut,it,st,Ct){J!==null&&st.isNodeMaterial&&J.setObject(C,st),C.onBeforeRender(k,H,ut,it,st,Ct),C.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),st.onBeforeRender(k,H,ut,it,C,Ct),st.transparent===!0&&st.side===Oa&&st.forceSinglePass===!1?(st.side=ri,st.needsUpdate=!0,k.renderBufferDirect(ut,H,it,st,C,Ct),st.side=er,st.needsUpdate=!0,k.renderBufferDirect(ut,H,it,st,C,Ct),st.side=Oa):k.renderBufferDirect(ut,H,it,st,C,Ct),C.onAfterRender(k,H,ut,it,st,Ct)}function Ao(C){let H=0;for(const ut of C)ut.texture!==null&&H++;return H}function Va(C,H,ut){H.isScene!==!0&&(H=pn);const it=te.get(C),st=P.state.lights,Ct=P.state.shadowsArray,Wt=st.state.version,wt=St.getParameters(C,st.state,Ct,H,ut,P.state.lightProbeGridArray),Bt=St.getProgramCacheKey(wt);let Zt=it.programs;it.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,it.fog=H.fog;const re=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;it.envMap=U.get(C.envMap||it.environment,re),it.envMapRotation=it.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Zt===void 0&&(C.addEventListener("dispose",Pe),Zt=new Map,it.programs=Zt,it.programVariants=new Map);let pe=Zt.get(Bt);if(pe!==void 0){if(it.currentProgram===pe&&it.lightsStateVersion===Wt)return Co(C,wt),pe}else wt.uniforms=St.getUniforms(C),J!==null&&C.isNodeMaterial&&J.build(C,ut,wt),C.onBeforeCompile(wt,k),pe=St.acquireProgram(wt,Bt),Zt.set(Bt,pe),it.uniforms=wt.uniforms;const Pt=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Pt.clippingPlanes=gt.uniform),Co(C,wt),it.needsLights=Mn(C),it.lightsStateVersion=Wt,it.needsLights&&(Pt.ambientLightColor.value=st.state.ambient,Pt.lightProbe.value=st.state.probe,Pt.sunLights.value=st.state.sun,Pt.sunLightShadows.value=st.state.sunShadow,Pt.directionalLights.value=st.state.directional,Pt.directionalLightShadows.value=st.state.directionalShadow,Pt.spotLights.value=st.state.spot,Pt.spotLightShadows.value=st.state.spotShadow,Pt.rectAreaLights.value=st.state.rectArea,Pt.ltc_1.value=st.state.rectAreaLTC1,Pt.ltc_2.value=st.state.rectAreaLTC2,Pt.pointLights.value=st.state.point,Pt.pointLightShadows.value=st.state.pointShadow,Pt.hemisphereLights.value=st.state.hemi,Pt.sunShadowMatrix.value=st.state.sunShadowMatrix,Pt.sunShadowCascade.value=st.state.sunShadowCascade,Pt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Pt.spotLightMatrix.value=st.state.spotLightMatrix,Pt.spotLightMap.value=st.state.spotLightMap,Pt.pointShadowMatrix.value=st.state.pointShadowMatrix),it.numLightProbeGrids=Ao(P.state.lightProbeGridArray),it.currentProgram=pe,it.uniformsList=null,pe}function Ro(C,H,ut,it,st){const Ct=te.get(C),Wt=Ct.currentProgram.id+","+it+","+st;let wt=Ct.programVariants.get(Wt);return wt===void 0?(wt=Va(C,H,ut),Ct.programVariants.set(Wt,wt)):(Ct.currentProgram=wt,Ct.uniformsList=null,Ct.outputColorSpace=it,Ct.toneMapping=st),wt}function cr(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=Fc.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Co(C,H){const ut=te.get(C);ut.outputColorSpace=H.outputColorSpace,ut.batching=H.batching,ut.batchingColor=H.batchingColor,ut.instancing=H.instancing,ut.instancingColor=H.instancingColor,ut.instancingMorph=H.instancingMorph,ut.skinning=H.skinning,ut.morphTargets=H.morphTargets,ut.morphNormals=H.morphNormals,ut.morphColors=H.morphColors,ut.morphTargetsCount=H.morphTargetsCount,ut.numClippingPlanes=H.numClippingPlanes,ut.numIntersection=H.numClipIntersection,ut.vertexAlphas=H.vertexAlphas,ut.vertexTangents=H.vertexTangents,ut.toneMapping=H.toneMapping}function kl(C,H,ut,it,st){H.isScene!==!0&&(H=pn),le.resetTextureUnits();const Ct=H.fog,Wt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?H.environment:null,wt=ct===null?k.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ce.workingColorSpace,Bt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,Zt=U.get(it.envMap||Wt,Bt),re=it.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pe=!!ut.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Pt=!!ut.morphAttributes.position,xe=!!ut.morphAttributes.normal,sn=!!ut.morphAttributes.color;let Ve=Ia;it.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ve=k.toneMapping);const Re=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,rn=Re!==void 0?Re.length:0,Kt=te.get(it),Tn=P.state.lights;if(ze===!0&&(Oe===!0||C!==ot)){const $e=C===ot&&it.id===at;gt.setState(it,C,$e)}let Ne=!1,pa=!1;it.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Tn.state.version||st.isBatchedMesh&&Kt.batching===!1||!st.isBatchedMesh&&Kt.batching===!0||st.isBatchedMesh&&Kt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Kt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Kt.instancing===!1||!st.isInstancedMesh&&Kt.instancing===!0||st.isSkinnedMesh&&Kt.skinning===!1||!st.isSkinnedMesh&&Kt.skinning===!0||st.isInstancedMesh&&Kt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Kt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Kt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Kt.instancingMorph===!1&&st.morphTexture!==null||Kt.envMap!==Zt||it.fog===!0&&Kt.fog!==Ct||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==gt.numPlanes||Kt.numIntersection!==gt.numIntersection)||Kt.vertexAlphas!==re||Kt.vertexTangents!==pe||Kt.morphTargets!==Pt||Kt.morphNormals!==xe||Kt.morphColors!==sn||Kt.morphTargetsCount!==rn||Kt.numLightProbeGrids!==Ao(P.state.lightProbeGridArray)?Ne=!0:(Kt.outputColorSpace!==wt||Kt.toneMapping!==Ve)&&(pa=!0):(Ne=!0,Kt.__version=it.version);let ue=Kt.currentProgram;(Ne===!0||pa===!0)&&(ue=pa===!0?Ro(it,H,st,wt,Ve):Va(it,H,st),J&&it.isNodeMaterial&&J.onUpdateProgram(it,ue,Kt));let ws=!1,li=!1,Si=!1;const me=ue.getUniforms(),Ie=Kt.uniforms;if(It.useProgram(ue.program)&&(ws=!0,li=!0,Si=!0),it.id!==at&&(at=it.id,li=!0),ws||ot!==C){It.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),me.setValue(q,"projectionMatrix",C.projectionMatrix),me.setValue(q,"viewMatrix",C.matrixWorldInverse);const cn=me.map.cameraPosition;cn!==void 0&&cn.setValue(q,hn.setFromMatrixPosition(C.matrixWorld)),Ye.logarithmicDepthBuffer&&me.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&me.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),ot!==C&&(ot=C,li=!0,Si=!0)}if(Kt.needsLights&&(Tn.state.sunShadowMap.length>0&&me.setValue(q,"sunShadowMap",Tn.state.sunShadowMap,le),Tn.state.directionalShadowMap.length>0&&me.setValue(q,"directionalShadowMap",Tn.state.directionalShadowMap,le),Tn.state.spotShadowMap.length>0&&me.setValue(q,"spotShadowMap",Tn.state.spotShadowMap,le),Tn.state.pointShadowMap.length>0&&me.setValue(q,"pointShadowMap",Tn.state.pointShadowMap,le)),st.isSkinnedMesh){me.setOptional(q,st,"bindMatrix"),me.setOptional(q,st,"bindMatrixInverse");const $e=st.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),me.setValue(q,"boneTexture",$e.boneTexture,le))}st.isBatchedMesh&&(me.setOptional(q,st,"batchingTexture"),me.setValue(q,"batchingTexture",st._matricesTexture,le),me.setOptional(q,st,"batchingIdTexture"),me.setValue(q,"batchingIdTexture",st._indirectTexture,le),me.setOptional(q,st,"batchingColorTexture"),st._colorsTexture!==null&&me.setValue(q,"batchingColorTexture",st._colorsTexture,le));const $n=ut.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&mt.update(st,ut,ue),(li||Kt.receiveShadow!==st.receiveShadow)&&(Kt.receiveShadow=st.receiveShadow,me.setValue(q,"receiveShadow",st.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&H.environment!==null&&(Ie.envMapIntensity.value=H.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=tN()),li){if(me.setValue(q,"toneMappingExposure",k.toneMappingExposure),Kt.needsLights&&Ui(Ie,Si),Ct&&it.fog===!0&&Nt.refreshFogUniforms(Ie,Ct),Nt.refreshMaterialUniforms(Ie,it,bt,Et,P.state.transmissionRenderTarget[C.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){const $e=L;let cn=0;for(const xi of P.state.lightProbeGridArray)xi.texture!==null&&($e.textures[cn]=xi.texture,$e.min[cn]=xi.boundingBox.min,$e.max[cn]=xi.boundingBox.max,$e.resolution[cn]=xi.resolution,cn++);for(const xi in $e)$e[xi].length=cn;Ie.probesSH.value=$e.textures,Ie.probesMin.value=$e.min,Ie.probesMax.value=$e.max,Ie.probesResolution.value=$e.resolution}Fc.upload(q,cr(Kt),Ie,le)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Fc.upload(q,cr(Kt),Ie,le),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&me.setValue(q,"center",st.center),me.setValue(q,"modelViewMatrix",st.modelViewMatrix),me.setValue(q,"normalMatrix",st.normalMatrix),me.setValue(q,"modelMatrix",st.matrixWorld),it.uniformsGroups!==void 0){const $e=it.uniformsGroups;for(let cn=0,xi=$e.length;cn<xi;cn++){const Xl=$e[cn];Qt.update(Xl,ue),Qt.bind(Xl,ue)}}return ue}function Ui(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Mn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(C,H,ut){const it=te.get(C);it.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),te.get(C.texture).__webglTexture=H,te.get(C.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ut,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){const ut=te.get(C);ut.__webglFramebuffer=H,ut.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,ut=0){ct=C,Z=H,V=ut;let it=null,st=!1,Ct=!1;if(C){const wt=te.get(C);if(wt.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(q.FRAMEBUFFER,wt.__webglFramebuffer),Mt.copy(C.viewport),Xt.copy(C.scissor),ie=C.scissorTest,It.viewport(Mt),It.scissor(Xt),It.setScissorTest(ie),at=-1;return}else if(wt.__webglFramebuffer===void 0)le.setupRenderTarget(C);else if(wt.__hasExternalTextures)le.rebindTextures(C,te.get(C.texture).__webglTexture,te.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const re=C.depthTexture;if(wt.__boundDepthTexture!==re){if(re!==null&&te.has(re)&&(C.width!==re.image.width||C.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(C)}}const Bt=C.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Ct=!0);const Zt=te.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[H])?it=Zt[H][ut]:it=Zt[H],st=!0):C.samples>0&&le.useMultisampledRTT(C)===!1?it=te.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?it=Zt[ut]:it=Zt,Mt.copy(C.viewport),Xt.copy(C.scissor),ie=C.scissorTest}else Mt.copy(yt).multiplyScalar(bt).floor(),Xt.copy(Gt).multiplyScalar(bt).floor(),ie=ye;if(ut!==0&&(it=ht),It.bindFramebuffer(q.FRAMEBUFFER,it)&&It.drawBuffers(C,it),It.viewport(Mt),It.scissor(Xt),It.setScissorTest(ie),st){const wt=te.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,wt.__webglTexture,ut)}else if(Ct){const wt=H;for(let Bt=0;Bt<C.textures.length;Bt++){const Zt=te.get(C.textures[Bt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Bt,Zt.__webglTexture,ut,wt)}}else if(C!==null&&ut!==0){const wt=te.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,wt.__webglTexture,ut)}at=-1};function Ln(C){const H=te.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=Ye.textureFormatReadable(C.format),H.__typeReadable=Ye.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,ut,it,st,Ct,Wt,wt=0){if(!(C&&C.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Wt!==void 0&&(Bt=Bt[Wt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){It.bindFramebuffer(q.FRAMEBUFFER,Bt);try{const Zt=C.textures[wt],re=Zt.format,pe=Zt.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+wt);const Pt=Ln(Zt);if(Pt.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-it&&ut>=0&&ut<=C.height-st&&q.readPixels(H,ut,it,st,Rt.convert(re),Rt.convert(pe),Ct)}finally{const Zt=ct!==null?te.get(ct).__webglFramebuffer:null;It.bindFramebuffer(q.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(C,H,ut,it,st,Ct,Wt,wt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Wt!==void 0&&(Bt=Bt[Wt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(H>=0&&H<=C.width-it&&ut>=0&&ut<=C.height-st){It.bindFramebuffer(q.FRAMEBUFFER,Bt);const Zt=C.textures[wt],re=Zt.format,pe=Zt.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+wt);const Pt=Ln(Zt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,xe),q.bufferData(q.PIXEL_PACK_BUFFER,Ct.byteLength,q.STREAM_READ),q.readPixels(H,ut,it,st,Rt.convert(re),Rt.convert(pe),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const sn=ct!==null?te.get(ct).__webglFramebuffer:null;It.bindFramebuffer(q.FRAMEBUFFER,sn);const Ve=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await v1(q,Ve,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,xe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ct),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(xe),q.deleteSync(Ve),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,ut=0){const it=Math.pow(2,-ut),st=Math.floor(C.image.width*it),Ct=Math.floor(C.image.height*it),Wt=H!==null?H.x:0,wt=H!==null?H.y:0;le.setTexture2D(C,0),q.copyTexSubImage2D(q.TEXTURE_2D,ut,0,0,Wt,wt,st,Ct),It.unbindTexture()},this.copyTextureToTexture=function(C,H,ut=null,it=null,st=0,Ct=0){let Wt,wt,Bt,Zt,re,pe,Pt,xe,sn;const Ve=C.isCompressedTexture?C.mipmaps[Ct]:C.image;if(ut!==null)Wt=ut.max.x-ut.min.x,wt=ut.max.y-ut.min.y,Bt=ut.isBox3?ut.max.z-ut.min.z:1,Zt=ut.min.x,re=ut.min.y,pe=ut.isBox3?ut.min.z:0;else{const me=Math.pow(2,-st);Wt=Math.floor(Ve.width*me),wt=Math.floor(Ve.height*me),C.isDataArrayTexture?Bt=Ve.depth:C.isData3DTexture?Bt=Math.floor(Ve.depth*me):Bt=1,Zt=0,re=0,pe=0}it!==null?(Pt=it.x,xe=it.y,sn=it.z):(Pt=0,xe=0,sn=0);const Re=Rt.convert(H.format),rn=Rt.convert(H.type);let Kt;H.isData3DTexture?(le.setTexture3D(H,0),Kt=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(le.setTexture2DArray(H,0),Kt=q.TEXTURE_2D_ARRAY):(le.setTexture2D(H,0),Kt=q.TEXTURE_2D),It.activeTexture(q.TEXTURE0),It.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),It.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),It.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);const Tn=It.getParameter(q.UNPACK_ROW_LENGTH),Ne=It.getParameter(q.UNPACK_IMAGE_HEIGHT),pa=It.getParameter(q.UNPACK_SKIP_PIXELS),ue=It.getParameter(q.UNPACK_SKIP_ROWS),ws=It.getParameter(q.UNPACK_SKIP_IMAGES);It.pixelStorei(q.UNPACK_ROW_LENGTH,Ve.width),It.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ve.height),It.pixelStorei(q.UNPACK_SKIP_PIXELS,Zt),It.pixelStorei(q.UNPACK_SKIP_ROWS,re),It.pixelStorei(q.UNPACK_SKIP_IMAGES,pe);const li=C.isDataArrayTexture||C.isData3DTexture,Si=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){const me=te.get(C),Ie=te.get(H),$n=te.get(me.__renderTarget),$e=te.get(Ie.__renderTarget);It.bindFramebuffer(q.READ_FRAMEBUFFER,$n.__webglFramebuffer),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let cn=0;cn<Bt;cn++)li&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get(C).__webglTexture,st,pe+cn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get(H).__webglTexture,Ct,sn+cn)),q.blitFramebuffer(Zt,re,Zt+Wt,re+wt,Pt,xe,Pt+Wt,xe+wt,q.DEPTH_BUFFER_BIT,q.NEAREST);It.bindFramebuffer(q.READ_FRAMEBUFFER,null),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(st!==0||C.isRenderTargetTexture||te.has(C)){const me=te.get(C),Ie=te.get(H);It.bindFramebuffer(q.READ_FRAMEBUFFER,X),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,et);for(let $n=0;$n<Bt;$n++)li?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,me.__webglTexture,st,pe+$n):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,me.__webglTexture,st),Si?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ie.__webglTexture,Ct,sn+$n):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ie.__webglTexture,Ct),st!==0?q.blitFramebuffer(Zt,re,Zt+Wt,re+wt,Pt,xe,Pt+Wt,xe+wt,q.COLOR_BUFFER_BIT,q.NEAREST):Si?q.copyTexSubImage3D(Kt,Ct,Pt,xe,sn+$n,Zt,re,Wt,wt):q.copyTexSubImage2D(Kt,Ct,Pt,xe,Zt,re,Wt,wt);It.bindFramebuffer(q.READ_FRAMEBUFFER,null),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Si?C.isDataTexture||C.isData3DTexture?q.texSubImage3D(Kt,Ct,Pt,xe,sn,Wt,wt,Bt,Re,rn,Ve.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(Kt,Ct,Pt,xe,sn,Wt,wt,Bt,Re,Ve.data):q.texSubImage3D(Kt,Ct,Pt,xe,sn,Wt,wt,Bt,Re,rn,Ve):C.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ct,Pt,xe,Wt,wt,Re,rn,Ve.data):C.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ct,Pt,xe,Ve.width,Ve.height,Re,Ve.data):q.texSubImage2D(q.TEXTURE_2D,Ct,Pt,xe,Wt,wt,Re,rn,Ve);It.pixelStorei(q.UNPACK_ROW_LENGTH,Tn),It.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ne),It.pixelStorei(q.UNPACK_SKIP_PIXELS,pa),It.pixelStorei(q.UNPACK_SKIP_ROWS,ue),It.pixelStorei(q.UNPACK_SKIP_IMAGES,ws),Ct===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(Kt),It.unbindTexture()},this.initRenderTarget=function(C){te.get(C).__webglFramebuffer===void 0&&le.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?le.setTextureCube(C,0):C.isData3DTexture?le.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?le.setTexture2DArray(C,0):le.setTexture2D(C,0),It.unbindTexture()},this.resetState=function(){Z=0,V=0,ct=null,It.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ce._getUnpackColorSpace()}}function op(s,e,i,r,l,f,d){const h=new za(new yo(s,e,i),new tR({color:r}));return h.position.set(l,f,d),h}function nN(){const s=Jt.useRef(null);return Jt.useEffect(()=>{const e=s.current;if(!e)return;const i=new B1;i.background=new Le(12169932),i.add(new rR(16777215,1.2));const r=new sR(16777215,1.5);r.position.set(-3,5,4),i.add(r),i.add(op(14,7,.2,13228254,0,3,-3)),i.add(op(14,.3,6,14262374,0,0,0)),i.add(op(5.2,3.4,.4,2826560,0,2,-1.5));const l=new Xi(40,1,.1,50);l.position.set(0,2.2,7),l.lookAt(0,1.9,0);const f=new eN({antialias:!0});f.setPixelRatio(window.devicePixelRatio),e.appendChild(f.domElement);const d=()=>{f.setSize(e.clientWidth,e.clientHeight),l.aspect=e.clientWidth/e.clientHeight,l.updateProjectionMatrix(),f.render(i,l)};return d(),window.addEventListener("resize",d),()=>{window.removeEventListener("resize",d),i.traverse(h=>{h instanceof za&&(h.geometry.dispose(),h.material.dispose())}),f.dispose(),f.domElement.remove()}},[]),z.jsx("div",{ref:s,style:{position:"fixed",inset:0}})}const iN=1304,aN=824,sN=.66,kS=()=>Math.min(window.innerWidth/iN,window.innerHeight/aN)*.97;function rN(){const[s,e]=Jt.useState(kS),[i,r]=Jt.useState(!1),l=kt(d=>d.active!==null),f=kt(d=>d.ended);return Jt.useEffect(()=>{const d=()=>e(kS());return window.addEventListener("resize",d),()=>window.removeEventListener("resize",d)},[]),Jt.useEffect(()=>{let d=performance.now(),h=requestAnimationFrame(function m(p){kt.getState().tick(Math.min(.1,(p-d)/1e3)),d=p,h=requestAnimationFrame(m)});return()=>cancelAnimationFrame(h)},[]),IA(r),Jt.useEffect(()=>{(l||f)&&r(!1)},[l,f]),z.jsxs(z.Fragment,{children:[z.jsx(nN,{}),z.jsx("div",{className:"monitor",style:{top:i?"41%":"50%",transform:`translate(-50%, -50%) scale(${s*(i?sN:1)})`},children:z.jsx(OA,{onLean:r})}),z.jsx(PA,{})]})}IE.createRoot(document.getElementById("root")).render(z.jsx(Jt.StrictMode,{children:z.jsx(rN,{})}));
