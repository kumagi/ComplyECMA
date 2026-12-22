/*---
description: jillclimb string_builtin::public::match_all_checks_match_first
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var pattern = {};
Object.defineProperty(pattern, Symbol.match, {
  get: function() {
    throw 1;
  },
});
Object.defineProperty(pattern, Symbol.matchAll, {
  get: function() {
    throw 2;
  },
});
var result;
try {
  "".matchAll(pattern);
} catch (e) {
  result = e;
}
checkEval(result === 1, "true");


;__ce.end(undefined);
