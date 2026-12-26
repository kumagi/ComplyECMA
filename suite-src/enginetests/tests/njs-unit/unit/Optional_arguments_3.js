/*---
description: njs unit::Optional_arguments_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify([{a:1}, 2], function(k,v){return v}), "[{\"a\":1},2]");
});

testCase(1, function () {
checkEval(JSON.stringify({a:{toJSON:function(k){}}}, function(k,v){return v}), "{}");
});

testCase(2, function () {
checkEval(JSON.stringify({a:{toJSON:function(k){return 1}}}, function(k,v){return v}), "{\"a\":1}");
});

testCase(3, function () {
checkEval(JSON.stringify([{toJSON:function(k){}}], function(k,v){return v}), "[null]");
});

testCase(4, function () {
checkEval(JSON.stringify([{toJSON:function(k){return 1}}], function(k,v){return v}), "[1]");
});

testCase(5, function () {
checkEval(JSON.stringify({a:new Date(1308895323625)}, function(k,v){return v}), "{\"a\":\"2011-06-24T06:02:03.625Z\"}");
});

testCase(6, function () {
checkEval(JSON.stringify([new Date(1308895323625)], function(k,v){return v}), "[\"2011-06-24T06:02:03.625Z\"]");
});

testCase(7, function () {
checkEval(JSON.stringify([new Date(1308895323625)],   function(k,v){return (typeof v === 'string') ? v.toLowerCase() : v}), "[\"2011-06-24t06:02:03.625z\"]");
});

testCase(8, function () {
checkEval(JSON.stringify([new Date(1308895323625)],   function(k,v){return (typeof v === 'string') ? v.toLowerCase() : v}, '#'), "[\n#\"2011-06-24t06:02:03.625z\"\n]");
});

testCase(9, function () {
checkEval(JSON.stringify({a:new Date(1308895323625),b:1,c:'a'},   function(k,v){return (typeof v === 'string') ? undefined : v}), "{\"b\":1}");
});

testCase(10, function () {
checkEval(JSON.stringify({a:new Date(1308895323625),b:1,c:'a'},   function(k,v){return (typeof v === 'string') ? undefined : v}, '#'), "{\n#\"b\": 1\n}");
});

testCase(11, function () {
checkEval(JSON.stringify([new Date(1308895323625),1,'a'],   function(k,v){return (typeof v === 'string') ? undefined : v}), "[null,1,null]");
});

testCase(12, function () {
var keys = []; var o = JSON.stringify({a:2, b:{c:1}},   function(k, v) {keys.push(k); return v;});checkEval(keys, ",a,b,c");
});

testCase(13, function () {
checkEval(JSON.stringify(['a', 'b', 'c'],     function(i, v) { if (i === '0') {return undefined}                      else if (i == 1) {return 2}                      else {return v}}), "[null,2,\"c\"]");
});

testCase(14, function () {
checkEval(JSON.stringify({a:2, b:{c:1}},               function(k, v) {delete this['b']; return v;}), "{\"a\":2}");
});

;__ce.end(undefined);
