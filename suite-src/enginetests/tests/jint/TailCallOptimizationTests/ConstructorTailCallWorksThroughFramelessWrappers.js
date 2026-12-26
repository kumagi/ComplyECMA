/*---
description: jint TailCallOptimizationTests::ConstructorTailCallWorksThroughFramelessWrappers
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
function target() {
    return { expected: true };
}
function Constructor() {
    return target();
}
const ProxyConstructor = new Proxy(Constructor, {});
const proxyValue = new ProxyConstructor();
const boundValue = new (Constructor.bind(null))();
checkEval(proxyValue.expected && boundValue.expected, "true");

;__ce.end(undefined);
