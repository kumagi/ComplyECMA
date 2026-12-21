/*---
description: lumen tests::regexp_duplicate_named_groups_matching
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(/(?:(?:(?<a>x)|(?<a>y))\k<a>){2}/.exec('xxyy'))
;
checkEval('abXcdX'.replace(/(?<d>ab)|(?<d>cd)/g, '[$<d>]'), "[ab]X[cd]X");
checkEval(JSON.stringify(/(?:(a)|(b)){2}/.exec('ab')), "[\"ab\",null,\"b\"]");

;__ce.end(undefined);
