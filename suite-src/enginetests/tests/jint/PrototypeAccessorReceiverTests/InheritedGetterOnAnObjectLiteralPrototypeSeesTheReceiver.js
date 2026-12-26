/*---
description: jint PrototypeAccessorReceiverTests::InheritedGetterOnAnObjectLiteralPrototypeSeesTheReceiver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const proto = {
    get length() { return this._items.length; },
    [Symbol.iterator]() { return this._items[Symbol.iterator](); }
};
const instance = Object.create(proto);
instance._items = ['p', 'q'];
const [first, second] = instance;
checkEval(first + ',' + second, "p,q");

;__ce.end(undefined);
