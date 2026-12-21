/*---
description: jit auto-regress/bug735313.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// |jit-test| slow; allow-oom;

// Binary: cache/js-dbg-64-dfcb11712ec2-linux
// Flags:
//

a=[];
for (var i=0; i<10; i++) {
  a[a.length] = a;
}
try {
  for (var i=0; i<26; i++) {
    a[a.length] = a.toString();
  }
} catch(exc1) {}

;__ce.end(undefined);
