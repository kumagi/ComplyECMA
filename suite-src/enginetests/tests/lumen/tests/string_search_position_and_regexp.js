/*---
description: lumen tests::string_search_position_and_regexp
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'word'.includes('o', 3)
;
checkEval('word'.includes('d', 3), "true");
checkEval('abcabc'.startsWith('abc', 3), "true");
checkEval('abcabc'.startsWith('abc', 1), "false");
checkEval('hello'.endsWith('ell', 4), "true");
checkEval('word'.includes('w', true), "false");
checkEval('ABABAB'.indexOf('AB', 1), "2");
checkEval('abc'.indexOf('', 2), "2");

;__ce.end(undefined);
