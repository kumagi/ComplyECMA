/*---
description: lumen tests::proxy_delete_trap
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log=''; var p=new Proxy({},{deleteProperty(t,k){log+=k;return true}}); delete p.x; log
;
var p=new Proxy({},{deleteProperty(){return false}}); checkEval(delete p.x, "false");
var t={a:1}; var p=new Proxy(t,{}); delete p.a; checkEval('a' in t, "false");
var p=new Proxy({},{deleteProperty(){return true}}); checkEval(delete p['k'], "true");

;__ce.end(undefined);
