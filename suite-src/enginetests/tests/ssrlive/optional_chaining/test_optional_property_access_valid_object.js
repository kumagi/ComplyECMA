/*---
description: ssrlive/javascript optional_chaining::test_optional_property_access_valid_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = {prop: 'value'}; checkEval(obj?.prop, "value");

;__ce.end(undefined);
