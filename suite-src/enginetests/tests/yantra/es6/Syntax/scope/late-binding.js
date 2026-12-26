/*---
description: yantra es6/Syntax/scope/late-binding.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function do1 () {

}

function start() {
    var a;

    return {
        execute: function () {
            a = class a { static get name() { return "a" } };
        },
        get: function () {
            return a;
        }
    };
}

const a = start();
a.execute();
assert.strictEqual("a", a.get().name);

;__ce.end(undefined);
