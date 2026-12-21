/*---
description: lumen tests::object_to_locale_string
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
({}).toLocaleString()
;
checkEval([1,2].toLocaleString(), "1,2");
checkEval((5).toLocaleString.call(5) === (5).toString(), "true");
var o={toString(){return 'X'}}; checkEval(o.toLocaleString(), "X");

;__ce.end(undefined);
