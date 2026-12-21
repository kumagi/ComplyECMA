/*---
description: lumen bytecode::name_path::tests::global_paths_reject_accessors_deletion_and_other_realms
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
globalThis.pathValue=3
;
checkEval(globalThis.pathValue=5, "5");
globalThis.getterCalls=0; Object.defineProperty(globalThis,'pathValue',{configurable:true,get(){getterCalls++;return 7}})
;
checkEval(getterCalls, "0");
checkEval(delete globalThis.pathValue, "true");

;__ce.end(undefined);
