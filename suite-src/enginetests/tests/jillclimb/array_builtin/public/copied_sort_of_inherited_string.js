/*---
description: jillclimb array_builtin::public::copied_sort_of_inherited_string
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let parent = new String("aaaaaaaaaa\uD800"), obj = Object.create(parent);
Object.defineProperty(obj, "length", { value: 14 });
Object.defineProperty(parent, 11, {
  get() {
    this[12] = "!";
    return "b";
  },
});
let result = Array.prototype.toSorted.call(obj);
checkEval(result.length === 14 && result[0] === "!" && result[10] === "a"
  && result[11] === "b" && result[12] === "\uD800"
  && Object.hasOwn(result, 13) && result[13] === undefined
  && Object.hasOwn(obj, 12) && !(12 in parent) && !(13 in obj), "true");


;__ce.end(undefined);
