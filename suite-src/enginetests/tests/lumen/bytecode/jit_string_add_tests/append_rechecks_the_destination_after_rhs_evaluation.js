/*---
description: lumen bytecode::jit_string_add_tests::append_rechecks_the_destination_after_rhs_evaluation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            globalThis.text=""; var snapshot, events=[];
            function extend(suffix) { text += suffix(); }
            function chunk() { return "ñ"; }
            for (var i=0;i<250;i++) extend(chunk);
            snapshot=text;
            extend(function(){text="replacement";return "!"});
            if (text!==snapshot+"!") throw "lost left value";
            for (var i=0;i<250;i++) extend(chunk);
            snapshot=text;
            extend(function() {
                Object.defineProperty(globalThis, "text", {
                    get(){return "different";},
                    set(v){events.push(v);}
                });
                return "?";
            });
            if (events.length!==1 || events[0]!==snapshot+"?") throw "setter";
            checkEval("ok", "ok");
        

;__ce.end(undefined);
