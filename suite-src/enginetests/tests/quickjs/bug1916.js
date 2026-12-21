/*---
description: qjs bug1916.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
const it = new class extends Iterator {
    constructor() {
        super()
        this.i = 0
    }
    next() {
        if (++this.i === 1) {
            return {done: false, get value() { throw "fail" }}
        } else {
            return {done:true}
        }
    }
}
it.drop(1).next().value // should not throw

;__ce.end(undefined);
