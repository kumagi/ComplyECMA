/*---
description: lumen local_comparison_branches_keep_string_contents_and_coercions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function compare(a, b) {
            let mask = 0;
            if (a === b) mask += 1;
            if (a !== b) mask += 2;
            if (a == b) mask += 4;
            if (a != b) mask += 8;
            return mask;
        }
        function check(a,b,expected) {
            if (compare(a,b) !== expected) throw new Error('wrong comparison');
        }
        const shared = 'shared', same = ('!' + shared).slice(1);
        for (let i = 0; i < 300; ++i) {
            check(shared, shared, 5);
            check(shared, same, 5);
            const obj = {};
            check(obj, obj, 5);
            check(obj, {}, 10);
            check('a', 'long', 10);
            check('cat', 'dog', 10);
            check('🙂', '😀', 10);
            check('1', 1, 6);
            check(0, -0, 5);
            check(NaN, NaN, 10);
        }
        let calls = 0;
        check('7', {valueOf() { ++calls; return 7; }}, 6);
        if (calls !== 2 || void 0 !== undefined || void (calls++) !== undefined || calls !== 3)
            throw new Error('side effects');
        function tdz(a) { if (a === b) return true; let b; }
        try { tdz(shared); throw new Error('missing TDZ'); }
        catch (e) { if (!(e instanceof ReferenceError)) throw e; }
        checkEval('passed', "passed");
    

;__ce.end(undefined);
