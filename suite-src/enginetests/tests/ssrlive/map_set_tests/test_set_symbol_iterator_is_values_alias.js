/*---
description: ssrlive/javascript map_set_tests::test_set_symbol_iterator_is_values_alias
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Set.prototype[Symbol.iterator] === Set.prototype.values &&
        typeof Set.prototype[Symbol.iterator] === "function", "true");
    

;__ce.end(undefined);
