/*---
group: small
title: A reject function that Promise.all handed out
---*/
function step(i) {
  var p = new Promise(function () {});
  p.then = function (r, j) {
    keep.push(j);
  };
  Promise.all([Promise.resolve(bigBuffer()), p]);
}
