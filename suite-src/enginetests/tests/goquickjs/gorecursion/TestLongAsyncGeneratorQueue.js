/*---
description: go-quickjs TestLongAsyncGeneratorQueue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var settled = 0, release;
		async function* g() { await new Promise(r => release = r); }
		var it = g();
		it.next();
		for (var i = 0; i < 300000; i++) it.next().then(() => settled++);
		release();
;
checkAsync(function () {
return settled;
}, "300000");

;__ce.end(undefined, $DONE);
