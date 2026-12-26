/*---
description: jint EngineTests::ShouldSpreadPrimitivesInObjectLiteralsViaToObject
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify({...'ab'})
;
checkEval(Object.keys({...'ab'}).join(), "0,1");
checkEval(JSON.stringify({...'ab', x: 1}), "{\"0\":\"a\",\"1\":\"b\",\"x\":1}");
checkEval(JSON.stringify({...42}), "{}");
checkEval(Object.keys({...42}).length, "0");
checkEval(JSON.stringify({...true}), "{}");
checkEval(Object.getOwnPropertyNames({...Symbol()}).length + Object.getOwnPropertySymbols({...Symbol()}).length, "0");
checkEval(JSON.stringify({...null}), "{}");
checkEval(JSON.stringify({...undefined}), "{}");
checkEval(JSON.stringify(Object.assign({}, 'ab')), "{\"0\":\"a\",\"1\":\"b\"}");
checkEval(JSON.stringify(Object.assign({}, null, undefined, 42, true)), "{}");
checkEval((function() {
    function* g() { return { ...(yield), x: 2 }; }
    var it = g();
    it.next();
    return JSON.stringify(it.next('ab').value);
})(), "{\"0\":\"a\",\"1\":\"b\",\"x\":2}");

;__ce.end(undefined);
