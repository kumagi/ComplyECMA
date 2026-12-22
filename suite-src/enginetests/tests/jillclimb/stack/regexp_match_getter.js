/*---
description: jillclimb stack::regexp_match_getter
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Converting the whole match after a getter must resume the same scan.
let calls = 0;
const pattern = /b/g;
pattern.exec = () => {
  if (++calls > 1) return null;
  return {
    get 0() {
      return {
        toString() {
          return "b";
        },
      };
    },
  };
};
checkEval("b".match(pattern)[0] === "b" && calls === 2, "true");


;__ce.end(undefined);
