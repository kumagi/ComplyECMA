/*---
description: lumen array_prototype_methods_recheck_keys_when_indexed_slots_move
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function check(name, similar) {
            const call = Function("o", "return o." + name + "()");
            const a=[], b=[];
            function wrong(){throw 'wrong key'}
            function right(){return this.token}
            a[0]=1;
            a[name]=right; a[similar]=wrong;
            b[name]=right; b[similar]=wrong;
            const x=Object.create(a), y=Object.create(b);
            x.token=41; y.token=42;
            for(let i=0;i<500;i++) if(call(x)!==41) throw 'warm';
            if(call(y)!==42) throw 'different slots';
            delete a[0];
            if(call(x)!==41) throw 'shift';
            let reads=0;
            Object.defineProperty(a,name,{get(){reads++;return right}});
            if(call(x)!==41 || reads!==1) throw 'getter';
            Object.setPrototypeOf(x,b);
            b[name]=function(){return 99};
            if(call(x)!==99) throw 'new method';
        }
        for(const n of [1,2,3,4,5,6,7,8,9]) check('a'.repeat(n),'a'.repeat(n-1)+'b');
        check('ééé','ééè');
        checkEval('passed', "passed");
    

;__ce.end(undefined);
