/*---
group: pieces
title: The calendar of a very long Intl.Locale
---*/
function step(i) {
  keep.push(new Intl.Locale("en-u-ca-islamic-civil-x-" + "a-".repeat(524288) + "a").calendar);
}
