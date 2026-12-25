/*---
group: pieces
title: A Temporal date read from a very long string
---*/
function step(i) {
  keep.push(
    Temporal.PlainDate.from(
      "2024-01-01[u-ca=islamic-civil][x-foo=" + "aaaa-".repeat(209715) + "aaaa]"
    )
  );
}
