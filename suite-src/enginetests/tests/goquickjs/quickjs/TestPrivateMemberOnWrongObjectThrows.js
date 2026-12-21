/*---
description: go-quickjs TestPrivateMemberOnWrongObjectThrows
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {

		class A { #p = 1; static read(o) { return o.#p; } }
		A.read({})
});

;__ce.end(undefined);
