/*---
description: jillclimb number_options::guest::integer_locale_string
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var boxed = Object(9007199254740993n), log = "";
var locales = [{
  toString: function() {
    log += "a";
    return "en";
  },
}];
var opts = {
  get useGrouping() {
    log += "b";
    return false;
  },
};
boxed.valueOf = function() {
  throw 1;
};
BigInt.prototype.toString = function() {
  throw 2;
};
Intl.NumberFormat = function() {
  throw 3;
};
var fake = Object.create(boxed), kind;
try {
  fake.toLocaleString(locales, opts);
} catch (err) {
  kind = err;
}
checkEval(kind instanceof TypeError && log === ""
  && boxed.toLocaleString(locales, opts) === "9007199254740993"
  && log === "ab" && (-12345n).toLocaleString() === "-12,345", "true");


;__ce.end(undefined);
