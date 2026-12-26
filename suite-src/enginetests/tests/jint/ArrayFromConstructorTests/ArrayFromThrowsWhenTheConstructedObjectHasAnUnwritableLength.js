/*---
description: jint ArrayFromConstructorTests::ArrayFromThrowsWhenTheConstructedObjectHasAnUnwritableLength
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function C() { Object.defineProperty(this, 'length', { configurable: true, writable: false, value: 4 }); }
try { Array.from.call(C, []); 'no throw'; } catch (e) { e.constructor.name; }
;
checkEval(evalText("function C() { Object.defineProperty(this, 'length', { configurable: true, get: function () { return 4; } }); }\ntry { Array.from.call(C, [0, 10]); 'no throw'; } catch (e) { e.constructor.name; }"), "TypeError");

;__ce.end(undefined);
