/*---
description: lumen bytecode::activation::tests::object_parameters_keep_positional_arguments_and_outer_defaults
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function mixed(first, {x, y: alias = fallback}, last, { z = 5 }) {
                return () => [first, x, alias, last, z].join();
            }
            function maker(value) {
                return function read({field = value}) { return field; };
            }
            function shadowed({x = fallback}) { var fallback = 1; return x; }
            function later({x = next}, next) { return x; }
            function shadowMaker(outer) {
                return function inner({a = outer}) { var outer = 55; return a; };
            }
            let fallback = 10, events = "";
            const a = {get x(){ events += "x"; return 2; },
                       get y(){ events += "y"; return undefined; }};
            const b = {get z(){ events += "z"; return 0; }};
            for (let i=0; i<50; i++) {
                events = "";
                fallback = i;
                const result = mixed(1, a, 4, b);
                if (events !== "xyz" || result() !== "1,2," + i + ",4,0") throw "order";
                if (mixed(1,{x:2,y:null},4,{})() !== "1,2,,4,5") throw "default";
                if (maker(i)({}) !== i || shadowMaker(i)({}) !== i || shadowed({}) !== i) throw "scope";
                let tdz = false;
                try { later({}, 7); } catch(e) { tdz = e instanceof ReferenceError; }
                if (!tdz) throw "tdz";
            }
            events = "";
            try { mixed(1, null, 4, b); throw "null"; }
            catch(e) { if (!(e instanceof TypeError) || events !== "") throw e; }
            checkEval("passed", "passed");
        

;__ce.end(undefined);
