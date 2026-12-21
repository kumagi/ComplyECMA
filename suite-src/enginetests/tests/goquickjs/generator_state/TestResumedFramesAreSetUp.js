/*---
description: go-quickjs TestResumedFramesAreSetUp
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var out = [];
		function* g() { eval("var x = 1"); yield typeof x; }
		out.push([...g()].join(), "x" in globalThis);
		async function af() { eval("var y = 2"); await 0; return typeof y; }
		af().then(v => out.push("async " + v + " " + ("y" in globalThis)));
		class B { constructor() { this.b = 1; } }
		class D extends B {
			constructor() {
				let before;
				const f = async () => {
					try { this; before = "bound" } catch (e) { before = e.constructor.name }
					await 0;
					super();
					await 0;
					return [before, this.b, new.target === D].join();
				};
				f().then(v => out.push("derived " + v), e => out.push("derived threw " + e));
				this.q = 1;
			}
		}
		try { new D() } catch (e) { out.push("ctor " + e.constructor.name) }
		class E extends B {
			constructor() {
				const f = async () => { await 0; return new.target === E; };
				super();
				f().then(v => out.push("newTarget " + v));
			}
		}
		new E();
;
checkAsync(function () {
return out.join(" | ");
}, "number | false | ctor ReferenceError | async number false | newTarget true | derived ReferenceError,1,true");

;__ce.end(undefined, $DONE);
