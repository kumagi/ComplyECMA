/*---
description: jint RegExpConstructionPathTests::ConvertingThePatternRunsScriptBeforeTheMatcherExists
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var inner;
            var outer = new RegExp({ toString() { inner = new RegExp('in+', 'g'); inner.test('xinn'); return 'out+'; } }, 'g');
;
checkEval(outer.source, "out+");
checkEval(outer.exec('xout')[0], "out");
checkEval(inner.source, "in+");
checkEval(inner.lastIndex, "4");

;__ce.end(undefined);
