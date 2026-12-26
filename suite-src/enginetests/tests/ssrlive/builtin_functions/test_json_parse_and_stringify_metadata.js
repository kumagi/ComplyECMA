/*---
description: ssrlive/javascript builtin_functions::test_json_parse_and_stringify_metadata
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval(JSON.parse.name === "parse" &&
            JSON.parse.length === 2 &&
            JSON.stringify.name === "stringify" &&
            JSON.stringify.length === 3, "true");
        

;__ce.end(undefined);
