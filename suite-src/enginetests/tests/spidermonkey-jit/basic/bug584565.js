/*---
description: jit basic/bug584565.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Any copyright is dedicated to the Public Domain.
// http://creativecommons.org/licenses/publicdomain/
// Contributor: Luke Wagner <lw@mozilla.com>

var x, f;
for (var i = 0; i < 100; i++) {
    f = function() {};
    f.foo;
    x = f.length;
}

;__ce.end(undefined);
