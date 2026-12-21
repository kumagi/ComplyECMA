/*---
description: jit basic/bug950725.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function test() {
    + T[g].act
}
gc();
var c = 0;
for (var i = 0; i < 20; test['$+']) {
    if (c++ > 110)
	break;
    try {
	__count__(f(2), 1);
    } catch (e) {}
}

;__ce.end(undefined);
