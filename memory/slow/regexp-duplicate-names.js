/*---
title: 4,096 groups of the same name, referred to 2,000 times
---*/
var re = new RegExp("(?:" + "(?<x>a)|".repeat(4096) + "b)" + "\\k<x>".repeat(2000));
result = re.test("b");
