/*---
description: lumen control_heads_can_be_followed_by_regexp_statements
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 0, i = 0;
         if ((1)) /a/.test('a') && n++;
         while (i++ < 1) /a/.test('a') && n++;
         for (i = 0; i < 1; i++) /a/.test('a') && n++;
         with ({s:'a'}) /a/.test(s) && n++;
         n
;
var o = {if() { return 8; }}; checkEval(o.if() / (4) / 2, "1");

;__ce.end(undefined);
