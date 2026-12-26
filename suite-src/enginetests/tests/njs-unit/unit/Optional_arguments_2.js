/*---
description: njs unit::Optional_arguments_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify([{a:1,b:{c:2}},1], undefined, new Date()), "[{\"a\":1,\"b\":{\"c\":2}},1]");
});

testCase(1, function () {
var o = Object.defineProperty({}, 'a', { get() { return ()=> 1}, enumerable: true });checkEval(JSON.stringify(o), "{}");
});

testCase(2, function () {
var o = Object.defineProperty({}, 'a', { get: () => ({b:1, c:2}), enumerable: true });checkEval(JSON.stringify(o), "{\"a\":{\"b\":1,\"c\":2}}");
});

testCase(3, function () {
var o = Object.defineProperty({}, 'a', { get: () => ({})});checkEval(JSON.stringify(o), "{}");
});

testCase(4, function () {
checkEval(JSON.stringify({toJSON:function(k){}}), "undefined");
});

testCase(5, function () {
checkEval(JSON.stringify({toJSON:function(k){return k}}), "\"\"");
});

testCase(6, function () {
checkEval(JSON.stringify(new Date(1308895323625)), "\"2011-06-24T06:02:03.625Z\"");
});

testCase(7, function () {
checkEval(JSON.stringify({a:new Date(1308895323625)}), "{\"a\":\"2011-06-24T06:02:03.625Z\"}");
});

testCase(8, function () {
checkEval(JSON.stringify({b:{toJSON:function(k){return undefined}}}), "{}");
});

testCase(9, function () {
checkEval(JSON.stringify({b:{toJSON:function(k){}},c:1}), "{\"c\":1}");
});

testCase(10, function () {
checkEval(JSON.stringify({b:{toJSON:function(k){return k}}}), "{\"b\":\"b\"}");
});

testCase(11, function () {
checkEval(JSON.stringify({a:1,b:new Date(1308895323625),c:2}), "{\"a\":1,\"b\":\"2011-06-24T06:02:03.625Z\",\"c\":2}");
});

testCase(12, function () {
checkEval(JSON.stringify({a:{b:new Date(1308895323625)}}), "{\"a\":{\"b\":\"2011-06-24T06:02:03.625Z\"}}");
});

testCase(13, function () {
function key(k){return k}; function und(k){}checkEval(JSON.stringify([{toJSON:key},{toJSON:und},{toJSON:key}]), "[\"0\",null,\"2\"]");
});

testCase(14, function () {
checkEval(JSON.stringify({b:{a:1,c:[2]}}, function(k,v){return v}), "{\"b\":{\"a\":1,\"c\":[2]}}");
});

;__ce.end(undefined);
