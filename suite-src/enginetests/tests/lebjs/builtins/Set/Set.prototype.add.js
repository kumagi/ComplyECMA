/*---
description: lebjs builtins/Set/Set.prototype.add.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
Test.expect(1, Set.prototype.add.length);

const set = new Set(["a", "b", "c"]);
Test.expect(3, set.size);
Test.expect(set, set.add("d"));
Test.expect(4, set.size);
Test.expect(set, set.add("a"));
Test.expect(4, set.size);
;__ce.end(undefined);
