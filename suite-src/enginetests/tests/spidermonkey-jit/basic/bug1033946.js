/*---
description: jit basic/bug1033946.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

assertEq((/(?!(?!(?!6)[\Wc]))/i).test(), false);
assertEq("foobar\xff5baz\u1200".search(/bar\u0178\d/i), 3);

;__ce.end(undefined);
