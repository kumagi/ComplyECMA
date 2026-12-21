/*---
description: lumen tests::annexb_html_comments
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x = 1; <!-- this is a comment
 x
;
var x = 2;
--> a comment
checkEval(x, "2");
--> comment on the very first line
'ok'
;
var a = 5; var b = 1; checkEval(String(a-- > b), "true");

;__ce.end(undefined);
