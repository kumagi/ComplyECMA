/*---
description: jint StringSplitEmptySeparatorTests::TheResultIsAnOrdinaryExtensibleArray
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Array.isArray('abc'.split(''))
;
checkEval(Object.getPrototypeOf('abc'.split('')) === Array.prototype, "true");
var a = 'abc'.split('');
var d = Object.getOwnPropertyDescriptor(a, '1');
var l = Object.getOwnPropertyDescriptor(a, 'length');
checkEval([d.value, d.writable, d.enumerable, d.configurable, l.value, l.writable, l.enumerable, l.configurable, Object.keys(a).join(','), Object.isExtensible(a)].join('|'), "b|true|true|true|3|true|false|false|0,1,2|true");
var x = 'abc'.split(''), y = 'abc'.split('');
x.push('d'); x[0] = 'z'; y.length = 1;
checkEval([x.join(''), y.join(''), 'abc'.split('').join('')].join('|'), "zbcd|a|abc");

;__ce.end(undefined);
