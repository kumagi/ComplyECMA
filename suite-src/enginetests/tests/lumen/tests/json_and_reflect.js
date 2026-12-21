/*---
description: lumen tests::json_and_reflect
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
JSON.stringify({a:1,b:[2,3],c:'x'})
;
checkEval(JSON.stringify([1,null,true,'s']), "[1,null,true,\"s\"]");
checkEval(JSON.stringify({a:undefined,b:function(){},c:1}), "{\"c\":1}");
checkEval(JSON.parse('{"a":1,"b":[2,3]}').b[1], "3");
checkEval(JSON.parse('"hi\\n"').length, "3");
checkEval(JSON.stringify({a:1}, null, 2), "{\n  \"a\": 1\n}");
checkEval(Reflect.has({a:1}, 'a'), "true");
checkEval(Reflect.get({x:7}, 'x'), "7");
var o={}; Reflect.set(o,'k',9); checkEval(o.k, "9");
checkEval(Reflect.ownKeys({a:1,b:2}).join(','), "a,b");
checkEval(Reflect.apply((a,b)=>a+b, null, [3,4]), "7");
});

testCase(1, function () {
checkThrows("TypeError", function () {
var o={}; o.self=o; JSON.stringify(o)
});
});

;__ce.end(undefined);
