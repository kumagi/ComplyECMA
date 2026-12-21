/*---
description: lumen tests::date_to_json_generic
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Date.prototype.toJSON.call({toISOString(){return 'ISO';}, valueOf(){return 1;}})
;
checkEval(Date.prototype.toJSON.call({valueOf(){return NaN;}, toISOString(){return 'x';}}), "null");
checkEval(typeof new Date(0).toJSON(), "string");

;__ce.end(undefined);
