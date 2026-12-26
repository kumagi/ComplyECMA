/*---
description: jint AccessorWriteLaneTests::AnAbruptCompletionFromAProxySetterPropagates
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("var o = Object.defineProperty({}, \"p\", { set: new Proxy(function () {}, { apply() { throw new RangeError(\"boom\"); } }) });\ntry { o.p = 1; \"no throw\"; } catch (e) { e.name + \" \" + e.message; }"), "RangeError boom");

;__ce.end(undefined);
