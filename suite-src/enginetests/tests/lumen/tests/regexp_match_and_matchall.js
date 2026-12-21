/*---
description: lumen tests::regexp_match_and_matchall
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'a1b2c3'.match(/\d/g).join(',')
;
checkEval([...'a1b2'.matchAll(/(?<d>\d)/g)].map(m=>m.groups.d).join(','), "1,2");
checkEval(Object.prototype.toString.call('x'.matchAll(/x/g)), "[object RegExp String Iterator]");

;__ce.end(undefined);
