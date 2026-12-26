/*---
description: lebjs builtins/Set/Set.prototype.delete.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect(1, Set.prototype.delete.length);
const set = new Set(["a", "b", "c"]);
Test.expect(3, set.size);
Test.expect(true, set.delete("b"));
Test.expect(2, set.size);
Test.expect(false, set.delete("b"));
Test.expect(2, set.size);
;__ce.end(undefined);
