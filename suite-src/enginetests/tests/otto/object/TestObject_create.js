/*---
description: otto object::TestObject_create
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
Object.create()
});
});

testCase(1, function () {

            var abc = Object.create(null)
            var def = Object.create({x: 10, y: 20})
            var ghi = Object.create(Object.prototype)

            var jkl = Object.create({x: 10, y: 20}, {
                z: {
                    value: 30,
                    writable: true
                },
                // sum: {
                //     get: function() {
                //         return this.x + this.y + this.z
                //     }
                // }
            });
            [ abc.prototype, def.x, def.y, ghi, jkl.x, jkl.y, jkl.z ]
;

            var properties = {};
            Object.defineProperty(properties, "abc", {
                value: {},
                enumerable: false
            });
            var mno = Object.create({}, properties);
            checkEval(mno.hasOwnProperty("abc"), "false");
        
});

;__ce.end(undefined);
