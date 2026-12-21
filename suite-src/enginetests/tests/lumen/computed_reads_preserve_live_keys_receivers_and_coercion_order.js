/*---
description: lumen computed_reads_preserve_live_keys_receivers_and_coercion_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function local(o, k) { return o[k]; }
        function nested(box, k) { return box.value[k]; }
        function invoke(o, k) { return o[k](); }
        const proto = { left: 1, right: 2, read() { return this.id; } };
        const node = Object.create(proto), box = {value: node};
        node.id = 7;
        for (let i = 0; i < 400; i++) {
            const key = (i & 1 ? 'left!' : 'right!').slice(0, -1);
            const expected = i & 1 ? 1 : 2;
            if (local(node, key) !== expected || nested(box, key) !== expected ||
                invoke(node, 'read') !== 7 || local(node, 'missing') !== undefined)
                throw new Error('computed key or receiver');
        }
        let hits = 0;
        Object.defineProperty(proto, 'left', {get() {
            hits++;
            this.right = 8;
            return this.id;
        }});
        if (nested(box, 'left') !== 7 || local(node, 'right') !== 8 || hits !== 1)
            throw new Error('getter');
        const proxy = new Proxy({}, {get(t, k, r) { hits++; return r === node && k === 'x'; }});
        Object.setPrototypeOf(node, proxy);
        if (!local(node, 'x') || hits !== 2) throw new Error('proxy');
        const marker = {id: 42};
        const throwing = {get field() { throw marker; }};
        box.value = throwing;
        for (const read of [() => nested(box, 'field'), () => local(throwing, 'field')]) {
            try { read(); throw new Error('missing getter throw'); }
            catch (e) { if (e !== marker || e.id !== 42) throw e; }
        }
        const sym = Symbol();
        node[sym] = 9;
        const key = {[Symbol.toPrimitive]() { hits++; return sym; }};
        if (local(node, key) !== 9 || hits !== 3) throw new Error('symbol');
        try { local(null, key); throw new Error('missing throw'); }
        catch (e) { if (!(e instanceof TypeError) || hits !== 3) throw e; }
        if (local(['a'], '0') !== 'a' || local(new String('abc'), 'length') !== 3 ||
            local(new Uint8Array([4]), '0') !== 4) throw new Error('exotic');
        checkEval(true, "true");
    

;__ce.end(undefined);
