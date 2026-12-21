/*---
description: lumen tests::super_calls_in_arrows_capture_the_method_receiver
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            class Parent { receiver() { return this; } }
            class Child extends Parent {
                read() { return () => super.receiver(); }
            }
            for (let i = 0; i < 32; ++i) {
                const child = new Child();
                const read = child.read();
                if (read() !== child) throw "lost receiver";
            }
            checkEval("ok", "ok");
        

;__ce.end(undefined);
