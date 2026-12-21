/*---
description: lumen outer_name_reads_follow_shadowing_reallocation_and_receiver_changes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const make = Function(`
            var value = 1, fn = function(){'use strict'; return this === undefined;};
            function inner() {
                eval("var local=3");
                return [
                    function read(n) { return [value, fn(), n]; },
                    function set(x) { value=x; }
                ];
            }
            return inner();
        `);
        const a=make(), b=make(), out=[];
        for(let i=0;i<600;i++) {
            a[1](i);
            const x=a[0](7), y=b[0](9);
            if(x[0]!==i || !x[1] || x[2]!==7 || y[0]!==1 || !y[1]) throw 'stale';
        }
        for(const x of [a, 'owned', 1n, null, Symbol('key'), false, undefined]) {
            b[1](x);
            out.push(b[0](1)[0]===x);
        }
        const change=Function(`
            var outer=11;
            return function() {
                function read() {return outer;}
                for(let i=0; i<400; i++) if(read()!==11) throw 'before';
                eval("var outer=37");
                return read();
            }
        `)();
        out.push(change());
        checkEval(out.join('|'), "true|true|true|true|true|true|true|37");
    

;__ce.end(undefined);
