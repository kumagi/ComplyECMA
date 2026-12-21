/*---
description: lumen escaping_arrows_share_live_binding_per_call
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        function make() {
            const original = arguments;
            return {
                read: () => () => arguments,
                write: value => { arguments = value; },
                original: original
            };
        }
        for (let i = 0; i < 300; i++) {
            const a = make(i), b = make(i + 1);
            assert(a.read()() === a.original);
            assert(a.read()()[0] === i && b.read()()[0] === i + 1);
            const replacement = [42];
            a.write(replacement);
            assert(a.read()() === replacement && b.read()() === b.original);
        }
        
checkEval('passed', "passed");

;__ce.end(undefined);
