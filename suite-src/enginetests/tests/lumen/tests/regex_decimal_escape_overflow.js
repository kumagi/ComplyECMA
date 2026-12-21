/*---
description: lumen tests::regex_decimal_escape_overflow
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/(a)\4294967297/.test('aa')
;
checkEval(/(a)\18446744073709551617/.test('aa'), "false");
checkEval(/(a)\18446744073709551617/.test('a\x018446744073709551617'), "true");

;__ce.end(undefined);
