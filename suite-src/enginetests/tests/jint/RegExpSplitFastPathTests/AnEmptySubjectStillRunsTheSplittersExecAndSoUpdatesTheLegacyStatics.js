/*---
description: jint RegExpSplitFastPathTests::AnEmptySubjectStillRunsTheSplittersExecAndSoUpdatesTheLegacyStatics
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/(a)/.exec('xa');
/(x)?/[Symbol.split]('');
checkEval(JSON.stringify([RegExp.lastMatch, RegExp.$1]), "[\"\",\"\"]");

;__ce.end(undefined);
