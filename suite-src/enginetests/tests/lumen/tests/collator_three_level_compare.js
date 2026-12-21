/*---
description: lumen tests::collator_three_level_compare
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String('a'.localeCompare('A'))
;
checkEval(String(new Intl.Collator('en').compare('o\u0308', '\u00F6')), "0");
checkEval(['b','ä','a'].sort(new Intl.Collator('en').compare).join(''), "aäb");
checkEval(['Af','Ä','Ab'].sort(new Intl.Collator('de-u-co-phonebk').compare).join(','), "Ab,Ä,Af");

;__ce.end(undefined);
