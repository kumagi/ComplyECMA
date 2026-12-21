/*---
description: go-quickjs TestWithInheritedVisibility
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var flags = { f: false }, mask = Object.create(flags);
		var parent = { f() { return this.x }, [Symbol.unscopables]: mask };
		var scope = Object.create(parent);
		scope.x = 7;
		function f() { return "outer" }
		function read() { with (scope) { return f() } }
		var values = [read()];
		flags.f = true;
		values.push(read());
		var calls = 0;
		Object.defineProperty(flags, "f", { get() {
			calls++;
			scope.f = function () { return this.x + 1 };
			return false;
		}});
		values.push(read(), calls);
		checkEval(values.join(), "7,outer,8,1"); 

;__ce.end(undefined);
