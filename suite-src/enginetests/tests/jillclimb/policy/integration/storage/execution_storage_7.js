/*---
description: jillclimb policy::integration::storage::execution_storage_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const gen = (function*() {}).constructor;
const task = (async () => {}).constructor;
const outer = gen.bind(null);
const inner = task.bind(null);
let trace = "";
Object.defineProperty(inner, "prototype", {
  get() {
    trace += "b";
    throw 7;
  },
});
Object.defineProperty(outer, "prototype", {
  get() {
    trace += "a";
    try {
      Reflect.construct(task, ["return 2"], inner);
    } catch (e) {
      if (e === 7) trace += "c";
    }
    return false;
  },
});
const f = Reflect.construct(gen, ["n", "yield n + 1"], outer);
checkEval(trace === "abc" && f(41).next().value === 42
  && Object.getPrototypeOf(f) === gen.prototype
  && Object.getPrototypeOf(f.prototype) === gen.prototype.prototype, "true");


;__ce.end(undefined);
