/*---
description: jit closures/bug684489.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [onlyStrict]
---*/
"use strict";
eval("var x = {}; ({p: function() { x.m; }}).p();");

;__ce.end(undefined);
