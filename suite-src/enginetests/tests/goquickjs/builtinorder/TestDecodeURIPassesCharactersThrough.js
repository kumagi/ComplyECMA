/*---
description: go-quickjs TestDecodeURIPassesCharactersThrough
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(decodeURI("\uD800") === "\uD800"), "true");
});

testCase(1, function () {
checkEval(String(decodeURIComponent("\uDFFF\uD800") === "\uDFFF\uD800"), "true");
});

testCase(2, function () {
checkEval(decodeURIComponent("%E4%B8%AD a"), "中 a");
});

testCase(3, function () {
checkEval(decodeURIComponent("%F0%9F%98%80"), "\ud83d\ude00");
});

testCase(4, function () {
checkEval(decodeURI("%3B%2F%3F%3A"), "%3B%2F%3F%3A");
});

testCase(5, function () {
checkEval(decodeURIComponent("%3B%2F%3F%3A"), ";/?:");
});

testCase(6, function () {
checkEval(decodeURIComponent("a%42c"), "aBc");
});

testCase(7, function () {
checkEval((0, eval)("try { decodeURIComponent(\"%ED%A0%80\") } catch (e) { e.constructor.name }"), "URIError");
});

testCase(8, function () {
checkEval((0, eval)("try { decodeURIComponent(\"%C0%80\") } catch (e) { e.constructor.name }"), "URIError");
});

testCase(9, function () {
checkEval((0, eval)("try { decodeURIComponent(\"%E4%B8\") } catch (e) { e.constructor.name }"), "URIError");
});

testCase(10, function () {
checkEval((0, eval)("try { decodeURIComponent(\"%E4%B8­\") } catch (e) { e.constructor.name }"), "URIError");
});

testCase(11, function () {
checkEval((0, eval)("try { decodeURIComponent(\"%\") } catch (e) { e.constructor.name }"), "URIError");
});

testCase(12, function () {
checkEval((0, eval)("try { decodeURIComponent(\"%zz\") } catch (e) { e.constructor.name }"), "URIError");
});

;__ce.end(undefined);
