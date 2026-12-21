/*---
description: jit basic/bug639126.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
Array.__proto__ = Array.__proto__;
gc();
Array["name" + ""];
Array();

;__ce.end(undefined);
