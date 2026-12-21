/*---
description: lumen tests::from_char_code_combines_surrogate_pairs
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String.fromCharCode(0xD834, 0xDF06).codePointAt(0).toString(16)
;
checkEval(String.fromCharCode(72, 105), "Hi");
checkEval(String.fromCharCode(65 + 65536), "A");

;__ce.end(undefined);
