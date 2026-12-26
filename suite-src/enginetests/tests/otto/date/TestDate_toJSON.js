/*---
description: otto date::TestDate_toJSON
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new Date(0).toJSON(), "1970-01-01T00:00:00.000Z");

;__ce.end(undefined);
