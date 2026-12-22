/*---
description: jillclimb object_builtin::embedding::intercepted_definitions_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let proto = {}, sym = Symbol(), fields = {};
fields[sym] = new Proxy({ value: 6 }, {});
let o = Object.create(proto, new Proxy(fields, {}));
checkEval(Object.getPrototypeOf(o) === proto && o[sym] === 6
  && !o.propertyIsEnumerable(sym), "true");


;__ce.end(undefined);
