/*---
description: jillclimb typed_factory::proxy_factory_paths
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace='', target=new Uint8Array(2); let C=new Proxy(function(){},{construct(t,args,newTarget){ if(args.length!==1||args[0]!==2||newTarget!==C)throw 1; trace+='c';return target}}); let src=new Proxy({}, {get(t,k,r){if(r!==src)throw 2; if(k===Symbol.iterator){trace+='i'; return undefined} if(k==='length'){trace+='l';return 2};trace+=k;return k}}); Reflect.get=undefined; checkEval(Uint8Array.from.call(C,src)===target && trace==='ilc01' && target[1]===1, "true");

;__ce.end(undefined);
