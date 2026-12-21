/*---
description: lumen local_replacement_preserves_packed_tags_and_final_owners
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function move(o, arg, take, n) {
            var x, y;
            if (take) x = o.field;
            y = x;
            x = arg;
            for (var i=0; i<n; i++) {
                var next = {saved:x};
                x = next.saved;
                arg = o.field;
            }
            return [y, x, arg, next];
        }
        const sym=Symbol("s"), obj={n:9}, o={field:0};
        const values=[0, -0, NaN, Infinity, -Infinity, undefined, null,
                      false, true, 33n, "xy", sym, obj];
        const out=[];
        for (let j=0; j<1000; j++) {
            const v=values[j%values.length];
            o.field=v;
            const arg=values[(j+1)%values.length];
            const a=move(o,arg,j%3,2);
            if (!Object.is(a[0],j%3?v:undefined) || !Object.is(a[1],arg) ||
                !Object.is(a[2],v) || !Object.is(a[3].saved,arg)) out.push(j);
        }
        checkEval(out.join(","), "");
        

;__ce.end(undefined);
