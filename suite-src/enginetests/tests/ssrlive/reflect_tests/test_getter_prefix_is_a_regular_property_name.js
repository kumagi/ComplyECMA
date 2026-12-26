/*---
description: ssrlive/javascript reflect_tests::test_getter_prefix_is_a_regular_property_name
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var o = { "__get_value": 7, value: 1 };
        checkEval(Object.keys(o).join(",") + ":" + o["__get_value"] + ":" + ("value" in o), "__get_value,value:7:true");
    

;__ce.end(undefined);
