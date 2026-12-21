/*---
description: lumen object_stacks_keep_identity_across_spills_holes_and_reflection
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function exercise(n) {
                const a=[], obj={n};
                for(let i=0;i<n;i++) a.push(obj);
                if(a.length!==n || Object.keys(a).length!==n) throw 'keys';
                $262.gc();
                for(let i=0;i<n;i++) if(a.pop()!==obj) throw 'owner';
                a.push('s',obj); a.extra=1; delete a[0];
                if(0 in a || a[1]!==obj || Object.keys(a).join()!=='1,extra') throw 'hole';
                a[100000]=obj;
                if(a.length!==100001 || a[100000]!==obj || a[1]!==obj) throw 'sparse';
                a.length=2;
                Object.defineProperty(a,1,{get(){return 77},configurable:true});
                if(a.pop()!==77 || a.length!==1) throw 'descriptor';
            }
            for(let n of [1,2,9,10,11,32,64]) exercise(n);
            function literal(){return ['a','b']}
            const first=literal(); first.pop(); first.push('x');
            if(literal().join()!=='a,b') throw 'shared literal';
            checkEval('passed', "passed");
        

;__ce.end(undefined);
