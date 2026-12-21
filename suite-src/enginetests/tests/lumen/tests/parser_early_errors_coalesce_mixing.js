/*---
description: lumen tests::parser_early_errors_coalesce_mixing
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String((null ?? 'x') || 'y')
;
checkEval(String(null ?? ('a' && 'b')), "b");
checkEval(String((null && 1) ?? 'z'), "z");
checkEval(String(1 ?? 2 ?? 3), "1");

;__ce.end(undefined);
