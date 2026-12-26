/*---
description: jint AccessorWriteLaneTests::AnObjectLiteralSetterWrappedInAProxyAndDefinedThroughDefinePropertyIsCalled
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var src = { set p(v) { this.v = v * 2; } };
var o = Object.defineProperty({}, "p", {
    set: new Proxy(Object.getOwnPropertyDescriptor(src, "p").set, {}),
    configurable: true
});
o.p = 4;
var first = o.v;
checkEval([first, Reflect.set(o, "p", 5), o.v].join(" "), "8 true 10");

;__ce.end(undefined);
