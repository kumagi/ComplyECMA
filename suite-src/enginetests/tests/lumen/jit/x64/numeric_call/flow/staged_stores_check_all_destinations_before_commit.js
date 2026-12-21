/*---
description: lumen jit::x64::numeric_call::flow::staged_stores_check_all_destinations_before_commit
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function set(x,y) {
                'use strict';
                if(x===undefined)x=7;
                this.x=x;
                this.y=y;
            }
            function change(a,b,v){
                a.x=a.x+v;
                b.y=v;
                return v+1;
            }
            let a={x:1,y:2,set:set}, b={y:2}, log=[];
            for(let i=0;i<600;i++){
                if(a.set(i,-i)!==undefined || a.x!==i || a.y!==-i)throw 'set';
                if(change(a,b,3)!==4 || a.x!==i+3 || b.y!==3)throw 'change';
            }
            log.push(change(a,a,2),a.x,a.y);
            Object.defineProperty(b,'y',{set(n){log.push(a.x,n);throw 8}});
            try{change(a,b,4)}catch(e){log.push(e)}
            a.set(-0,NaN);
            log.push(Object.is(a.x,-0),Number.isNaN(a.y));
            Object.defineProperty(a,'y',{writable:false});
            try{a.set(undefined,4)}catch(e){log.push(a.x,e.name)}
            let p=new Proxy(a,{set(o,k,v){log.push(k,v);return Reflect.set(o,k,v)}});
            try{p.set(3,4)}catch(e){log.push(e.name)}
            checkEval(log.join(','), "3,604,2,608,4,8,true,true,7,TypeError,x,3,y,4,TypeError");
        

;__ce.end(undefined);
