/*---
description: jint ArrayFromConstructorTests::ArrayFromWithATypedArrayConstructorThrowsOnTheUnwritableLength
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try { Array.from.call(Uint8Array, []); 'no throw'; } catch (e) { e.constructor.name; }
;
try { Array.from.call(Uint8Array, { length: 0 }); 'no throw'; } catch (e) { e.constructor.name; }
;
checkEval(evalText("Uint8Array.from = Array.from;\ntry { Uint8Array.from([]); 'no throw'; } catch (e) { e.constructor.name; }"), "TypeError");

;__ce.end(undefined);
