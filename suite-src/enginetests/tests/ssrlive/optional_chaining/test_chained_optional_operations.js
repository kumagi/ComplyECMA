/*---
description: ssrlive/javascript optional_chaining::test_chained_optional_operations
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = {nested: {method: function() { return 'nested called'; }}}; checkEval(obj?.nested?.method(), "nested called");

;__ce.end(undefined);
