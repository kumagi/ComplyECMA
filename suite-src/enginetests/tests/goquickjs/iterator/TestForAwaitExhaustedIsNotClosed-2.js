/*---
description: go-quickjs TestForAwaitExhaustedIsNotClosed
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = [];
		  var it = { [Symbol.asyncIterator]() { var i = 0; return {
		    next() { return Promise.resolve({ value: i, done: i++ > 1 }) },
		    return() { log.push("return"); return {} } } } };
		  (async () => { for await (const x of it) { log.push(x); break } log.push("end") })();
;
checkAsync(function () {
return log.join(" | ");
}, "0 | return | end");

;__ce.end(undefined, $DONE);
