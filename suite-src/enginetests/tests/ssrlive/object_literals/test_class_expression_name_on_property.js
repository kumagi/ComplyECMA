/*---
description: ssrlive/javascript object_literals::test_class_expression_name_on_property
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let o = { id: class {} };
            let d = Object.getOwnPropertyDescriptor(o.id, 'name');
            checkEval(d.value === 'id' && d.enumerable === false && d.writable === false && d.configurable === true, "true");
        

;__ce.end(undefined);
