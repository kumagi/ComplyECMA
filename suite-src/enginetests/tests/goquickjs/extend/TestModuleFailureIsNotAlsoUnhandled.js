/*---
description: go-quickjs TestModuleFailureIsNotAlsoUnhandled
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
let reject
			globalThis.p = new Promise((_, r) => { reject = r })
			globalThis.fail = () => reject(new Error("later"))
;
checkAsync(function () {
return fail();
}, "undefined");

;__ce.end(undefined, $DONE);
