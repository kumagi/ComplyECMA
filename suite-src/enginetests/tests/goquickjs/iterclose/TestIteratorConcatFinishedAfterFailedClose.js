/*---
description: go-quickjs TestIteratorConcatFinishedAfterFailedClose
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function() {
		const c = Iterator.concat({[Symbol.iterator]() { return {next() { return {done: false, value: 1} }, return: 1} }});
		c.next();
		let threw = false;
		try { c.return() } catch (e) { threw = e instanceof TypeError }
		return JSON.stringify([threw, c.next(), c.return()]);
	})(), "[true,{\"done\":true},{\"done\":true}]");

;__ce.end(undefined);
