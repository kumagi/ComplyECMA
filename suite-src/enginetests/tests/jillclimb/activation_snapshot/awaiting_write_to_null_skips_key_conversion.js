/*---
description: jillclimb activation_snapshot::awaiting_write_to_null_skips_key_conversion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const reason = {},
  key = {
    toString() {
      log += "k";
      throw 1;
    },
  };
let log = "";
async function set(value) {
  try {
    null[key] = await value;
  } catch (e) {
    log += e === reason ? "r" : e instanceof TypeError ? "n" : "?";
  }
}
set(1);
set(Promise.reject(reason));
checkEval(log === "", "true");


;__ce.end(undefined);
