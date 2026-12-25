/*---
title: localeCompare of 16 MiB that differs in its first letter
---*/
result = "a".repeat(16 << 20).localeCompare("b");
