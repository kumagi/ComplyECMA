/*---
description: lumen fresh_nested_layouts_follow_live_values_and_reentrant_getters
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let callbacks = [], reads = 0, calls = 0;
        globalThis.dispatch = function(x) {
            'use strict';
            if (this !== undefined) throw 'receiver';
            calls++;
            return x;
        };
        function factory(value) {
            return function middle(offset) {
                function read() { return [dispatch(value), offset]; }
                return [read, x => { value = x; }];
            };
        }
        for (let i = 0; i < 32; i++) callbacks.push(factory(i)(i + 1));
        const original = dispatch;
        let sum = 0;
        function drive() {
            for (let i = 0; i < 512; i++) {
                const [read, set] = callbacks[i % 32];
                set({i});
                const pair = read();
                sum += pair[0].i + pair[1];
                if (i % 71 === 0) $262.gc();
            }
        }
        drive();
        Object.defineProperty(globalThis, 'dispatch', {
            configurable: true,
            get() {
                reads++;
                callbacks[reads % 32][1]({i: -reads});
                return original;
            }
        });
        drive();
        delete globalThis.dispatch;
        let missing = false;
        try { callbacks[0][0](); } catch (e) { missing = e instanceof ReferenceError; }
        checkEval([sum, reads, calls, missing].join(','), "278528,512,1024,true");
        

;__ce.end(undefined);
