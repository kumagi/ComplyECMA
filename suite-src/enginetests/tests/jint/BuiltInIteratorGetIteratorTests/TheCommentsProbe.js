/*---
description: jint BuiltInIteratorGetIteratorTests::TheCommentsProbe
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const P = Object.getPrototypeOf(String.prototype[Symbol.iterator]());
const saved = Object.getOwnPropertyDescriptor(P, 'next');
P.next = () => ({ done: true });
const replaced = JSON.stringify([...'ab']);
Object.defineProperty(P, 'next', saved);
checkEval(replaced + ' ' + JSON.stringify([...'ab']), "[] [\"a\",\"b\"]");

;__ce.end(undefined);
