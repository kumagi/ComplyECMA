/*---
description: jint IteratorHelpersTests::IncludesRejectsNegativeAndOversizedSkippedElements
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* gen() { yield 1; }
const raised = f => { try { f(); return 'ok'; } catch (e) { return e.constructor.name; } };
checkEval(JSON.stringify([
    raised(() => gen().includes(0, -1)),
    raised(() => gen().includes(0, -Infinity)),
    raised(() => gen().includes(0, Number.MAX_SAFE_INTEGER + 1)),
    raised(() => gen().includes(0, -0)),
    raised(() => gen().includes(0, 0)),
    raised(() => gen().includes(0, Infinity)),
    raised(() => gen().includes(0, Number.MAX_SAFE_INTEGER))
]), "[\"RangeError\",\"RangeError\",\"RangeError\",\"ok\",\"ok\",\"ok\",\"ok\"]");

;__ce.end(undefined);
