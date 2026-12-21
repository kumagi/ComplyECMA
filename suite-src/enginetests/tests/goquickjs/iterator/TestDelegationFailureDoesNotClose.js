/*---
description: go-quickjs TestDelegationFailureDoesNotClose
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var out = [];
		function probe(inner, act) {
			var calls = 0;
			inner[Symbol.iterator] = function () { return this; };
			inner.return = function () { calls++; return {done: true}; };
			var outer = (function* () { try { yield* inner; } finally {} })();
			outer.next();
			try { act(outer); out.push("ok"); } catch (e) { out.push(e.name); }
			out.push(calls);
		}
		probe({next() { return {done: false}; }, throw() { return null; }}, o => o.throw(1));
		probe({next() { return {done: false}; }, throw() { throw new RangeError; }}, o => o.throw(1));
		probe({next() { return this.n++ ? null : {done: false}; }, n: 0}, o => o.next());
		probe({next() { return this.n++ ? {get done() { throw new RangeError; }} : {done: false}; }, n: 0}, o => o.next());
		probe({next() { return {done: false}; }}, o => o.throw(1));
		checkEval(out.join(), "TypeError,0,RangeError,0,TypeError,0,RangeError,0,TypeError,1");

;__ce.end(undefined);
