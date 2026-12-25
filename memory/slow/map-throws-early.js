/*---
title: map() of 2 million elements that throws at the second
---*/
var a = new Array(2000000).fill(1);
for (var i = 0; i < 20; i++) {
  try {
    a.map(function (x, i) {
      if (i === 1) throw 0;
      return {};
    });
  } catch (e) {
    result = e;
  }
}
