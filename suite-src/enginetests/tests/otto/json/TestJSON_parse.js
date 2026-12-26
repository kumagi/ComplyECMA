/*---
description: otto json::TestJSON_parse
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "JSON.parse(\"12\\t\\r\\n 34\");\n        ");
});

testCase(1, function () {
checkThrows("SyntaxError", "JSON.parse(\"\");\n        ");
});

testCase(2, function () {
checkThrows("SyntaxError", "JSON.parse(\"[1, 2, 3\");\n        ");
});

testCase(3, function () {
checkThrows("SyntaxError", "JSON.parse(\"[1, 2, ; abc=10\");\n        ");
});

testCase(4, function () {
checkThrows("SyntaxError", "JSON.parse(\"[1, 2, function(){}]\");\n        ");
});

testCase(5, function () {

            JSON.parse("1");
;

            checkEval(JSON.parse("null"), "null");
        

            var abc = JSON.parse('"a\uFFFFbc"');
            checkEval([ abc[0], abc[2], abc[3], abc.length ], "a,b,c,4");
        

            checkEval(JSON.parse("[1, 2, 3]"), "1,2,3");
        

            checkEval(JSON.parse('{ "abc": 1, "def":2 }').abc, "1");
        

            checkEval(JSON.parse('{ "abc": { "x": 100, "y": 110 }, "def": [ 10, 20 ,30 ], "ghi": "zazazaza" }').def, "10,20,30");
        

            checkEval(JSON.parse("[1, 2, 3]", function() { return undefined }), "undefined");
        
});

;__ce.end(undefined);
