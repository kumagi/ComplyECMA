/*---
group: pieces
title: One part from Intl.NumberFormat formatToParts
---*/
function step(i) {
  keep.push(
    new Intl.NumberFormat("en", { useGrouping: false, maximumFractionDigits: 0 }).formatToParts(
      "0".repeat(1048576) + (123456789 + i)
    )[0].value
  );
}
