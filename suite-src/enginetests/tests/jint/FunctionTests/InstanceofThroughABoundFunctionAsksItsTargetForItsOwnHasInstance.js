/*---
description: jint FunctionTests::InstanceofThroughABoundFunctionAsksItsTargetForItsOwnHasInstance
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var results = [];
    function F() {}
    var b1 = F.bind(null);
    Object.defineProperty(b1, Symbol.hasInstance, { value: function () { return true; } });
    results.push(({}) instanceof b1.bind(null));

    class C { static [Symbol.hasInstance](v) { return v === 42; } }
    results.push(42 instanceof C.bind(null));
    results.push(({}) instanceof C.bind(null).bind(null));

    var seen;
    function G() {}
    Object.defineProperty(G, Symbol.hasInstance, { value: function (v) { seen = [this === G, v, arguments.length]; return 'yes'; } });
    var marker = {};
    results.push(marker instanceof G.bind(null).bind(null));
    results.push(seen ? [seen[0], seen[1] === marker, seen[2]].join() : 'not called');
    return results.join();
})(), "true,true,false,true,true,true,1");

;__ce.end(undefined);
