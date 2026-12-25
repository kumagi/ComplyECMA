/*---
group: small
title: A tiny function from a 1 MiB script
---*/
var ie = eval;
function step(i) {
  keep.push(ie("/*" + bigString(i) + "*/(function(){return 1;})"));
}
