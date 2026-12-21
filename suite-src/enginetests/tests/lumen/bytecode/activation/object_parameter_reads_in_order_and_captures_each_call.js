/*---
description: lumen bytecode::activation::tests::object_parameter_reads_in_order_and_captures_each_call
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const make = ({a: x, b}) => () => x++ + b;
            let order = "";
            const obj = { get a() { order += "a"; return 10; },
                          get b() { order += "b"; return 5; } };
            const one = make(obj), two = make(obj);
            let caught = false;
            try { make(null); } catch(e) { caught = e instanceof TypeError; }
            checkEval([order, one(), two(), one(), caught].join(), "abab,15,15,16,true");
        

;__ce.end(undefined);
