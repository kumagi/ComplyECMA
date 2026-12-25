/*---
group: pending
title: Promise.all, rejected, with a promise that never settles
---*/
var never = new Promise(function () {});
function step(i) {
  Promise.all([never, Promise.reject(bigBuffer())]).catch(function () {});
}
