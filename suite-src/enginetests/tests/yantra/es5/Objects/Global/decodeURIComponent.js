/*---
description: yantra es5/Objects/Global/decodeURIComponent.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function containsEncodedComponents(x) {
    // ie ?,=,&,/ etc
    return (decodeURI(x) !== decodeURIComponent(x));
}

assert.notStrictEqual(decodeURI('%3Fx%3Dtest'), decodeURIComponent('%3Fx%3Dtest'));

assert(containsEncodedComponents('%3Fx%3Dtest'));
assert(!containsEncodedComponents('%D1%88%D0%B5%D0%BB%D0%BB%D1%8B'));
;__ce.end(undefined);
