/*---
description: ssrlive/javascript iterator_builtin_next::map_iterator_stays_done_after_mutation
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let map = new Map([[1, 11], [2, 22]]);
        let iterator = map[Symbol.iterator]();
        iterator.next();
        map.set(3, 33);
        iterator.next();
        iterator.next();
        let exhausted = iterator.next();
        map.set(4, 44);
        let repeated = iterator.next();
        checkEval(exhausted.value === undefined &&
        exhausted.done === true &&
        repeated.value === undefined &&
        repeated.done === true, "true");
    

;__ce.end(undefined);
