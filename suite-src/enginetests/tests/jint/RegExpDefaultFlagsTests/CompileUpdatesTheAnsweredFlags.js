/*---
description: jint RegExpDefaultFlagsTests::CompileUpdatesTheAnsweredFlags
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const re = /a/;
const first = 'aaa'.replace(re, 'b');
re.compile('a', 'g');
checkEval(first + 'aaa'.replace(re, 'b') + re.flags, "baabbbg");

;__ce.end(undefined);
