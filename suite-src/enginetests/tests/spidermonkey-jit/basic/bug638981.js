/*---
description: jit basic/bug638981.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
/* Don't crash. */

delete Function;
Object.getOwnPropertyNames(this);

;__ce.end(undefined);
