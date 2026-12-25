/*---
title: Keys shared by two WeakMaps while memory is collected
---*/
var a = new WeakMap(),
  b = new WeakMap();
for (var r = 0; r < 30; r++) {
  for (var i = 0; i < 1433; i++) {
    var k = {};
    a.set(k, 1);
    b.set(k, 2);
  }
  var s = [];
  for (var j = 0; j < 2000; j++) s.push(new ArrayBuffer(4096));
  s = null;
  var v = {};
  a.set(v, 1);
  b.set(v, 2);
  b.delete(v);
  result = b.get(v);
}
