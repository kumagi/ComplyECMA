/*---
description: jint SymbolRegistryTests::KeyForRejectsANonSymbolAndAWrappedSymbol
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const threw = f => { try { f(); return false; } catch (e) { return e instanceof TypeError; } };
checkEval(JSON.stringify([
    threw(() => Symbol.keyFor()),
    threw(() => Symbol.keyFor(Object(Symbol('moon')))),
    Symbol.keyFor.length
]), "[true,true,1]");

;__ce.end(undefined);
