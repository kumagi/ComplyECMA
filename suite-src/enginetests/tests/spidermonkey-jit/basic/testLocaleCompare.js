/*---
description: jit basic/testLocaleCompare.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
assertEq("undefined".localeCompare(), 0);
assertEq("a".localeCompare(), "a".localeCompare("undefined"));
assertEq("a".localeCompare("b"), -1);
assertEq("a".localeCompare("b", "en"), -1);
assertEq("b".localeCompare("a"), 1);
assertEq("b".localeCompare("a", "en"), 1);
assertEq("a".localeCompare("a"), 0);
assertEq("a".localeCompare("a", "en"), 0);

;__ce.end(undefined);
