/*---
description: lebjs builtins/Set/Set.prototype.isSubsetOf.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect(1, Set.prototype.isSubsetOf.length);
const set1 = new Set(["a", "b", "c"]);
const set2 = new Set(["b", "c"]);
Test.expect(false, set1.isSubsetOf(set2));
Test.expect(true, set2.isSubsetOf(set1));
;__ce.end(undefined);
