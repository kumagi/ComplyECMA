/*---
description: jint ThrownValueMessageSideEffectTests::NoTrapOfAThrownProxyIsAskedAboutMessage
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var handler = {};
['get', 'getOwnPropertyDescriptor', 'getPrototypeOf', 'has', 'ownKeys'].forEach(function (trap) {
    handler[trap] = function (target, key) {
        log.push(trap + ':' + (typeof key === 'string' ? key : ''));
        return Reflect[trap].apply(null, arguments);
    };
});
var thrown = new Proxy(new Error('proxied'), handler);
function f() { throw thrown; }
var caught;
try { f(); } catch (e) { caught = e; }
;
checkEval(caught === thrown, "true");

;__ce.end(undefined);
