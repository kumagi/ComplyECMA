/*---
group: pieces
title: The calendar of a formatter with a very long locale
---*/
function step(i) {
  keep.push(
    new Intl.DateTimeFormat(
      "en-u-ca-islamic-civil-x-" + "aaaaaaaa-".repeat(116508) + "a"
    ).resolvedOptions().calendar
  );
}
