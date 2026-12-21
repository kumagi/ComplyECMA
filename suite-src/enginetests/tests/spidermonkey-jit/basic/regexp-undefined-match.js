/*---
description: jit basic/regexp-undefined-match.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function f(str) {
    for (var i=0; i<10; i++) {
	arr = /foo(ba(r))?/.exec(str);
	var x = arr[0] + " " + arr[1] + " " + arr[2];
    }
}
f("foobar");
f("foo");

;__ce.end(undefined);
