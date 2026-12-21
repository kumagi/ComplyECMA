/*---
description: lumen tests::proxy_get_receiver
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t={get attr(){return this}}; var p=new Proxy(t,{}); p.attr===p
;
var t={get attr(){return this}}; var pp=Object.create(new Proxy(t,{})); checkEval(pp.attr===pp, "true");
var t={get a(){return this.v}}; var p=new Proxy(t,{}); checkEval(Reflect.get(p,'a',{v:9}), "9");

;__ce.end(undefined);
