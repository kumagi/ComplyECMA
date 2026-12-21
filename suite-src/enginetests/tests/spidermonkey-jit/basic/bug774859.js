/*---
description: jit basic/bug774859.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
gczeal(4,1);
function g()
{
    try {
	return [];
    } catch (e) {}
}
function f()
{
    for (var i=0; i<2; i++) {
	var o = {a: g(),
		 a: g()};
	print(i);
    }
}
f();

;__ce.end(undefined);
