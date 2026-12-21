/*---
description: go-quickjs TestAwaitReadsConstructor
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var log = [];
		var C = Promise.prototype.constructor;
		Object.defineProperty(Promise.prototype, 'constructor', { get() { log.push('get'); return C }, configurable: true });
		(async () => { log.push(await Promise.resolve(1)); log.push(await Promise.resolve(2)) })();
		Promise.resolve().then(() => {
			Object.defineProperty(Promise.prototype, 'constructor', { value: C, writable: true, configurable: true });
			var p = Promise.resolve(3); p.constructor = function () {};
			(async () => { log.push(await p); log.push(await Promise.resolve(4)) })();
		});
;
checkAsync(function () {
return log.join();
}, "get,get,1,get,2,3,4");

;__ce.end(undefined, $DONE);
