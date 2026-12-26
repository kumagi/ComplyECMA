/*---
description: ssrlive/javascript builtin_functions::test_json_parse_reviver_visits_root_and_children
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const calls = [];
            const result = JSON.parse('{"b":1,"a":{"c":2}}', function(key, value) {
              calls.push(key);
              return value;
            });
            checkEval(result.a.c === 2 && calls[calls.length - 1] === "", "true");
        

;__ce.end(undefined);
