/*---
description: jint PrototypeAccessorReceiverTests::OwnAccessorStillReceivesTheObjectItself
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const o = {
    _items: ['m', 'n'],
    get length() { return this._items.length; },
    [Symbol.iterator]() { return this._items[Symbol.iterator](); }
};
const [first, second] = o;
checkEval(first + ',' + second + ',' + o.length, "m,n,2");

;__ce.end(undefined);
