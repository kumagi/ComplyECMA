/*---
description: jillclimb string_builtin::public::nested_replacement_windows
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var marker = {}, log = "", caught;
function inner() {
  return "zz".replaceAll("z", function() {
    return "$&";
  });
}
try {
  "bb".replaceAll("b", function(word, i) {
    log += i;
    if (i) throw marker;
    return inner();
  });
} catch (e) {
  caught = e;
}
var result = "𐀀".replaceAll("", inner);
checkEval(log === "01" && caught === marker && result === "$&$&\ud800$&$&\udc00$&$&", "true");


;__ce.end(undefined);
