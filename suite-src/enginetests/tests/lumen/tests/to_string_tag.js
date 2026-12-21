/*---
description: lumen tests::to_string_tag
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.prototype.toString.call([])
;
Object.prototype.toString.call(null)
;
Object.prototype.toString.call(undefined)
;
Object.prototype.toString.call(function(){})
;
Object.prototype.toString.call(new Date())
;
Object.prototype.toString.call(/x/)
;
Object.prototype.toString.call(5)
;
Object.prototype.toString.call(new Temporal.PlainDate(2021,1,1))
;
checkEval(Object.prototype.toString.call({[Symbol.toStringTag]:'Foo'}), "[object Foo]");

;__ce.end(undefined);
