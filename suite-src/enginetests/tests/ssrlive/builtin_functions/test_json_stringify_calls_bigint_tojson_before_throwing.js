/*---
description: ssrlive/javascript builtin_functions::test_json_stringify_calls_bigint_tojson_before_throwing
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            BigInt.prototype.toJSON = function () { return "ok"; };
            checkEval(JSON.stringify(1n) === '"ok"', "true");
        

;__ce.end(undefined);
