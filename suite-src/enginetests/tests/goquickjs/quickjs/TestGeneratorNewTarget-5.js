/*---
description: go-quickjs TestGeneratorNewTarget
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
async function f() { return new.target }
		 f().then(v => { r = String(v) })
;
checkAsync(function () {
return r;
}, "undefined");

;__ce.end(undefined, $DONE);
