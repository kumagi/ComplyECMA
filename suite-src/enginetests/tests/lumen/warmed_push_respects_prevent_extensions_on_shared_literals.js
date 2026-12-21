/*---
description: lumen warmed_push_respects_prevent_extensions_on_shared_literals
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function make() { return [1, 2]; }
        function append(a, x) { return a.push(x); }
        for (let i = 0; i < 24; ++i) append(make(), i);
        let a = Object.preventExtensions(make());
        let result;
        try { result = append(a, {}); } catch (e) { result = e.name; }
        checkEval([result, a.length, 2 in a, make().join()].join('/'), "TypeError/2/false/1,2");
    

;__ce.end(undefined);
