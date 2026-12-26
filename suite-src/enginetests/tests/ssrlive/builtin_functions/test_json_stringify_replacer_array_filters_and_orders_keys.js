/*---
description: ssrlive/javascript builtin_functions::test_json_stringify_replacer_array_filters_and_orders_keys
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval(JSON.stringify({b: 1, a: 2, c: 3}, ['c', 'b', 'a']) === '{"c":3,"b":1,"a":2}'
              && JSON.stringify([1, {a: 2}], []) === '[1,{}]'
              && JSON.stringify({undefined: 1}, [undefined]) === '{}', "true");
        

;__ce.end(undefined);
