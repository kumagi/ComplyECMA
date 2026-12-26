/*---
description: jint PrototypeAccessorReceiverTests::ArrayPrototypeKeysPassesTheReceiverToAnInheritedLengthGetter
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class List {
    constructor(items) { this._items = items; }
    get length() { return this._items.length; }
}
checkEval(Array.from(Array.prototype.keys.call(new List(['x', 'y', 'z']))).join(','), "0,1,2");

;__ce.end(undefined);
