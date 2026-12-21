/*---
description: lumen tests::gc_traces_proxy_targets_and_handlers_and_reclaims_cycles
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function get(target, key) { return target[key] + this.offset; }
        function build() {
            const target = {}, handler = {}, both = {};
            target.proxy = new Proxy(target, {});
            handler.proxy = new Proxy({}, handler);
            both.proxy = new Proxy(both, both);
            return new Proxy({ n: 40 }, { get, offset: 2 });
        }
        let retained = build();
        'ready'
;
let answer = retained.n; retained = null; checkEval(answer, "42");

;__ce.end(undefined);
