/*---
description: rhino es6/int8array.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
(function TestSymbolSpecies() {
  var symbolSpeciesValue = Int8Array[Symbol.species];
  assertEquals(Int8Array, symbolSpeciesValue);
})();

(function TestSymbolToString() {
  var a = new Int8Array(4);
  assertEquals('Int8Array', a[Symbol.toStringTag]);
  assertEquals(false, a.hasOwnProperty(Symbol.toStringTag));

  assertEquals(undefined, Int8Array[Symbol.toStringTag]);
  assertEquals(false, Int8Array.hasOwnProperty(Symbol.toStringTag));
  assertEquals(false, Int8Array.prototype.hasOwnProperty(Symbol.toStringTag));
})();

(function TestPrototypeSymbolToString() {
  var a = new Int8Array(4).__proto__;
  assertEquals(undefined, a[Symbol.toStringTag]);
  assertEquals(false, a.hasOwnProperty(Symbol.toStringTag));

  assertEquals(undefined, Int8Array.prototype[Symbol.toStringTag]);
})();

"success";

;__ce.end(undefined);
