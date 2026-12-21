/*---
description: lumen tests::regexp_symbol_methods_are_generic
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls=0; var fake={ exec(s){ calls++; return calls===1?Object.assign(['b'],{index:1,length:1}):null; }, global:true, flags:'g' }; RegExp.prototype[Symbol.replace].call(fake, 'abc', 'X')
;
checkEval(/c/[Symbol.search]('abcabc'), "2");
checkEval(/x/[Symbol.search]('abc'), "-1");

;__ce.end(undefined);
