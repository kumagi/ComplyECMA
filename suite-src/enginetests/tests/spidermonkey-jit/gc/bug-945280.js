/*---
description: jit gc/bug-945280.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
gczeal(7,1);
enableShellObjectMetadataCallback();
gczeal(false);
var statusitems = [];

;__ce.end(undefined);
