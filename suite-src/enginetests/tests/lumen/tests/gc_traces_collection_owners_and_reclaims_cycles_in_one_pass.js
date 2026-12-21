/*---
description: lumen tests::gc_traces_collection_owners_and_reclaims_cycles_in_one_pass
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function make(n) {
            const map = new Map(), set = new Set(), weak = new WeakMap();
            const key = { n, map };
            set.add(key).add(set);
            map.set('gone', set);
            map.delete('gone');
            map.set(key, set);
            map.set('weak', weak);
            weak.set(key, { map, n });
            return map;
        }
        let retained = make(42);
        for (let i = 0; i < 10; ++i) make(i);
        'ok'
;

        function read(map) {
            const key = map.keys().next().value;
            const set = map.get(key), val = map.get('weak').get(key);
            return [key.n, key.map === map, set.has(key), set.has(set), val.map === map, val.n].join();
        }
        let answer = read(retained);
        retained = null;
        checkEval(answer, "42,true,true,true,true,42");
        

;__ce.end(undefined);
