/*---
description: lumen tests::sort_stops_on_throw_without_writing_back_the_snapshot
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const marker = {};
            for (const a of [[5, 4, 3, 2, 1], new Int32Array([5, 4, 3, 2, 1])]) {
                let calls = 0;
                try {
                    a.sort((x, y) => {
                        if (++calls === 4) throw marker;
                        return x - y;
                    });
                    throw "missing exception";
                } catch (e) {
                    if (e !== marker || calls !== 4 || a.join('') !== '54321') throw "bad sort";
                }
            }
            checkEval("ok", "ok");
        

;__ce.end(undefined);
