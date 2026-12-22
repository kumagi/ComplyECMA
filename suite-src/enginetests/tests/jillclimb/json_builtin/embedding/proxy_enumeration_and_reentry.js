/*---
description: jillclimb json_builtin::embedding::proxy_enumeration_and_reentry
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
const marker = {};
const nested = new Proxy(
  {},
  {
    ownKeys() {
      return ["x"];
    },
    getOwnPropertyDescriptor() {
      throw marker;
    },
  },
);
const proxy = new Proxy(
  {},
  {
    ownKeys() {
      log += "K";
      return ["2", Symbol(), "skip", "1"];
    },
    getOwnPropertyDescriptor(target, key) {
      log += "D" + key;
      if (key === "2") {
        try {
          JSON.stringify(nested);
        } catch (e) {
          if (e !== marker) throw e;
          log += "!";
        }
      }
      return { configurable: true, enumerable: key !== "skip", value: -1 };
    },
    get(target, key, receiver) {
      if (receiver !== wrapper) throw 1;
      log += "G" + key;
      if (key === "toJSON") return;
      return key + "!";
    },
  },
);
const wrapper = new Proxy(proxy, {});
function poison() {
  throw 2;
}
Reflect.ownKeys = poison;
Reflect.getOwnPropertyDescriptor = poison;
Reflect.get = poison;
checkEval(JSON.stringify({ obj: wrapper }) === "{\"obj\":{\"2\":\"2!\",\"1\":\"1!\"}}"
  && log === "GtoJSONKD2!DskipD1G2G1", "true");


;__ce.end(undefined);
