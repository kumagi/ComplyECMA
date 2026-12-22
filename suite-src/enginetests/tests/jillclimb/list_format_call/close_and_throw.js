/*---
description: jillclimb list_format_call::close_and_throw
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const f = new Intl.ListFormat();
let count = 0;
let closed = 0;
let converted = false;
const arg = {
  toString() {
    converted = true;
    return "oops";
  },
};
const xs = {
  [Symbol.iterator]() {
    return this;
  },
  next() {
    return { value: arg };
  },
  return() {
    closed++;
    throw 42;
  },
};
try {
  f.format(xs);
} catch (e) {
  if (e instanceof TypeError) count++;
}
xs.next = function() {
  return {
    get value() {
      throw 9;
    },
  };
};
try {
  f.formatToParts(xs);
} catch (e) {
  if (e === 9) count++;
}
xs.next = function() {
  return {
    get done() {
      throw 10;
    },
  };
};
try {
  f.format(xs);
} catch (e) {
  if (e === 10) count++;
}
xs.next = function() {
  throw 11;
};
try {
  f.format(xs);
} catch (e) {
  if (e === 11) count++;
}
try {
  f.format(null);
} catch (e) {
  if (e instanceof TypeError) count++;
}
checkEval(count === 5 && closed === 1 && !converted && f.format(["ok"]) === "ok", "true");


;__ce.end(undefined);
