/*---
group: pieces
title: A string halved again and again as an error message
---*/
function step(i) {
  var s = bigString(i);
  while (s.length > 600) s = new Error(s.slice(0, s.length >> 1)).message;
  keep.push(s);
}
