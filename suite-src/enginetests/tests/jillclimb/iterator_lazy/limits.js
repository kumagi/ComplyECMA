/*---
description: jillclimb iterator_lazy::limits
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", n = 0;
const obj = {
  get next() {
    log += "N";
    return () => ({
      get done() {
        n++;
        return false;
      },
      get value() {
        if (n <= 2) throw 4;
        return n;
      },
    });
  },
  return() {
    log += "R";
    return {};
  },
};
const p = Iterator.prototype,
  limit = {
    [Symbol.toPrimitive](hint) {
      log += hint;
      return "2.7";
    },
  };
const a = p.drop.call(obj, limit).take(Infinity);
const zero = p.take.call(obj, -0.7);
checkEval(log === "numberNN" && n === 0 && zero.next().done && log === "numberNNR"
  && a.next().value === 3 && a.next().value === 4 && a.return().done
  && log === "numberNNRR"
  && [8].values().drop(Infinity).next().done, "true");


;__ce.end(undefined);
