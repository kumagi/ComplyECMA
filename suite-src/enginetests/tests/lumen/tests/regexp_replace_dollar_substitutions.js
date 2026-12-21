/*---
description: lumen tests::regexp_replace_dollar_substitutions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'John Smith'.replace(/(\w+)\s(\w+)/, '$2 $1')
;
checkEval('abc'.replace(/b/, "[$`|$&|$']"), "a[a|b|c]c");
checkEval('2020'.replace(/(?<y>\d{4})/, '$<y>!'), "2020!");

;__ce.end(undefined);
