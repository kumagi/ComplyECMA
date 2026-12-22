/*---
description: jillclimb string_builtin::public::replacer_coerces_result
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls = 0;
var subject = "𐀀z!";
var replacement = {};
replacement.toString = function() {
  calls++;
  return "$&";
};
var answer = subject.replace("z", function(part, index, s) {
  "use strict";
  if (this !== undefined || part !== "z" || index !== 2 || s !== subject)
    throw 1;
  return replacement;
});
checkEval(answer === "𐀀$&!" && calls === 1, "true");


;__ce.end(undefined);
