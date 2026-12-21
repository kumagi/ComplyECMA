/*---
description: lumen eval::enumeration::tests::enumerable_getters_proxies_and_entry_owners
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function eq(a,b){if(a!==b)throw new Error(a+' != '+b)} 
            for (const method of [Object.values, Object.entries]) {
                let calls = 0;
                const o = {a:1,b:2,c:3};
                Object.defineProperty(o,'c',{enumerable:false});
                Object.defineProperty(o,'a',{get(){
                    calls++; delete o.b; o.d = 4;
                    Object.defineProperty(o,'c',{enumerable:true});
                    $262.gc(); return 5;
                }});
                eq(Object.keys(o).join(),'a,b'); eq(calls,0);
                eq(method(o).join(),method===Object.values?'5,3':'a,5,c,3');
                eq(calls,1);
            }
            let log = '';
            const p = new Proxy({x:1,y:2},{
                ownKeys(){ log+='K'; return ['y','x']; },
                getOwnPropertyDescriptor(t,k){log+='D'+k; return Object.getOwnPropertyDescriptor(t,k);},
                get(t,k){log+='G'+k; return t[k];}
            });
            eq(Object.entries(p).join(),'y,2,x,1'); eq(log,'KDyGyDxGx');
            let o = {};
            for (let i=0;i<100;i++) o['k'+i]={i};
            const a = Object.entries(o), b = Object.entries(o);
            a[0][0]='other'; eq(b[0][0],'k0');
            eq(a[0][1],b[0][1]); o=null; $262.gc();
            eq(a[99][1].i,99); eq(Object.getPrototypeOf(a[0]),Array.prototype);
        ; checkEval('ok', "ok");

;__ce.end(undefined);
