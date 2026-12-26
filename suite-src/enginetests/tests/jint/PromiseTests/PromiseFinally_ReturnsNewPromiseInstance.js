/*---
description: jint PromiseTests::PromiseFinally_ReturnsNewPromiseInstance
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var promise1 = new Promise((resolve, reject) => { resolve(1); }); var promise2 = promise1.finally();  checkEval(promise1 === promise2, "false");

;__ce.end(undefined);
