/*---
description: jint StringTests::SubstitutionOfAWellBehavedMatchIsUnchanged
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'abcde'.replace(/c/, "[$`|$&|$']")
;
checkEval('abcde'.replace(/a/, "[$`|$&|$']"), "[|a|bcde]bcde");
checkEval('abcde'.replace(/e/, "[$`|$&|$']"), "abcd[abcd|e|]");
checkEval('abcde'.replaceAll(/[bd]/g, "[$`|$&|$']"), "a[a|b|cde]c[abc|d|e]e");
checkEval('2026-08-11'.replace(/(\d+)-(\d+)-(\d+)/, "$3.$2.$1"), "11.08.2026");
checkEval('abc'.replace(/b/, "$1$&"), "a$1bc");

;__ce.end(undefined);
