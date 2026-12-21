/*---
description: jit closures/t021.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
actual = '';
expected = 'nocrash,';

var v = {};

function a() {
    var o = 3;
    v.f = function() { return o; };
}

for (i = 0; i < 6; i++)
    new a;


appendToActual('nocrash')


assertEq(actual, expected)

;__ce.end(undefined);
