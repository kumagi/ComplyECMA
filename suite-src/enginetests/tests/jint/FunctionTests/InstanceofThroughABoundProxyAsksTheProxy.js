/*---
description: jint FunctionTests::InstanceofThroughABoundProxyAsksTheProxy
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var results = [];
    results.push(({}) instanceof new Proxy(function () {}, {}).bind(null));

    function G() {}
    results.push(new G() instanceof new Proxy(G, {}).bind(null));

    var gets = [];
    var p = new Proxy(G, { get: function (t, k, r) { gets.push(typeof k === 'symbol' ? k.description : k); return Reflect.get(t, k, r); } });
    var boundProxy = p.bind(null).bind(null);
    gets.length = 0;
    results.push(new G() instanceof boundProxy);
    results.push(gets.join('|'));

    try { new G() instanceof new Proxy(G.bind(null), {}).bind(null); results.push('no error'); } catch (e) { results.push(e.name); }
    return results.join();
})(), "false,true,true,Symbol.hasInstance|prototype,TypeError");

;__ce.end(undefined);
