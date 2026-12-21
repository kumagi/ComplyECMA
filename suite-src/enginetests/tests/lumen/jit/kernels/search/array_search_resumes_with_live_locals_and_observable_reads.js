/*---
description: lumen jit::kernels::search::array_search_resumes_with_live_locals_and_observable_reads
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function index(ary,value) {
            for(let i=0;i<ary.length;++i) if(ary[i]===value) return i;
            return -1;
        }
        function lookup(ary,value) {
            var i=0, current;
            while(i<ary.length) {
                current=ary[i++];
                if(value===current) return [i,current];
            }
            return [i,current];
        }
        function choose(ary,value,enabled) {
            var i=0, item, saved;
            for(;;) {
                if(enabled) {
                    if(i>=ary.length) break;
                    item=ary[i++];
                } else {item=ary.pop(); if(!item)break;}
                saved=item;
                if(saved===value) return [i,item,saved];
            }
            return [i,item,saved];
        }
        function run() {
            let ary=['a','b','c','d'];
            for(let i=0;i<300;i++) {
                if(index(ary,'d')!==3 || lookup(ary,'d')[0]!==4 || choose(ary,'d',true)[0]!==4) throw 'warm';
            }
            if(choose([1,2,3],2,false).join()!=='0,2,2') throw 'arm';
            if(choose(ary,'x',true).join()!=='4,d,d' || lookup(ary,'x').join()!=='4,d') throw 'last';
            let obj={}, sym=Symbol('s'), values=[NaN, -0, 4n, obj, sym, null, undefined, '4'];
            if(index(values,NaN)!==-1 || index(values,0)!==1 || index(values,4)!==-1)throw 'numeric';
            for(let i=2;i<values.length;i++) if(index(values,values[i])!==i)throw 'equality';
            let hole=['a','b',,'c'];
            Object.setPrototypeOf(hole,{2:'hit'});
            if(index(hole,'hit')!==2) throw 'prototype';
            let calls=0;
            Object.defineProperty(ary,2,{get(){calls++;ary.length=3;return 'z';}});
            if(lookup(ary,'d').join()!=='3,z' || calls!==1)throw 'accessor';
            let seen=[];
            let proxy=new Proxy(['a','b'],{get(t,k){seen.push(k);return t[k];}});
            if(index(proxy,'b')!==1 || seen.join()!=='length,0,length,1')throw 'trap';
        }
        run();
        checkEval('passed', "passed");
    

;__ce.end(undefined);
