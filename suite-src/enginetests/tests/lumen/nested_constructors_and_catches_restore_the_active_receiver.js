/*---
description: lumen nested_constructors_and_catches_restore_the_active_receiver
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Box(x) { this.x=x; if (x%19===0) throw this; }
        function plain() { 'use strict'; return this; }
        function inner(n) {
            'use strict';
            try {
                const box = new Box(n);
                if (plain()!==undefined || box.x!==n) throw 'lost frame';
                if (n%7===0) throw this;
                return this;
            } catch(e) {
                if (e===this) throw e;
                if (e.x!==n) throw 'bad catch';
                return this;
            }
        }
        function outer(other,n) {
            const self=this;
            try {
                if (other.inner(n)!==other) throw 'bad result';
                if (this!==self) throw 'bad receiver';
            } catch(e) {
                if (e!==other || this!==self) throw 'bad unwind';
            }
            return this;
        }
        const a={outer}, b={inner};
        for(let n=0;n<1500;n++) if(a.outer(b,n)!==a) throw 'bad caller';
        checkEval('passed', "passed");
    

;__ce.end(undefined);
