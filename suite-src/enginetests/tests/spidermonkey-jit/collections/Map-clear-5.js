/*---
description: jit collections/Map-clear-5.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Map.clear is unaffected by deleting/monkeypatching Map.prototype.{delete,iterator}.

var data = [["a", 1], ["b", 2]];
var m1 = new Map(data), m2 = new Map(data);

delete Map.prototype.delete;
delete Map.prototype.iterator;
m1.clear();
assertEq(m1.size, 0);

Map.prototype.delete = function () { throw "FAIL"; };
Map.prototype.iterator = function () { throw "FAIL"; };
m2.clear();
assertEq(m2.size, 0);

;__ce.end(undefined);
