/*---
description: jint FunctionTests::BoundFunctionCanBeUsedAsPropertyGetter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const holder = {
    x: 42,
    getter() { return this.x; }
};
const target = {};
Object.defineProperty(target, "prop", { get: holder.getter.bind(holder) });
checkEval(target.prop, "42");

;__ce.end(undefined);
