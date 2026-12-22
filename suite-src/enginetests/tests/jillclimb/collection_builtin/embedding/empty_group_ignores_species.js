/*---
description: jillclimb collection_builtin::embedding::empty_group_ignores_species
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0;
function unexpected() {
  throw "unexpected";
}
let receiver = new Proxy(function() {}, {
  get: unexpected,
  construct: unexpected,
});
let empty = {
  [Symbol.iterator]() {
    return this;
  },
  next() {
    calls++;
    return {
      done: true,
      get value() {
        unexpected();
      },
    };
  },
  get return() {
    unexpected();
  },
};
let map = Map.groupBy.call(receiver, empty, unexpected);
checkEval(calls === 1 && Object.getPrototypeOf(map) === Map.prototype && map.size === 0
  && Object.getOwnPropertyDescriptor(Map, Symbol.species).get.call(receiver)
    === receiver
  && Object.getOwnPropertyDescriptor(Set, Symbol.species).get.call(receiver)
    === receiver, "true");


;__ce.end(undefined);
