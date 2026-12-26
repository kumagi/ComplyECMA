/*---
description: jint PlainAssignmentTests::AClassAssignedToAnUndeclaredNameHasItsNameBeforeItsStaticElementsRun
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
K = class { static x = this.name; static { log.push(this.name); } };
with ({}) { L = class { static { log.push(this.name); } }; }
(function () { eval("M = class { static { log.push(this.name); } }"); })();
checkEval([K.x, K.name, L.name, M.name, log].join(), "K,K,L,M,K,L,M");

;__ce.end(undefined);
