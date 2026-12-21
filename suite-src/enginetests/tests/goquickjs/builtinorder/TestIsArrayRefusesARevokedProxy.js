/*---
description: go-quickjs TestIsArrayRefusesARevokedProxy
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("var h = Proxy.revocable([], {}); h.revoke(); try { Array.isArray(h.proxy) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("var h = Proxy.revocable([], {}); h.revoke(); try { Object.prototype.toString.call(h.proxy) }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval((0, eval)("var h = Proxy.revocable([], {}); h.revoke(); try { JSON.stringify(h.proxy) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
checkEval(String(Array.isArray(new Proxy(new Proxy([], {}), {}))), "true");
});

testCase(4, function () {
checkEval(String(Array.isArray(new Proxy({}, {}))), "false");
});

;__ce.end(undefined);
