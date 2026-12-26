/*---
description: libjs regress/super-property-set-writes-to-this.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
// https://tc39.es/ecma262/#sec-ordinarysetwithowndescriptor
test("setting a super property writes to this after a call with the home object's prototype as this", () => {
    const prototype = { x: 1 };
    const home = {
        __proto__: prototype,
        set() {
            super.x = 2;
        },
    };

    home.set.call(prototype);
    expect(prototype.x).toBe(2);
    prototype.x = 1;

    for (let i = 0; i < 10; ++i) {
        const object = {};
        home.set.call(object);
        expect(object.x).toBe(2);
        expect(prototype.x).toBe(1);
    }
});

;__ce.end(undefined);
