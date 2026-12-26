/*---
description: jint IntlLocaleAliasTests::NoResolvesAsItself
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Intl.PluralRules('no').resolvedOptions().locale
;
checkEval(new Intl.DateTimeFormat('no').resolvedOptions().locale, "no");

;__ce.end(undefined);
