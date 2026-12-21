/*---
description: lumen tests::string_match_search_delegate
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'abc123'.match(/[0-9]+/)[0]
;
checkEval('abc'.match('b')[0], "b");
checkEval('abcdef'.search('cd'), "2");
checkEval('abcdef'.search(/xy/), "-1");
checkEval('x'.search({[Symbol.search](s){return 42}}), "42");
checkEval('x'.match({[Symbol.match](s){return 'M'}}), "M");

;__ce.end(undefined);
