/*---
description: jint IteratorHelpersTests::WindowsValidatesSizeBeforeUndersized
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let reads = 0;
const probe = () => ({ get next() { reads++; return function () { return { done: true }; }; } });
const raised = f => { try { f(); return 'ok'; } catch (e) { return e.constructor.name; } };

const both = raised(() => Iterator.prototype.windows.call(probe(), 0, 'bad'));
const onlyUndersized = raised(() => Iterator.prototype.windows.call(probe(), 1, 'bad'));
const valid = raised(() => Iterator.prototype.windows.call(probe(), 1));
checkEval(JSON.stringify([both, onlyUndersized, valid, reads]), "[\"RangeError\",\"TypeError\",\"ok\",1]");

;__ce.end(undefined);
