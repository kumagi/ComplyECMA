/*---
description: jint IntlTests::CollatorSortingWithCompare
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var items = ['z', 'a', 'c', 'b'];
            items.sort(new Intl.Collator('en-US').compare);
            checkEval(items.join(','), "a,b,c,z");
        

;__ce.end(undefined);
