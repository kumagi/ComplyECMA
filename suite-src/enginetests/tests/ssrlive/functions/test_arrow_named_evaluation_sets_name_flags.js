/*---
description: ssrlive/javascript functions::test_arrow_named_evaluation_sets_name_flags
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var arrow;
            arrow = () => {};
            var d = Object.getOwnPropertyDescriptor(arrow, 'name');
            checkEval([d.value === "arrow", d.writable, d.enumerable, d.configurable].toString(), "true,false,false,true");
        

;__ce.end(undefined);
