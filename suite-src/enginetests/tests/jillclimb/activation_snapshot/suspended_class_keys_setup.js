/*---
description: jillclimb activation_snapshot::suspended_class_keys_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const token = Symbol('');
        function* make(state) {
            try {
                class Inner {
                    [(state.read = () => Inner, token)] = class { static seen = this.name };
                    static before = (state.trace += 'A');
                    static [yield 'method']() {}
                    static [yield 'field'] = (state.trace += 'B');
                    [(state.trace += 'K', 'last')]() {}
                    static { state.trace += 'C' }
                }
            } catch (e) { state.trace += e.name }
        }
        function collision(state) {
            return { toString() { state.trace += 'P'; return 'prototype' } };
        }
        function uninitialized(state) {
            try { state.read(); return false }
            catch (e) { return e instanceof ReferenceError }
        }
        const early = {trace: ''}, late = {trace: ''};
        const a = make(early), b = make(late);
        checkEval(a.next().value === 'method' && b.next().value === 'method', "true");
        

;__ce.end(undefined);
