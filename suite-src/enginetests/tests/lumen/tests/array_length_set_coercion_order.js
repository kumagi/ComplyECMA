/*---
description: lumen tests::array_length_set_coercion_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var array = [1, 2, 3];
             var hints = [];
             var length = {};
             length[Symbol.toPrimitive] = function(hint) {
               hints.push(hint);
               Object.defineProperty(array, 'length', {writable: false});
               return 0;
             };
             var r = '' + Reflect.set(array, 'length', length);
             checkEval(r + ':' + hints.join(',') + ':' + array.length, "false:number,number:3");

;__ce.end(undefined);
