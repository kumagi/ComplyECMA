/*---
description: lumen tests::proxy_has_string_wrapper_and_symbol_key
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'length' in new String('str')
;
checkEval(0 in new Proxy(new Proxy(new String('str'),{}),{}), "true");
var s=Symbol(); var t=new Proxy({},{has(_,k){return k===s}}); var p=new Proxy(t,{}); checkEval(Reflect.has(p,s), "true");

;__ce.end(undefined);
