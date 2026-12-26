/*---
description: ssrlive/javascript map_set_tests::test_map_symbol_iterator_aliases_entries
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Map.prototype[Symbol.iterator] === Map.prototype.entries, "true");
    

;__ce.end(undefined);
