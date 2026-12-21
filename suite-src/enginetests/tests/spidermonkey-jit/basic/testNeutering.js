/*---
description: jit basic/testNeutering.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var variant of ["same-data", "change-data"]) {
  var ab = new ArrayBuffer(4);
  var i32 = new Int32Array(ab);
  i32[0] = 42;
  neuter(ab, variant);
  assertEq(i32.length, 0);
  assertEq(ab.byteLength, 0);
  assertEq(i32[0], undefined);

  var ab = new ArrayBuffer(12);
  var i32 = new Int32Array(ab);
  i32[0] = 42;
  neuter(ab, variant);
  assertEq(i32.length, 0);
  assertEq(ab.byteLength, 0);
  assertEq(i32[0], undefined);

  var ab = new ArrayBuffer(4096);
  var i32 = new Int32Array(ab);
  i32[0] = 42;
  neuter(ab, variant);
  assertEq(i32.length, 0);
  assertEq(ab.byteLength, 0);
  assertEq(i32[0], undefined);
}

;__ce.end(undefined);
