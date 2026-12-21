/*---
description: jit basic/bug820124-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Don't assert.
'123456'.replace(/1(\d+)3/, '');
RegExp.lastMatch.toString();

;__ce.end(undefined);
