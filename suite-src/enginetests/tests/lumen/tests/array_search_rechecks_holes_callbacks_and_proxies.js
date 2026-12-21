/*---
description: lumen tests::array_search_rechecks_holes_callbacks_and_proxies
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let a = [1,2,3,4], log = '';
        const receiver = {};
        a.some(function(x,k,o) {
            if (this !== receiver || o !== a || arguments.length !== 3) throw 1;
            if (!k) { delete a[1]; a[2] = 7; a.push(5) }
            log += x;
        }, receiver);
        if (a.findIndex(x => x === undefined) !== 1 || !a.includes(undefined)) throw 2;
        let key = 5, eq = x => x === key;
        for (let j=0; j<30; j++) if (![5].some(eq)) throw 3;
        Object.defineProperty(a, 1, {get(){ key=7; return 6 }});
        if (a.find(eq) !== 7) throw 4;
        let p = new Proxy([2,,3], {
            has(o,k){ log += 'h'+k; return k in o },
            get(o,k){ if(k !== 'length') log += 'g'+k; return o[k] }
        });
        Array.prototype.every.call(p, x => x !== 3);
        Array.prototype.includes.call(p, undefined);
        checkEval(log, "174h0g0h1h2g2g0g1");
    

;__ce.end(undefined);
