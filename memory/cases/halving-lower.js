/*---
group: pieces
title: A string halved again and again by toLowerCase()
---*/
function step(i) {
  var s = bigString(i);
  while (s.length > 600) s = s.slice(0, s.length >> 1).toLowerCase();
  keep.push(s);
}
