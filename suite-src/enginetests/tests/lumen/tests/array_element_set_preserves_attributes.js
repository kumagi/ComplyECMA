/*---
description: lumen tests::array_element_set_preserves_attributes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [];
             Object.defineProperty(a, '0', {writable: true, enumerable: true, configurable: false});
             a[0] = 'x';
             var d = Object.getOwnPropertyDescriptor(a, '0');
             var del = delete a[0];
             checkEval([d.value, d.configurable, del, a.hasOwnProperty('0')].join('|'), "x|false|false|true");

;__ce.end(undefined);
