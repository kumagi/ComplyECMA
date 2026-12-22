/*---
description: jillclimb cache::cache::isolated_reuse
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function read() {
  return "\ud800🚀";
}
checkEval(read(), "\ud800\ud83d\ude80");


;__ce.end(undefined);
