/*---
description: jillclimb string_builtin::public::html_ignores_unused_arguments
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const tags = {
  big: "big",
  blink: "blink",
  bold: "b",
  fixed: "tt",
  italics: "i",
  small: "small",
  strike: "strike",
  sub: "sub",
  sup: "sup",
};
const ignored = {
  get [Symbol.toPrimitive]() {
    throw 1;
  },
};
let count = 0;
for (const method of Object.keys(tags)) {
  const tag = tags[method];
  const result = String.prototype[method].call(17, ignored);
  if (result !== "<" + tag + ">17</" + tag + ">") throw method;
  count++;
}
checkEval(count === 9, "true");


;__ce.end(undefined);
