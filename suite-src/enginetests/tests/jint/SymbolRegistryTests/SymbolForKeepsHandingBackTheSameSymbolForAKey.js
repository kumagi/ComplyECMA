/*---
description: jint SymbolRegistryTests::SymbolForKeepsHandingBackTheSameSymbolForAKey
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify([
    Symbol.for('moon') === Symbol.for('moon'),
    Symbol.for('moon') === Symbol('moon'),
    Symbol.keyFor(Symbol.for('moon'))
]), "[true,false,\"moon\"]");

;__ce.end(undefined);
