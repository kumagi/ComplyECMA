/*---
description: lumen inherited_reads_recheck_deep_shadowing_accessors_and_missing_keys
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function read(o) { return o.x; }
        function missing(o) { return o.missing; }
        function check(ok) { if (!ok) throw new Error('stale deep cache'); }
        for (let depth = 4; depth <= 10; depth++) {
            const root = Object.create(null), levels = [root];
            root.x = 7;
            for (let i = 0; i < depth; i++) levels.push(Object.create(levels[i]));
            const leaf = levels[depth];
            for (let i = 0; i < 200; ++i) check(read(leaf) === 7 && missing(leaf) === undefined);
            root.x = leaf;
            check(read(leaf) === leaf);
            levels[2].x = 12;
            check(read(leaf) === 12);
            delete levels[2].x;
            let gets = 0;
            Object.defineProperty(root, 'x', {get(){ gets++; return this; }, configurable:true});
            check(read(leaf) === leaf && gets === 1);
            Object.setPrototypeOf(root, {missing:19});
            check(missing(leaf) === 19);
            Object.setPrototypeOf(levels[2], new Proxy({}, {
                get(t,k,r) { return r === leaf && k === 'x' ? 37 : 0; }
            }));
            check(read(leaf) === 37);
        }
        checkEval('passed', "passed");
    

;__ce.end(undefined);
