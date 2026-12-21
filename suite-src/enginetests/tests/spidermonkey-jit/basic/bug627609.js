/*---
description: jit basic/bug627609.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-lib-eqArrayHelper.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + 'eqArrayHelper.js');
assertEqArray(/((a|)+b)+/.exec('bb'), [ "bb", "b", "" ]);

;__ce.end(undefined);
