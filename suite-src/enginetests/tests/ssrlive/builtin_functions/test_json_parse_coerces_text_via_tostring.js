/*---
description: ssrlive/javascript builtin_functions::test_json_parse_coerces_text_via_tostring
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval(JSON.parse({
              toString() { return '"ok"'; },
              valueOf() { return '"bad"'; }
            }) === "ok", "true");
        

;__ce.end(undefined);
