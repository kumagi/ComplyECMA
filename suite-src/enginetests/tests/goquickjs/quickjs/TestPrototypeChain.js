/*---
description: go-quickjs TestPrototypeChain
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		function Base() {}
		Base.prototype.greet = function() { return "hi"; };
		function Derived() {}
		Derived.prototype = Object.create(Base.prototype);
		checkEval(new Derived().greet(), "hi");

;__ce.end(undefined);
