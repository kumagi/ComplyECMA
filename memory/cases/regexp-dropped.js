/*---
group: unreachable
title: A regular expression of 1 MiB
---*/
function step(i) {
  new RegExp("(?:" + i + "|" + "b".repeat(1048576) + ")").lastIndex = 1;
}
