/*---
description: jit for-of/array-iterator-keys-entries.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-lib-iteration.js, sm-shell.js]
flags: [noStrict]
---*/
// array.keys() returns an iterator over the index of elements
// and array.entries() returns an iterator that yields pairs [index, element].

load(libdir + "iteration.js");

var data = [1, 2, 3, "abc"];

var ki = data.keys();
for (var i = 0; i < data.length; i++)
  assertIteratorResult(ki.next(), i, false);
assertIteratorDone(ki, undefined);

var ei = data.entries();
for (var i = 0; i < data.length; i++)
  assertIteratorResult(ei.next(), [i, data[i]], false);
assertIteratorDone(ei, undefined);

;__ce.end(undefined);
