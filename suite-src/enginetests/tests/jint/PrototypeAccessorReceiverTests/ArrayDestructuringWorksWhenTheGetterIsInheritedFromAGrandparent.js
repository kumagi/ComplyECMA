/*---
description: jint PrototypeAccessorReceiverTests::ArrayDestructuringWorksWhenTheGetterIsInheritedFromAGrandparent
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class Base {
    get length() { return this._items.length; }
    [Symbol.iterator]() { return this._items[Symbol.iterator](); }
}
class Middle extends Base { }
class Leaf extends Middle {
    constructor(items) { super(); this._items = items; }
}
const [a, b, c] = new Leaf([1, 2, 3]);
checkEval([a, b, c].join(','), "1,2,3");

;__ce.end(undefined);
