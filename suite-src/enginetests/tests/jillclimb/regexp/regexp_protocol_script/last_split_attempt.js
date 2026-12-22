/*---
description: jillclimb regexp::regexp_protocol_script::last_split_attempt
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const split = RegExp.prototype[Symbol.split];
const pieces = split.call(/^()|()$/v, "ab");
const first = RegExp.input === "ab" && RegExp.lastMatch === ""
  && RegExp.leftContext === "" && RegExp.rightContext === "ab";
const tail = split.call(/$/, "xy");
checkEval(pieces.length === 1 && pieces[0] === "ab" && first
  && tail.length === 1 && tail[0] === "xy" && RegExp.input === "ab", "true");


;__ce.end(undefined);
