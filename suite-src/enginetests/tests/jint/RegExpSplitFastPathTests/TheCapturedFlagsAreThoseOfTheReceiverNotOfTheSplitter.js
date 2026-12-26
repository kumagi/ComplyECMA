/*---
description: jint RegExpSplitFastPathTests::TheCapturedFlagsAreThoseOfTheReceiverNotOfTheSplitter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const re = /(,)/i;
const out = 'a,b'.split(re);
checkEval(JSON.stringify([out, re.flags, re.sticky, re.lastIndex]), "[[\"a\",\",\",\"b\"],\"i\",false,0]");

;__ce.end(undefined);
