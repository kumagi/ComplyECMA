/*---
description: lumen tests::lookbehind_backwards_matching
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String('abbbbbbc'.match(/(?<=(b+))c/))
;
checkEval(String('abcdef'.match(/(?<=(?<a>\w){3})f/u)), "f,c");
checkEval(String('abcdef'.match(/(?<=(?<a>\w)+)f/u)), "f,a");
checkEval(String('abcdef'.match(/(?<=(?<a>\w){6})f/u)), "null");
checkEval(String('ab12b23b34c'.match(/(?<=((?:b\d{2})+))c/)), "c,b12b23b34");
checkEval(String('abcdef'.match(/(?<!(?<a>\d){3})f/u)), "f,");

;__ce.end(undefined);
