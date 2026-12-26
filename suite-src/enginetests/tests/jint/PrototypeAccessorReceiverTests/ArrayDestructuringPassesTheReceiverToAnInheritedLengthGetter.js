/*---
description: jint PrototypeAccessorReceiverTests::ArrayDestructuringPassesTheReceiverToAnInheritedLengthGetter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class List {
    constructor(items) { this._items = items; }
    get length() { return this._items.length; }
    [Symbol.iterator]() { return this._items[Symbol.iterator](); }
}
const [first, second] = new List(['a', 'b']);
checkEval(first + ',' + second, "a,b");

;__ce.end(undefined);
