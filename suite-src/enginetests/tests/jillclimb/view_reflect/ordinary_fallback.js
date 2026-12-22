/*---
description: jillclimb view_reflect::ordinary_fallback
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1), n = 0;
var key = {
  toString: function() {
    n++;
    return "00";
  },
};
Object.defineProperty(a, key, {
  get: function() {
    return this.x;
  },
});
checkEval(Reflect.get(a, key, { x: 9 }) === 9 && Object.hasOwn(a, key)
  && !a.propertyIsEnumerable(key) && n === 4, "true");


;__ce.end(undefined);
