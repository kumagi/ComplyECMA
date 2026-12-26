/*---
description: jint FunctionTests::CanCallDeeplyReboundObjectMethod
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    const obj = { x: 42, method(suffix) { return this.x + suffix; } };
    const bound = obj.method.bind(obj);
    const map = { cmd: bound.bind(null, '!') };
    return map.cmd();
})(), "42!");

;__ce.end(undefined);
