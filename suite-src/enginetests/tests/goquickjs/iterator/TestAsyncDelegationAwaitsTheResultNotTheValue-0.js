/*---
description: go-quickjs TestAsyncDelegationAwaitsTheResultNotTheValue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = "";
		var inner = Promise.resolve("unwrapped");
		var asyncIter = {
			[Symbol.asyncIterator]() { return this },
			next() { return {done: false, value: inner} },
			get return() { throw new Error("return should not be read") },
			get throw() { throw new Error("throw should not be read") },
		};
		async function* f() { yield* asyncIter }
		f().next().then(v => { r = String(v.value === inner) })
;
checkAsync(function () {
return r;
}, "true");

;__ce.end(undefined, $DONE);
