/*---
description: lumen tests::string_from_char_code_touint16
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String.fromCharCode(-1).charCodeAt(0)
;
checkEval(String.fromCharCode(65537).charCodeAt(0), "1");
checkEval(String.fromCharCode(65).charCodeAt(0), "65");
checkEval(String.fromCharCode(NaN).charCodeAt(0), "0");

;__ce.end(undefined);
