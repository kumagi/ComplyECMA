/*---
description: jint SymbolRegistryTests::KeyForAnswersForTheRegisteredSymbolOnly
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const registered = Symbol.for('moon');
const plain = Symbol('moon');
checkEval(JSON.stringify([
    Symbol.keyFor(registered),
    Symbol.keyFor(plain) === undefined,
    Symbol.keyFor(Symbol.iterator) === undefined,
    Symbol.keyFor(Symbol.for(''))
]), "[\"moon\",true,true,\"\"]");

;__ce.end(undefined);
