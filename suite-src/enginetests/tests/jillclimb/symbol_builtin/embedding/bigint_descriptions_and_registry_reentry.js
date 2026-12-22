/*---
description: jillclimb symbol_builtin::embedding::bigint_descriptions_and_registry_reentry
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = -9007199254740993n;
let key = "-9007199254740993";
let nested;
let count = 0;
BigInt.prototype.toString = function() {
  throw 7;
};
let symbol = Symbol.for({
  toString() {
    count += 1;
    nested = Symbol.for(key);
    return n;
  },
});
checkEval(symbol === nested && count === 1 && Symbol.keyFor(symbol) === key
  && Symbol(n).description === key && Symbol.for(0n) === Symbol.for("0"), "true");


;__ce.end(undefined);
