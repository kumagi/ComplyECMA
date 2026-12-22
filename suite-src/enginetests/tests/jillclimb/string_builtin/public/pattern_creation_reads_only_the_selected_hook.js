/*---
description: jillclimb string_builtin::public::pattern_creation_reads_only_the_selected_hook
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var reads = 0;
var proto = {
  toString: function() {
    return "a";
  },
};
Object.defineProperty(proto, Symbol.match, {
  get: function() {
    if (++reads > 1) throw 1;
  },
});
var pattern = Object.create(proto);
var first = "aba".search(pattern);
var searches = reads;
var matched = "aba".match(pattern);
var other = {
  source: "z",
  toString: function() {
    return "a";
  },
};
other[Symbol.match] = true;
checkEval(first === 0 && searches === 0 && reads === 1
  && matched[0] === "a" && "aba".search(other) === 0, "true");


;__ce.end(undefined);
