/*---
description: lumen bytecode::array_destructure::tests::interpreted_lexical_pairs_respect_custom_close_and_default_side_effects
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const [a,b] = [1,2];
            const source = [undefined,3];
            const [x = (source[1] = 4), y] = source;
            const proto = Object.getPrototypeOf([].values());
            let closes = 0;
            proto.return = function() { closes++; return {}; };
            const [c,d] = [5,6];
            if (a+b !== 3 || x !== 4 || y !== 4 || c+d !== 11 || closes !== 1) throw "pair";
            checkEval("passed", "passed");
        

;__ce.end(undefined);
