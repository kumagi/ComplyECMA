/*---
description: rhino es6/symbols2.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
(function TestSymbolProperty(expected, input) {
  var arr = ['Apple', 'Banana'];

  assertFalse(arr[Symbol.iterator].toString().includes("return i;") );

  arr[Symbol.iterator] = function () { return i; };
  assertTrue(arr[Symbol.iterator].toString().includes("return i;") );
})()

"success";

;__ce.end(undefined);
