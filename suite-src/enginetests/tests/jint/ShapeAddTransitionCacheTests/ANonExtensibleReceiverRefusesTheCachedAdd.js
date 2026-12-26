/*---
description: jint ShapeAddTransitionCacheTests::ANonExtensibleReceiverRefusesTheCachedAdd
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function F(p){if(p)Object.preventExtensions(this);this.x=1} for(var i=0;i<40;i++)new F(false);
;
checkEval(Object.hasOwn(new F(true),'x'), "false");

;__ce.end(undefined);
