/*---
description: otto object::TestObjectGetterSetter
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
Object.create({}, {
                abc: {
                    get: function(){
                        return "true";
                    },
                    writable: true
                }
            }).abc;
        
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
Object.create({}, {
                abc: {
                    get: function(){
                        return "true";
                    },
                    writable: false
                }
            }).abc;
        
});
});

testCase(2, function () {
checkThrows("TypeError", function () {
var abc = [];
            Object.defineProperty(abc, "length", {
                get: function () {
                    return 2;
                }
            });
        
});
});

;__ce.end(undefined);
