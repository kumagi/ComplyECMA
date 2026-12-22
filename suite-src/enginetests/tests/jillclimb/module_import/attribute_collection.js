/*---
description: jillclimb module_import::attribute_collection
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "", reason = {};
let spec = {
  toString() {
    trace += "a";
    return "dep";
  },
};
let attrs = {
  get first() {
    trace += "c";
    return false;
  },
  get last() {
    trace += "d";
    throw reason;
  },
};
let opts = Object.create({
  get with() {
    if (this === opts) trace += "b";
    return attrs;
  },
});
import(spec, opts).catch(e => {
  if (e === reason) trace += "!";
});
checkEval(trace === "abcd", "true");


;__ce.end(undefined);
