/*---
description: ssrlive/javascript iterator_builtin_next::set_iterator_stays_done_after_mutation
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let set = new Set([1, 2]);
        let iterator = set[Symbol.iterator]();
        iterator.next();
        set.add(3);
        iterator.next();
        iterator.next();
        let exhausted = iterator.next();
        set.add(4);
        let repeated = iterator.next();
        checkEval(exhausted.value === undefined &&
        exhausted.done === true &&
        repeated.value === undefined &&
        repeated.done === true, "true");
    

;__ce.end(undefined);
