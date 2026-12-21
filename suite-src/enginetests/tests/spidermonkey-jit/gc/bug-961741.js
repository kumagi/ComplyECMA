/*---
description: jit gc/bug-961741.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function r() {
    for (var x in undefined) {}
}
enableShellObjectMetadataCallback();
r();

;__ce.end(undefined);
