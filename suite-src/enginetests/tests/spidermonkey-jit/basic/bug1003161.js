/*---
description: jit basic/bug1003161.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function foo(a, b) {
    function bar() {
	return b;
    }
    return arguments[0] + arguments[1] + bar();
}
foo(1, 2);

;__ce.end(undefined);
