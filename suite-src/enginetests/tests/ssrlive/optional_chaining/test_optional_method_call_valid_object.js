/*---
description: ssrlive/javascript optional_chaining::test_optional_method_call_valid_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = {method: function() { return 'called'; }}; checkEval(obj?.method(), "called");

;__ce.end(undefined);
