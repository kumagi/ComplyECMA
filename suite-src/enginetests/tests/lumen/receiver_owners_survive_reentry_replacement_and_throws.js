/*---
description: lumen receiver_owners_survive_reentry_replacement_and_throws
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function identity() { 'use strict'; return this; }
        function invoke(v) { return v.identity(); }
        String.prototype.identity=Number.prototype.identity=BigInt.prototype.identity=
            Boolean.prototype.identity=Symbol.prototype.identity=identity;
        const values=['abc', 1n, -0, NaN, true, Symbol('sym'), {identity}];
        function detach(n) {
            let self=this;
            delete this.detach;
            if (n%2) throw this;
            return self;
        }
        function once(n) {
            try { return ({detach,n}).detach(n); } catch(e) { return e; }
        }
        for(let n=0;n<1000;n++) {
            const v=values[n%values.length];
            if (!Object.is(v,invoke(v))) throw 'lost primitive';
            const returned=once(n);
            if (returned.n!==n || 'detach' in returned) throw 'lost owner';
        }
        checkEval('passed', "passed");
    

;__ce.end(undefined);
