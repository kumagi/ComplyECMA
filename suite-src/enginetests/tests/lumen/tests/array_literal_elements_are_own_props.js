/*---
description: lumen tests::array_literal_elements_are_own_props
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.defineProperty(Array.prototype, '0', { get(){return 9}, configurable:true });
             const r = [11][0] + ':' + [11].every(v => v === 11) + ':' + [11].indexOf(11);
             delete Array.prototype[0];
             checkEval(r, "11:true:0");

;__ce.end(undefined);
