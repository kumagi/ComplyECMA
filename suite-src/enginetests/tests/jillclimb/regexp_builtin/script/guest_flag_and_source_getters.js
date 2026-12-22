/*---
description: jillclimb regexp_builtin::script::guest_flag_and_source_getters
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const re = new RegExp("a", "g");
let order = "";
Object.defineProperty(re, "global", {
  get: function() {
    order += "g";
    return false;
  },
});
Object.defineProperty(re, "unicodeSets", {
  get: function() {
    order += "v";
    return true;
  },
});
Object.defineProperty(re, "source", {
  get: function() {
    order += "s";
    return 13;
  },
});
const flags = re.flags;
const text = re.toString();
checkEval(flags === "v" && text === "/13/v" && order === "gvsgv", "true");


;__ce.end(undefined);
