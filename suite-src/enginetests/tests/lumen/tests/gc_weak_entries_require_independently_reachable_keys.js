/*---
description: lumen tests::gc_weak_entries_require_independently_reachable_keys
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const first = new WeakMap(), second = new WeakMap(), set = new WeakSet();
            let root = {};
            function populate(key) {
                const child = {};
                first.set(key, child);
                second.set(child, { key, n: 42 });
                set.add(child);
            }
            populate(root);
            for (let i = 0; i < 64; ++i) populate({});
            'ok'
;

            function verify() {
                const child = first.get(root);
                const value = second.get(child);
                return set.has(child) && value.key === root && value.n === 42;
            }
            const valid = verify();
            root = null;
            checkEval(valid, "true");
        

;__ce.end(undefined);
