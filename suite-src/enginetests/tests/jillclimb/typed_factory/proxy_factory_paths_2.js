/*---
description: jillclimb typed_factory::proxy_factory_paths_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0, src = {};
src[Symbol.iterator] = function() {
  return {
    next() {
      n++;
      return {
        get value() {
          throw 7;
        },
      };
    },
    return() {
      throw 3;
    },
  };
};
let hit = false;
try {
  Uint8Array.from.call(function() {
    throw 2;
  }, src);
} catch (e) {
  hit = e === 7;
}
checkEval(hit && n === 1, "true");


;__ce.end(undefined);
