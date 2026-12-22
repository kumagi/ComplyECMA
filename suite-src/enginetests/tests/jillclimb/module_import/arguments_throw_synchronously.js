/*---
description: jillclimb module_import::arguments_throw_synchronously
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = 0, marker = {};
function fail() {
  throw marker;
}
try {
  import(fail(), log = 100);
} catch (e) {
  if (e === marker) log++;
}
let specifier = {
  toString() {
    log = 100;
  },
};
try {
  import(specifier, fail());
} catch (e) {
  if (e === marker) log++;
}
try {
  import(unknown, log = 100);
} catch (e) {
  if (e instanceof ReferenceError) log++;
}
checkEval(log, "3");


;__ce.end(undefined);
