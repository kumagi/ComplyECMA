/*---
description: lumen tests::template_octal_escape
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
`\0`==='\0'
;
checkEval(`a\u0041b`, "aAb");
checkEval(`hi ${1+1}`, "hi 2");
checkEval(`\t`.length, "1");

;__ce.end(undefined);
