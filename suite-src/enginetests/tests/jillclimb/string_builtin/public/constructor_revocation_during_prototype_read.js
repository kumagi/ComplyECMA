/*---
description: jillclimb string_builtin::public::constructor_revocation_during_prototype_read
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var marker = {}, selected = {}, log = "";
var input = {
  toString: function() {
    log += "s";
    return 32.5;
  },
};
Reflect.get = function() {
  throw 1;
};
function attempt(value) {
  var pair = Proxy.revocable(function() {}, {
    get: function(target, key, receiver) {
      if (key !== "prototype" || receiver !== pair.proxy) throw 2;
      log += "g";
      pair.revoke();
      if (value === marker) throw marker;
      return value;
    },
  });
  return Reflect.construct(String, [input], pair.proxy);
}
var a = attempt(selected);
var bad = false, thrown = false;
try {
  attempt(7);
} catch (e) {
  bad = e instanceof TypeError;
}
try {
  attempt(marker);
} catch (e) {
  thrown = e === marker;
}
checkEval(log === "sgsgsg" && bad && thrown && Object.getPrototypeOf(a) === selected
  && String.prototype.valueOf.call(a) === "32.5", "true");


;__ce.end(undefined);
