/*---
description: qjs regexp-delete-lastindex-recompile.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
const regexp = new RegExp("a", "g");
let unrelated;

Object.defineProperty(regexp, "constructor", {
    get() {
        regexp.lastIndex = {
            valueOf() {
                regexp.compile("b", "g");
                unrelated = new RegExp("c", "g");
                return 0;
            },
        };
        return RegExp;
    },
});

assert("ccc".replace(regexp, ""), "ccc");
assert(regexp.source, "b");
assert(unrelated.source, "c");

;__ce.end(undefined);
