/*---
description: echojs error-subclass1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

class MyError extends Error {
    constructor() {
        super();
    }
}
MyError.prototype[Symbol.toStringTag] = "MyOwnError";

console.log(typeof Error);

var e = new MyError();

try {
    throw e;
} catch (exc) {
    console.log(Object.prototype.toString.call(exc));
}

;__ce.end("function\n[object ~MyOwnError]\n");
