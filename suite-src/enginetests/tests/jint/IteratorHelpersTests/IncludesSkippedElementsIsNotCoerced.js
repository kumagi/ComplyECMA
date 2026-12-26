/*---
description: jint IteratorHelpersTests::IncludesSkippedElementsIsNotCoerced
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* gen() { yield 1; }
const raised = f => { try { f(); return 'no throw'; } catch (e) { return e.constructor.name; } };
const values = [NaN, 0.1, -0.1, '1', true, null, {}, Symbol(), [2]];
checkEval(JSON.stringify(values.map(v => raised(() => gen().includes(0, v)))), "[\"TypeError\",\"TypeError\",\"TypeError\",\"TypeError\",\"TypeError\",\"TypeError\",\"TypeError\",\"TypeError\",\"TypeError\"]");

;__ce.end(undefined);
