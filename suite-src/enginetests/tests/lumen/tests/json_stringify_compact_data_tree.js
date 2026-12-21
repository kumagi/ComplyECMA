/*---
description: lumen tests::json_stringify_compact_data_tree
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function Record() { this.x = -0; this.y = '雪\n"\\'; }
            const child = new Record();
            const obj = {skip: undefined, a: child, [Symbol()]: 2, b: child,
                         list: [undefined, Symbol(), NaN, Infinity, true, null, '\ud800']};
            Object.defineProperty(obj, 'hidden', {value: 3});
            checkEval(JSON.stringify(obj), "{\"a\":{\"x\":0,\"y\":\"雪\\n\\\"\\\\\"},\"b\":{\"x\":0,\"y\":\"雪\\n\\\"\\\\\"},\"list\":[null,null,null,null,true,null,\"\\ud800\"]}");
        

;__ce.end(undefined);
