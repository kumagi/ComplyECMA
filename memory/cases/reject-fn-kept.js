/*---
group: small
title: The reject function of a fulfilled promise
---*/
function step(i) {
  var rj, rs;
  new Promise(function (a, b) {
    rs = a;
    rj = b;
  });
  rs(bigBuffer());
  keep.push(rj);
}
