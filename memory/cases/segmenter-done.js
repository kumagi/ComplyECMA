/*---
group: small
title: A finished Intl.Segmenter iterator
---*/
function step(i) {
  var it = new Intl.Segmenter("en", { granularity: "sentence" })
    .segment(bigString(i).slice(0, 262144) + "!" + i)
    [Symbol.iterator]();
  while (!it.next().done) {}
  keep.push(it);
}
