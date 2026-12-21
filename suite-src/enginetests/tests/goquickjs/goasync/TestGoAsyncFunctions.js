/*---
description: go-quickjs TestGoAsyncFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((async () => {
		const u = await fetchUser(7);
		let missing;
		try { await fetchUser(-1) } catch (e) { missing = e.constructor.name + ": " + e.message }
		let bad;
		try { await badResult() } catch (e) { bad = e.constructor.name }
		return u.name + "#" + u.id + " | " + missing + " | " + bad;
	})(), "[object Promise]");

;__ce.end(undefined);
