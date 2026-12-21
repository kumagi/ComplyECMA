/*---
description: lumen tests::regex_smuggle_range_and_vflag
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'\u{10FFFF}'.length.toString()
;
checkEval(String(/\u{10FFFF}/v.test('\u{10FFFF}')), "true");
checkEval(String(/[\u{10000}-\u{10FFFF}]/v.exec('\u{10FFFF}')[0] === '\u{10FFFF}'), "true");
checkEval(String(/\P{ASCII}/v.exec('a\u{20BB7}b')), "\ud842\udfb7");

;__ce.end(undefined);
