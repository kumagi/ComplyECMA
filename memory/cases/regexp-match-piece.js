/*---
group: pieces
title: 300 characters matched by a regular expression
---*/
function step(i) {
  keep.push(/b{300}/.exec(bigString(i))[0]);
}
