/*---
description: lumen tests::sort_rechecks_typed_array_indices_when_deleting_holes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const buffer = new ArrayBuffer(2, {maxByteLength: 3});
            const view = new Uint8Array(buffer);
            view.set([7, 5]);
            Object.defineProperty(view, "length", {value: 3});
            let error;
            try {
                Array.prototype.sort.call(view, (a, b) => {
                    buffer.resize(3);
                    return a - b;
                });
            } catch (e) { error = e.name; }
            checkEval([error, view[0], view[1], view[2]].join(','), "TypeError,5,7,0");
        

;__ce.end(undefined);
