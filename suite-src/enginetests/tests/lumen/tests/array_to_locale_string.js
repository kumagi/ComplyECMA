/*---
description: lumen tests::array_to_locale_string
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[1,2,3].toLocaleString()
;
checkEval([1,null,undefined,2].toLocaleString(), "1,,,2");
checkEval([{toLocaleString(){return 'X';}}, {toLocaleString(){return 'Y';}}].toLocaleString(), "X,Y");

;__ce.end(undefined);
