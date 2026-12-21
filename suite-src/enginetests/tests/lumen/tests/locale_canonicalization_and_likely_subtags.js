/*---
description: lumen tests::locale_canonicalization_and_likely_subtags
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Intl.Locale('ces').toString()
;
checkEval(new Intl.Locale('hy-arevmda').toString(), "hyw");
checkEval(new Intl.Locale('ces').maximize().toString(), "cs-Latn-CZ");
checkEval(new Intl.Locale('und-Armn-SU', {language: 'ru'}).toString(), "ru-Armn-AM");

;__ce.end(undefined);
