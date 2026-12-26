/*---
description: chakracore Optimizer/argrestoreintry.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
function bar() {
    throw new Error();
}
function foo() {
    try {
        x = arguments;
        bar();
    } catch (e) {
        return x.length;
    } 
    var x = {
        j: 1,
        k: 2.2
    };
}
foo();
foo();
let pass = foo() === 0;

print(pass ? "Pass" : "Fail")
;__ce.end(undefined);
