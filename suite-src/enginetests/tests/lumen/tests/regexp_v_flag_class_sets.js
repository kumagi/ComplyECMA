/*---
description: lumen tests::regexp_v_flag_class_sets
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String(/[\d--[0-5]]/v.test('7'))
;
checkEval(String(/[\d--[0-5]]/v.test('3')), "false");
checkEval(String(/[\w&&\d]/v.test('5')), "true");
checkEval(String(/[\w&&\d]/v.test('a')), "false");
checkEval(String(/[[a-z]--[aeiou]]/v.test('b')), "true");
checkEval(String(/[[a-z]--[aeiou]]/v.test('e')), "false");
checkEval(/[\q{a|bc|abc}]/v.exec('abcd')[0], "abc");
checkEval(String(/[\q{ab|cd}x]/v.test('x')), "true");
checkEval(String(/[^\q{a}b]/v.test('c')), "true");
checkEval(String(/^\p{Emoji_Keycap_Sequence}$/v.test('1\uFE0F\u20E3')), "true");
checkEval(String(/^\p{Basic_Emoji}$/v.test('\u{1F600}')), "true");
checkEval(String(/[&]/v.test('&')), "true");

;__ce.end(undefined);
