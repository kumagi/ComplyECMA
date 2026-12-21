/*---
description: lumen tests::object_freeze_seal_integrity
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o=Object.freeze({a:1}); [Object.isFrozen(o), Object.isExtensible(o)].join(',')
;
var s=Object.seal({a:1}); checkEval([Object.isSealed(s), Object.isFrozen(s)].join(','), "true,false");

            var log=[];
            var p=new Proxy({a:1}, {
                preventExtensions(t){log.push('pe');Object.preventExtensions(t);return true;},
                ownKeys(t){log.push('ok');return Reflect.ownKeys(t);},
                defineProperty(t,k,d){log.push('dp');return Reflect.defineProperty(t,k,d);},
                getOwnPropertyDescriptor(t,k){return Reflect.getOwnPropertyDescriptor(t,k);}
            });
            Object.freeze(p);
            checkEval(log.join(','), "pe,ok,dp");
        

;__ce.end(undefined);
