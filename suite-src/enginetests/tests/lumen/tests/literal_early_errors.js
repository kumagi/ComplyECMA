/*---
description: lumen tests::literal_early_errors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
' ' === '\u2028' ? 'y' : 'n'
;
'a\
b'
;
checkEval((0, eval)("'a\\\u2029b'"), "ab");

;__ce.end(undefined);
