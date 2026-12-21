/*---
description: go-quickjs TestRealmNewTargetPrototype
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
checkEval((0, eval)("var p = Proxy.revocable(function () {}, {}); p.proxy.prototype = null; var pr = p.proxy; p.revoke();\ntry { Reflect.construct(Map, [], pr) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
var r = []; var p = Proxy.revocable(function () {}, {}); var pr = p.proxy; p.revoke();
for (var C of [Map, Set, WeakMap, WeakSet]) { try { Reflect.construct(C, [], pr); r.push("made") } catch (e) { r.push(e.constructor.name) } }
checkEval(r.join(), "TypeError,TypeError,TypeError,TypeError");
});

;__ce.end(undefined);
