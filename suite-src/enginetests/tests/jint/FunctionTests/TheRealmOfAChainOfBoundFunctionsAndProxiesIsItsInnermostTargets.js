/*---
description: jint FunctionTests::TheRealmOfAChainOfBoundFunctionsAndProxiesIsItsInnermostTargets
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var other = $262.createRealm().global;
    var C = new other.Function();
    C.prototype = null;
    var newTarget = new Proxy(new Proxy(C, {}).bind(null), {}).bind(null).bind(null);
    var b = Reflect.construct(Boolean, [], newTarget);
    return Object.getPrototypeOf(b) === other.Boolean.prototype;
})(), "true");

;__ce.end(undefined);
