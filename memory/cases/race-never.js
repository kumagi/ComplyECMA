/*---
group: pending
title: Promise.race with a promise that never settles
---*/
var never = new Promise(function () {});
function step(i) {
  Promise.race([never, Promise.resolve(bigBuffer())]);
}
