/*---
group: unreachable
title: A long script passed to eval once
---*/
var ie = eval;
function step(i) {
  ie("/*" + bigString(i) + "*/1");
}
