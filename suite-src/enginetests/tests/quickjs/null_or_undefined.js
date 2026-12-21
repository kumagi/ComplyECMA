/*---
description: qjs null_or_undefined.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
let ex
try {
    null.x
} catch (e) {
    ex = e
}
assert(ex instanceof TypeError)
assert(ex.message, "cannot read property 'x' of null")
ex = undefined

try {
    null["x"]
} catch (e) {
    ex = e
}
assert(ex instanceof TypeError)
assert(ex.message, "cannot read property 'x' of null")
ex = undefined

try {
    undefined.x
} catch (e) {
    ex = e
}
assert(ex instanceof TypeError)
assert(ex.message, "cannot read property 'x' of undefined")
ex = undefined

try {
    undefined["x"]
} catch (e) {
    ex = e
}
assert(ex instanceof TypeError)
assert(ex.message, "cannot read property 'x' of undefined")
ex = undefined

;__ce.end(undefined);
