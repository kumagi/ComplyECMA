/*---
description: yantra es5/Number/Number.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
(function() {

    assert(!Number.isFinite(1/0) , "Divide by zero failed");

    assert(true < 2);

})();
;__ce.end(undefined);
