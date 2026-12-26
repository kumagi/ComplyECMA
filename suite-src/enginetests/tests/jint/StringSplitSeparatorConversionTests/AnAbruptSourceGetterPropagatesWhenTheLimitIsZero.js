/*---
description: jint StringSplitSeparatorConversionTests::AnAbruptSourceGetterPropagatesWhenTheLimitIsZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
delete RegExp.prototype[Symbol.split];
var re = /a/;
Object.defineProperty(re, 'source', { get() { throw new SyntaxError('source'); } });
var outcome;
try { 'abc'.split(re, 0); outcome = 'returned'; } catch (e) { outcome = e.name + ':' + e.message; }
checkEval(outcome, "SyntaxError:source");

;__ce.end(undefined);
