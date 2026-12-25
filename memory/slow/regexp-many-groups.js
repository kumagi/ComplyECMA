/*---
title: A pattern with 30,000 groups
---*/
result = new RegExp("()".repeat(30000)).exec("\u3042").length;
