/*---
description: lumen tests::gc_evicts_unreachable_pinned_objects_and_keeps_live_neighbors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function bundle(n) {
            let buf = new ArrayBuffer(8);
            let a = new Uint8Array(buf);
            a[0] = n;
            let obj = { map: new Map(), pattern: new RegExp('ok'), bytes: a,
                        view: new DataView(buf), proxy: new Proxy({n}, {}) };
            obj.map.set('id', n);
            obj.self = obj;
            return obj;
        }
        let kept = bundle(42);
        for (let i = 0; i < 10; ++i) bundle(i);
        'done'
;
const k=kept.self; checkEval([k.map.get('id'),k.pattern.test('ok'),k.bytes[0],k.view.getUint8(0),k.proxy.n].join(','), "42,true,42,42,42");

;__ce.end(undefined);
