/*---
description: rhino es6/regexp.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
(function TestSymbolSpecies() {
  var symbolSpeciesValue = RegExp[Symbol.species];
  assertEquals(RegExp, symbolSpeciesValue);
})();

'success';

;__ce.end(undefined);
