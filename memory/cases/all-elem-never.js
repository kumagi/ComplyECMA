/*---
group: pending
title: Values collected by Promise.all before it was rejected
---*/
var never = new Promise(function () {});
function step(i) {
  Promise.all([never, Promise.resolve(bigBuffer()), Promise.reject(1)]).catch(function () {});
}
