/*---
description: ssrlive/javascript builtin_functions::test_function_prototype_tostring_returns_native_function_syntax
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const src = (function example() {}).toString();
            checkEval(src === "function example() {}" || src === "function example() { [ native code ] }", "true");
        

;__ce.end(undefined);
