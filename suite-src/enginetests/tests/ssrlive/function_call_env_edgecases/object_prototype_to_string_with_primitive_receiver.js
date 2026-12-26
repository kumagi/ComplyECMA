/*---
description: ssrlive/javascript function_call_env_edgecases::object_prototype_to_string_with_primitive_receiver
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Object.prototype.toString.call("x"), "[object String]");
    

;__ce.end(undefined);
