/*---
description: jillclimb vm_reference::proxy_references_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var trace=0, p=Proxy.revocable({},{});\n         var key={toString(){trace=trace*10+2;p.revoke();return 'x'}};\n         try{p.proxy[key]=(trace=1); false}catch(e){trace===12&&e instanceof TypeError}"), "true");

;__ce.end(undefined);
