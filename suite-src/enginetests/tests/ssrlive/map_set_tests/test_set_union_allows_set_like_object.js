/*---
description: ssrlive/javascript map_set_tests::test_set_union_allows_set_like_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const s1 = new Set([1, 2]);
        const s2 = {
          size: 2,
          has() { throw new Error("union should not call has"); },
          keys: function* () {
            yield 2;
            yield 3;
          }
        };
        checkEval(JSON.stringify([...s1.union(s2)]), "[1,2,3]");
    

;__ce.end(undefined);
