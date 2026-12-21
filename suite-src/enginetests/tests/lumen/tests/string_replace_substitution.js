/*---
description: lumen tests::string_replace_substitution
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'abc'.replace('b', '[$`]')
;
checkEval('abc'.replace('b', "[$']"), "a[c]c");
checkEval('aaa'.replaceAll('a', '$&$&'), "aaaaaa");
checkEval('ab'.replaceAll('', '-'), "-a-b-");

;__ce.end(undefined);
