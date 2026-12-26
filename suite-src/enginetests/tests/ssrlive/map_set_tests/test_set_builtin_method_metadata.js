/*---
description: ssrlive/javascript map_set_tests::test_set_builtin_method_metadata
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Set.prototype.has.name === "has" &&
        Set.prototype.delete.name === "delete" &&
        Set.prototype.values.name === "values" &&
        Set.prototype.entries.name === "entries" &&
        Set.prototype.clear.name === "clear" &&
        Set.prototype.values.length === 0 &&
        Set.prototype.entries.length === 0 &&
        Set.prototype.clear.length === 0, "true");
    

;__ce.end(undefined);
