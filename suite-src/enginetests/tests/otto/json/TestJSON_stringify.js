/*---
description: otto json::TestJSON_stringify
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var abc = {
                def: null
            };
            abc.def = abc;
            JSON.stringify(abc)
        
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
var abc= [ null ];
            abc[0] = abc;
            JSON.stringify(abc);
        
});
});

testCase(2, function () {
checkThrows("TypeError", function () {
var abc = {
                def: {}
            };
            abc.def.ghi = abc;
            JSON.stringify(abc)
        
});
});

;__ce.end(undefined);
