/*---
description: ssrlive/javascript optional_chaining::test_optional_computed_property_access
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let obj = {a: 'value'}; checkEval(obj?.['a'], "value");

;__ce.end(undefined);
