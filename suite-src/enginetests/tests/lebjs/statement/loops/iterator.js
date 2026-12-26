/*---
description: lebjs statement/loops/iterator.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const array = [ 1, 2 ]
const iterator = array[Symbol.iterator]()
Test.expect(1, iterator.next().value)
Test.expect(false, iterator.next().done)
Test.expect(true, iterator.next().done)
Test.expect(true, iterator.next().done)

;__ce.end(undefined);
