/*---
group: containers
title: An object literal with the same key 50,000 times
---*/
var f = new Function("return {" + "a:1,".repeat(50000) + "}");
function step(i) {
  keep.push(f(), f());
}
