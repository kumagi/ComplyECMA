/*---
description: ssrlive/javascript map_set_tests::test_set_methods_probe_surface
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const a = new Set([1, 2, 3]);
        const b = new Set([2, 3, 4]);
        const u = a.union(b);
        const i = a.intersection(b);
        const d = a.difference(b);
        const sd = a.symmetricDifference(b);
        checkEval(typeof Set.prototype.union === "function" &&
        typeof Set.prototype.intersection === "function" &&
        typeof Set.prototype.difference === "function" &&
        typeof Set.prototype.symmetricDifference === "function" &&
        typeof Set.prototype.isSubsetOf === "function" &&
        typeof Set.prototype.isSupersetOf === "function" &&
        typeof Set.prototype.isDisjointFrom === "function" &&
        u instanceof Set && u.size === 4 &&
        i.size === 2 &&
        d.size === 1 &&
        sd.size === 2 &&
        a.isSubsetOf(new Set([1, 2, 3, 4])) &&
        a.isSupersetOf(new Set([1, 2])) &&
        a.isDisjointFrom(new Set([4, 5])), "true");
    

;__ce.end(undefined);
