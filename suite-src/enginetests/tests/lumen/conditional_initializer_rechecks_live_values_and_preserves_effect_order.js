/*---
description: lumen conditional_initializer_rechecks_live_values_and_preserves_effect_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let log = '';
        function Pair(config, value) {
            this.first = value;
            this.second = value;
            if (config.extra !== null) this.last = config.extra;
        }
        function make(config, value) { return new Pair(config, value); }
        const config = {extra:null}, value = {};
        for (let i = 0; i < 500; i++) {
            const pair = make(config, value);
            if (pair.first !== value || pair.second !== value || 'last' in pair) throw 'warm';
        }
        config.extra = value;
        if (make(config, value).last !== value) throw 'changed';
        config.extra = null;
        if ('last' in make(config, value)) throw 'stale';
        const proxy = new Proxy(config, {get(o,k){ log += 'p'; return o[k]; }});
        make(proxy, value);
        Object.defineProperty(config, 'extra', {get(){ log += 'g'; return value; }});
        if (make(config, value).last !== value) throw 'accessor';
        Object.defineProperty(Pair.prototype, 'first', {set(v) {
            if (v !== value) throw 'owner';
            log += 's';
        }});
        make(config, value);
        let caught = false;
        try { make(null, value); } catch (err) { caught = err instanceof TypeError; }
        if (!caught) throw 'missing exception';
        checkEval(log, "pggsggs");
    

;__ce.end(undefined);
