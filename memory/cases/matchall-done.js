/*---
group: small
title: A finished matchAll iterator
---*/
function step(i) {
  var it = bigString(i).matchAll(/zzz/g);
  it.next();
  keep.push(it);
}
