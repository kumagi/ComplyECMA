/*---
description: jit basic/bug1153057.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
({ "0"() { eval(); } });

;__ce.end(undefined);
