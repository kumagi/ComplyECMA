/*---
description: jit basic/bug821850.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");

m={}
Object.defineProperty(m, 'p', {value: 3});
assertThrowsInstanceOf(function() {"use strict"; delete m.p;}, TypeError);

x = new Proxy(m, {})
assertEq(x.p, 3);
assertThrowsInstanceOf(function fun() {"use strict"; return delete x.p; }, TypeError);

;__ce.end(undefined);
