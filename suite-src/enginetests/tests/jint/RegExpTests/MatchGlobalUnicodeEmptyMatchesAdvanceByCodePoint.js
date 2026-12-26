/*---
description: jint RegExpTests::MatchGlobalUnicodeEmptyMatchesAdvanceByCodePoint
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval('\u{1F600}\u{1F600}'.match(/(?:)/gu).length, "3");

;__ce.end(undefined);
