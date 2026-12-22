/*---
description: jillclimb cache::cache::name_read_sites_survive_cache_reuse
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let key = 8;
class C {
  [key]() {}
  [typeof key]() {}
  [++key]() {}
}
checkEval(key, "9");


;__ce.end(undefined);
