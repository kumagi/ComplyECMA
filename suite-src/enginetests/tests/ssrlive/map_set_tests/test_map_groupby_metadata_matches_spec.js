/*---
description: ssrlive/javascript map_set_tests::test_map_groupby_metadata_matches_spec
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Map.groupBy.name === "groupBy" &&
        Map.groupBy.length === 2 &&
        Object.prototype.propertyIsEnumerable.call(Map, "groupBy") === false, "true");
    

;__ce.end(undefined);
