/*---
title: A long pattern without loops against a long string
---*/
var re = new RegExp("[ab]" + ("a".repeat(64) + "\\B").repeat(819) + "[01]");
result = re.test("a".repeat(819 * 64 + 16384));
