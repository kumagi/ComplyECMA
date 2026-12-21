/*---
description: go-quickjs TestIteratorClose
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		function mk(r) { return {next() { return {done: false, value: 1} }, return: r, __proto__: Iterator.prototype} }
		function iterable(r) { return {[Symbol.iterator]() { return mk(r) }} }
		function tryIt(f) { try { return String(f()) } catch (e) { return e.name } }
		function close(f, r) { const i = f(r); i.next(); return JSON.stringify(i.return()) }; "ready"
;
checkEval(tryIt(() => { const R = 1; return close(r => mk(r).map(x => x), R) }), "TypeError");
checkEval(tryIt(() => { const R = function() { return 1 }; return close(r => mk(r).map(x => x), R) }), "TypeError");
checkEval(tryIt(() => { const R = null; return close(r => mk(r).map(x => x), R) }), "{\"done\":true}");
checkEval(tryIt(() => { const R = undefined; return close(r => mk(r).map(x => x), R) }), "{\"done\":true}");
checkEval(tryIt(() => { const R = 1; return close(r => mk(r).drop(1), R) }), "TypeError");
checkEval(tryIt(() => { const R = function() { return 1 }; return close(r => mk(r).drop(1), R) }), "TypeError");
checkEval(tryIt(() => { const R = null; return close(r => mk(r).drop(1), R) }), "{\"done\":true}");
checkEval(tryIt(() => { const R = undefined; return close(r => mk(r).drop(1), R) }), "{\"done\":true}");
checkEval(tryIt(() => { const R = 1; return close(r => mk(r).flatMap(x => [1, 2]), R) }), "TypeError");
checkEval(tryIt(() => { const R = function() { return 1 }; return close(r => mk(r).flatMap(x => [1, 2]), R) }), "TypeError");
checkEval(tryIt(() => { const R = null; return close(r => mk(r).flatMap(x => [1, 2]), R) }), "{\"done\":true}");
checkEval(tryIt(() => { const R = undefined; return close(r => mk(r).flatMap(x => [1, 2]), R) }), "{\"done\":true}");
checkEval(tryIt(() => { const R = 1; return close(r => Iterator.concat(iterable(r)), R) }), "TypeError");
checkEval(tryIt(() => { const R = function() { return 1 }; return close(r => Iterator.concat(iterable(r)), R) }), "TypeError");
checkEval(tryIt(() => { const R = null; return close(r => Iterator.concat(iterable(r)), R) }), "{\"done\":true}");
checkEval(tryIt(() => { const R = undefined; return close(r => Iterator.concat(iterable(r)), R) }), "{\"done\":true}");
checkEval(tryIt(() => { const R = 1; return JSON.stringify(mk(R).take(0).next()) }), "TypeError");
checkEval(tryIt(() => { const R = function() { return 1 }; return JSON.stringify(mk(R).take(0).next()) }), "TypeError");
checkEval(tryIt(() => { const R = null; return JSON.stringify(mk(R).take(0).next()) }), "{\"done\":true}");
checkEval(tryIt(() => { const R = undefined; return JSON.stringify(mk(R).take(0).next()) }), "{\"done\":true}");
checkEval(tryIt(() => { const R = 1; return mk(R).find(x => true) }), "TypeError");
checkEval(tryIt(() => { const R = function() { return 1 }; return mk(R).find(x => true) }), "TypeError");
checkEval(tryIt(() => { const R = null; return mk(R).find(x => true) }), "1");
checkEval(tryIt(() => { const R = undefined; return mk(R).find(x => true) }), "1");
checkEval(tryIt(() => { const R = 1; return mk(R).some(x => true) }), "TypeError");
checkEval(tryIt(() => { const R = function() { return 1 }; return mk(R).some(x => true) }), "TypeError");
checkEval(tryIt(() => { const R = null; return mk(R).some(x => true) }), "true");
checkEval(tryIt(() => { const R = undefined; return mk(R).some(x => true) }), "true");
checkEval(tryIt(() => { const R = 1; return mk(R).every(x => false) }), "TypeError");
checkEval(tryIt(() => { const R = function() { return 1 }; return mk(R).every(x => false) }), "TypeError");
checkEval(tryIt(() => { const R = null; return mk(R).every(x => false) }), "false");
checkEval(tryIt(() => { const R = undefined; return mk(R).every(x => false) }), "false");

;__ce.end(undefined);
