/*---
description: jit basic/bug586499-regexp.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Don't crash.
var re = /^(?:\s*.){0,16}/;

;__ce.end(undefined);
