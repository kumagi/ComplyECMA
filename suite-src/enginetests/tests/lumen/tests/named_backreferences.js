/*---
description: lumen tests::named_backreferences
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/(?<a>x)\k<a>/u.test('xx')
;
checkEval(/(?<a>x)\k<a>/u.test('xy'), "false");
checkEval(/\k<a>(?<a>x)/u.source, "\\k<a>(?<a>x)");
checkEval('abcabc'.replace(/(?<g>abc)\k<g>/, 'Z'), "Z");
checkEval(/\k/.test('k'), "true");

;__ce.end(undefined);
