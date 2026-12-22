/*---
description: jillclimb iterator_join::primitive_spellings
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const nil = {
    toString() {
      return null;
    },
  },
  missing = {
    toString() {
      return undefined;
    },
  };
const source = [
  1,
  null,
  undefined,
  false,
  -0,
  0n,
  76543210987654321n,
  nil,
  missing,
];
const got = source.values().join();
checkEval(got === "1,,,false,0,0,76543210987654321,null,undefined"
  && [null, undefined].values().join("\ud800") === "\ud800"
  && ["x", "y"].values().join(missing) === "xundefinedy"
  && [1, 2].values().join(null) === "1null2"
  && [].values().join(123n) === "" && [true].values().join() === "true"
  && Iterator.from("a💡b").join(" ") === "a 💡 b", "true");


;__ce.end(undefined);
