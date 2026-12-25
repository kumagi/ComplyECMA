/*---
group: small
title: An Error thrown inside a method of a large object
---*/
function step(i) {
  var o = {
    tag: bigString(i),
    f: function (n) {
      return n > 0 ? this.f(n - 1) : new Error("e");
    }
  };
  keep.push(o.f(15));
}
