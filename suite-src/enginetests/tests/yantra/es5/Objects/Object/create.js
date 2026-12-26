/*---
description: yantra es5/Objects/Object/create.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var person = {
    isHuman: false,
    printIntroduction: function () {
        console.log("" + this.name + " is " + (this.isHuman ? 'human' : 'not human'));
    }
};

var me = Object.create(person);
assert(me.printIntroduction);
assert.strictEqual(typeof me.printIntroduction, "function");
;__ce.end(undefined);
