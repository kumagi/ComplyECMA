/*---
description: go-quickjs TestAsyncDelegationAwaitsTheResultNotTheValue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = []; var r = "";
		var obj = {
			[Symbol.asyncIterator]() {
				return {
					next() { return {value: "v1", done: false} },
					throw(arg) {
						log.push("throw " + arg);
						return {
							get then() {
								log.push("then");
								return function (resolve) {
									resolve({
										get done() { log.push("done"); return false },
										get value() { log.push("value"); return "tv" },
									});
								};
							},
						};
					},
				};
			},
		};
		async function* g() { yield* obj }
		var it = g();
		it.next()
			.then(() => it.throw("arg"))
			.then(v => { r = log.join(",") + "|" + v.value + "/" + v.done })
;
checkAsync(function () {
return r;
}, "throw arg,then,done,value|tv/false");

;__ce.end(undefined, $DONE);
