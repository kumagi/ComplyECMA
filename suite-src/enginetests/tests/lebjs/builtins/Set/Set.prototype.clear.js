/*---
description: lebjs builtins/Set/Set.prototype.clear.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect(0, Set.prototype.clear.length);
const set = new Set(["a", "b", "c"]);
Test.expect(3, set.size);
set.clear();
Test.expect(0, set.size);
;__ce.end(undefined);
