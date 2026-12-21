/*---
description: lumen bytecode::text::tests::changed_strings_and_fold_boundaries
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function query(s){
            var text=s.replace(/([xyz])/g,"+$&");
            var h=0;
            for(var n=0;n<text.length;n++) h=(h*5+text.charCodeAt(n)*3+9)|0;
            return h;
        }
        checkEval(query("abc"), "9321");
    

;__ce.end(undefined);
