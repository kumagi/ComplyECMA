/*---
description: go-quickjs TestJSONLoneSurrogateRoundTrip
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify("\uD800"), "\"\\ud800\"");
});

testCase(1, function () {
checkEval(JSON.stringify("a\uDC00b"), "\"a\\udc00b\"");
});

testCase(2, function () {
checkEval(JSON.stringify("😀"), "\"\ud83d\ude00\"");
});

testCase(3, function () {
checkEval(JSON.stringify({"\uD800": 1}), "{\"\\ud800\":1}");
});

testCase(4, function () {
checkEval(JSON.parse(JSON.stringify("\uD800")).charCodeAt(0).toString(16), "d800");
});

testCase(5, function () {
checkEval(JSON.parse('"\\uD800"').length, "1");
});

testCase(6, function () {
checkEval(JSON.parse('"\\uD83D\\uDE00"').length, "2");
});

;__ce.end(undefined);
