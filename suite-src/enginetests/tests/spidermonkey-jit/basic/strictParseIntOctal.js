/*---
description: jit basic/strictParseIntOctal.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [onlyStrict]
---*/
"use strict";

assertEq(parseInt("08"), 8);
assertEq(parseInt("09"), 9);
assertEq(parseInt("014"), 14);
assertEq(parseInt("0xA"), 10);
assertEq(parseInt("00123"), 123);

for (var i = 0; i < 5; i++)
{
  assertEq(parseInt("08"), 8);
  assertEq(parseInt("09"), 9);
  assertEq(parseInt("014"), 14);
  assertEq(parseInt("0xA"), 10);
  assertEq(parseInt("00123"), 123);
}

;__ce.end(undefined);
