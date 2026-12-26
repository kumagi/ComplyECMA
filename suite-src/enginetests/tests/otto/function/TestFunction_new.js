/*---
description: otto function::TestFunction_new
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "new Function({});\n        ");
});

testCase(2, function () {
checkThrows("SyntaxError", "var abc = {\n                toString: function() { return \"z;x\"; }\n            };\n            var def = \"return this\";\n            var ghi = new Function(abc, def);\n            ghi;\n        ");
});

testCase(3, function () {
checkThrows("SyntaxError", "var abc;\n            var def = \"return true\";\n            var ghi = new Function(null, def);\n            ghi;\n        ");
});

testCase(4, function () {

            var abc = Function("def, ghi", "jkl", "return def+ghi+jkl");
            checkEval([ typeof abc, abc instanceof Function, abc("ab", "ba", 1) ], "function,true,abba1");
        
});

;__ce.end(undefined);
