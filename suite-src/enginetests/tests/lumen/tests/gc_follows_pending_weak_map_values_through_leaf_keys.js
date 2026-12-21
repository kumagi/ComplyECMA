/*---
description: lumen tests::gc_follows_pending_weak_map_values_through_leaf_keys
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const links = new WeakMap(), root = {};
        function fill() {
            const first = {}, last = {};
            // Visit each dependent entry before the entry that makes its key live.
            links.set(last, { answer: 42 });
            links.set(first, last);
            links.set(root, first);
        }
        fill();
        $262.gc();
        checkEval(links.get(links.get(links.get(root))).answer, "42");
        

;__ce.end(undefined);
