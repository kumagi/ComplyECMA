/*---
group: pending
title: Promise.any with a promise that never settles
---*/
var never = new Promise(function () {});
function step(i) {
  Promise.any([never, Promise.resolve(bigBuffer())]);
}
