/*---
description: jit gc/bug-935022.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function callback(obj) {}
enableShellObjectMetadataCallback();
gczeal(7);
var statusitems = [];

;__ce.end(undefined);
