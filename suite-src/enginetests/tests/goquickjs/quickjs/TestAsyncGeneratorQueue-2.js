/*---
description: go-quickjs TestAsyncGeneratorQueue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var it = (async function* () { yield 1 })()
		it.return(Promise.resolve(9)).then(v => { r = v.value + "," + v.done })
;
checkAsync(function () {
return r;
}, "9,true");

;__ce.end(undefined, $DONE);
