/*---
description: lumen bytecode::text::tests::mapped_arguments_and_proxy_reads_use_live_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function query(rows) {return /([a-z]+)/.exec(rows[0])[1];}
        checkEval(query(["before"]), "before");
    

;__ce.end(undefined);
