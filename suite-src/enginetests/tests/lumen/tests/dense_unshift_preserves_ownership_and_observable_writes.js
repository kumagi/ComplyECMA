/*---
description: lumen tests::dense_unshift_preserves_ownership_and_observable_writes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const a = Array.from({length: 64}, (_,n) => n), obj = {};
        for (let k=0; k<50; k++) {
            if (a.unshift(obj, k) !== 66 || a.shift() !== obj || a.shift() !== k) throw 1;
            a.splice(4, 1, a.pop());
            a.push(k);
        }
        const b = [1,,3];
        b.unshift('x');
        if (2 in b || b[3] !== 3) throw 2;
        const c = [1,2];
        Object.defineProperty(c, '0', {writable:false});
        try { c.unshift(3); throw 3 } catch(e) { if (!(e instanceof TypeError)) throw e }
        const d = [4,5];
        let seen = 0;
        Object.defineProperty(Array.prototype, '2', {set(v){seen = v}, configurable:true});
        d.unshift(6);
        delete Array.prototype[2];
        checkEval([a.length,a[4],c.join(''),seen,d.length,2 in d].join(), "64,48,112,5,3,false");
    

;__ce.end(undefined);
