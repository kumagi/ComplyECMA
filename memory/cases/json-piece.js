/*---
group: pieces
title: 300 characters from JSON.parse
---*/
function step(i) {
  keep.push(JSON.parse('["' + bigString(i) + '","' + "c".repeat(300) + '"]')[1]);
}
