/*---
title: Compare strings with 40,000 combining marks
---*/
var c = new Intl.Collator("en");
var s = "a" + "\u0F71".repeat(40000);
result = c.compare(s, s + "b");
