/*---
description: lumen char_at_retains_units_and_rechecks_the_method_and_operands
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function read(s, i) { return s.charAt(i); }
        function codes(s, i) { return [s.charCodeAt(i), s.codePointAt(i)]; }
        const original = String.prototype.charAt;
        const all = Array.from({length:128}, (_,i) => String.fromCharCode(i)).join('');
        const kept = [];
        for(let i=0;i<1024;i++) {
            const n = i & 127, ch = read(all, n + 0.75);
            if(ch !== String.fromCharCode(n)) throw 'unit';
            const pair = codes(all,n);
            if(pair[0] !== n || pair[1] !== n) throw 'numeric';
            kept.push(ch);
            let copy = ch; copy += '!';
            if(ch !== read(all,n)) throw 'mutated';
        }
        $262.gc();
        if(kept.join('') !== all.repeat(8)) throw 'retention';
        if(read('x', -0.5) !== 'x' || read('x', NaN) !== 'x') throw 'zero';
        for(const i of [-1, 1, Infinity, -Infinity, 1e30])
            if(read('x', i) !== '') throw 'bounds';
        if(read('λ💡',1) !== '\uD83D' || read('λ💡',2) !== '\uDCA1') throw 'unicode';
        let calls=0;
        if(read('xy', {valueOf(){calls++; return 1}}) !== 'y' || calls !== 1) throw 'coercion';
        String.prototype.charAt = function(i) { return i + 100; };
        if(read(all, 12) !== 112) throw 'override';
        String.prototype.charAt = original;
        if(read(all, 65) !== 'A') throw 'restore';
        checkEval('passed', "passed");
    

;__ce.end(undefined);
