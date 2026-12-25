/*---
title: A call with 12 million arguments
---*/
var a = new Array(12000000);
function t() {
  return arguments;
}
function h0() {
  var past = false;
  try {
    var x = 1;
  } catch (e) {
    return "WRONG";
  }
  past = true;
  try {
    return t.apply(null, arguments).length;
  } catch (e) {
    return "RIGHT:" + e.name;
  }
}
function h(f) {
  return f.apply(null, arguments);
}
a[0] = h0;
try {
  result = h.apply(null, a);
} catch (e) {
  result = "outer:" + e.name;
}
