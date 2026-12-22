/*---
description: jillclimb number_builtin::hooks::nested_method_jobs
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = "";
var ok = false;
var reason = {};
var inner = {
  valueOf: function() {
    log += "B";
    if (fail) throw reason;
    return 42;
  },
};
var outer = {
  valueOf: function() {
    log += "N";
    return JSON.parse("2", function(k, v) {
      log += "J";
      return BigInt(inner);
    });
  },
};
Promise.resolve(0).then(function() {
  log += "P";
  return Number(outer);
})
  .then(function(n) {
    ok = !fail && n === 42;
  }, function(e) {
    ok = fail && e === reason;
  });
checkEval(log === "", "true");


;__ce.end(undefined);
