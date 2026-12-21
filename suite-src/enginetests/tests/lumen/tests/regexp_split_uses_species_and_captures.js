/*---
description: lumen tests::regexp_split_uses_species_and_captures
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'a,b,c'.split(/,/).join('|')
;
checkEval('a1b2c'.split(/(\d)/).join('|'), "a|1|b|2|c");
checkEval('a,b,c,d'.split(/,/, 2).length, "2");

;__ce.end(undefined);
