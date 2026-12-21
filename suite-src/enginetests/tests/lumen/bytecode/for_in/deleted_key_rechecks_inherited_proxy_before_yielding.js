/*---
description: lumen bytecode::for_in::tests::deleted_key_rechecks_inherited_proxy_before_yielding
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

                let log='';
                const parent=new Proxy({b:2},{has(t,k){
                    log+=k; $262.gc(); return k in t;
                }});
                function scan(o) {
                    let keys='';
                    for (const k in o) {
                        keys+=k;
                        if (k==='a') {
                            delete o.b; delete o.c;
                            Object.setPrototypeOf(o,parent);
                        }
                    }
                    return keys;
                }
                const o={a:1,b:1,c:1,get d(){throw 'unexpected read'}};
                checkEval(scan(o)+'/'+log, "abd/bc");
            

;__ce.end(undefined);
