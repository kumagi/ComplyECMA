/*---
description: jit basic/bug718852.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: ReferenceError
---*/
// |jit-test| error:ReferenceError

function fannkuch(n) {
   var perm1 = Array(n);
   while (true) {
      if (check < 30){
         for(var i=0; i<n; i++) s += (perm1[i]+1).toString();
         while (i < r) {
            var j = this.abstract + 1;
            perm1[i] = perm1[j];
         }
      }
   }
}
fannkuch(8);
