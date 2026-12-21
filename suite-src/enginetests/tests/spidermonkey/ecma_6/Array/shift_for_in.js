/*---
description: sm ecma_6/Array/shift_for_in.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-shell.js]
flags: [noStrict]
---*/
var BUGNUMBER = 1247701;
var summary = 'Array.prototype.shift on a dense array with holes should update for-in enumeration properties.';

print(BUGNUMBER + ": " + summary);

var x = ["a", , "b", , "c", "d" , "e", "f", "g"];
for (var p in x) {
  assertEq(p in x, true);
  x.shift();
}

if (typeof reportCompare === "function")
  reportCompare(true, true);

;__ce.end(undefined);
