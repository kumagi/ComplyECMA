/*---
group: pieces
title: 300 characters from split()
---*/
function step(i) {
  keep.push((bigString(i) + "," + "c".repeat(300) + ",d").split(",")[1]);
}
