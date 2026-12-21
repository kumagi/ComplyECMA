/*---
description: rhino es6/weakset.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.
function key() {
}

(function TestUseFunctAsKey() {
  var mySet = new WeakSet();
  mySet.add(key);

  assertTrue(mySet.has(key));

  mySet.delete(key);
  assertFalse(mySet.has(key));
})();

"success";
;__ce.end(undefined);
