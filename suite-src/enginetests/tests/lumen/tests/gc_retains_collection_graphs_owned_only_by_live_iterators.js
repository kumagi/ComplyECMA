/*---
description: lumen tests::gc_retains_collection_graphs_owned_only_by_live_iterators
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function build() {
            const map = new Map(), weak = new WeakSet();
            const key = { map, weak };
            weak.add(key);
            map.set(key, key);
            return map.entries();
        }
        let cursor = build();
        'ready'
;

        function consume(entry) {
            const [key, value] = entry;
            return key === value && key.weak.has(key) && key.map.get(key) === key;
        }
        const valid = consume(cursor.next().value);
        cursor = null;
        checkEval(valid, "true");
        

;__ce.end(undefined);
