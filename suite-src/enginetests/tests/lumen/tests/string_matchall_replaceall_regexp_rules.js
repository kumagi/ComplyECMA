/*---
description: lumen tests::string_matchall_replaceall_regexp_rules
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[...'aba'.matchAll(/a/g)].length
;
checkEval('aba'.replaceAll(/a/g, 'x'), "xbx");
var o={ [Symbol.replace](s,r){ return 'CUSTOM'; } }; checkEval('hello'.replaceAll(o, 'x'), "CUSTOM");
checkEval('aaa'.replaceAll('a', '$$'), "$$$");
checkEval('aaa'.replaceAll('a', '[$&]'), "[a][a][a]");

;__ce.end(undefined);
