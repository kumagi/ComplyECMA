/*---
description: sm ecma_5/RegExp/empty-lookahead.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-ecma_5-RegExp-shell.js, sm-shell.js]
flags: [noStrict]
---*/
//bug 473941
var regexp;

regexp = /(?=)/;
assertEq(regexp.test('test'), true);

if (typeof reportCompare === "function")
  reportCompare(true, true);

;__ce.end(undefined);
