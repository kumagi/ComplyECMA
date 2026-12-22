/*---
description: jillclimb json_builtin::embedding::numeric_replacer_key
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const calls = [];
const value = {
  toJSON(name) {
    calls.push(name);
    return name;
  },
};
const obj = new Proxy(
  {},
  {
    get(target, key) {
      if (key === "toJSON") return;
      calls.push(key);
      return value;
    },
  },
);
const n = 171827;
const output = JSON.stringify(obj, [n, new Number(n)]);
checkEval(output === "{\"171827\":\"171827\"}" && calls.join() === "171827,171827", "true");


;__ce.end(undefined);
