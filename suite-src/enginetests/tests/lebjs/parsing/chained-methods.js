/*---
description: lebjs parsing/chained-methods.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const object = {
    method: () => object
};

Test.expect(object, object
                        .method()
                        .method()
)
;__ce.end(undefined);
