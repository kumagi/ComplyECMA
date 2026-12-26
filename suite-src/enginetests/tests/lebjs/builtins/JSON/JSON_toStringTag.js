/*---
description: lebjs builtins/JSON/JSON toStringTag.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect("JSON", JSON[Symbol.toStringTag]);
Test.expect("[object JSON]", JSON.toString());
;__ce.end(undefined);
