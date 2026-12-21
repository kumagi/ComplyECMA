/*---
description: lumen bytecode::text::tests::frame_indices_are_scoped_to_their_value_kind
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function query(s, a, b) {
            var r = /(.)/, m = r.exec(s), list = [];
            if (r === m || m === list || list === r || m === r.exec(s)) return false;
            if (a === b) return m[1] === s;
            return false;
        }
        checkEval(query("x", 1, 1), "true");
        

;__ce.end(undefined);
