/*---
description: jint AccessorReadLaneTests::AGetterThatIsAProxyOverAFunctionIsCalledThroughItsTrap
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls = [];
var getter = new Proxy(function () { return 'target'; }, {
    apply: function (target, thisArg, args) { calls.push(thisArg.tag); return 'trap'; }
});
var o = { tag: 'receiver' };
Object.defineProperty(o, 'x', { get: getter });
checkEval(o.x + '/' + calls.join(','), "trap/receiver");

;__ce.end(undefined);
