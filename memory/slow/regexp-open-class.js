/*---
title: A character class of 8 MiB that is never closed
---*/
try {
  new RegExp("[" + "a".repeat(8 << 20));
  result = "none";
} catch (e) {
  result = e.name;
}
