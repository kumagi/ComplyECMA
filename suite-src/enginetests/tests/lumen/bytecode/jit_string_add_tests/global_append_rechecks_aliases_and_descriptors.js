/*---
description: lumen bytecode::jit_string_add_tests::global_append_rechecks_aliases_and_descriptors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            globalThis.text = ""; var saved = [], seen = [], calls = 0;
            function append(x) { text += x; }
            function check(b) { if (!b) throw Error("bad append"); }
            for (var i=0;i<250;i++) {
                if (i%25===0) saved.push(text);
                append("abc");
            }
            for (var j=0;j<saved.length;j++) check(saved[j]==="abc".repeat(25*j));
            append(text);
            check(text==="abc".repeat(500));
            append("\ud83d");
            append("\udcbb");
            check(text.slice(-2)==="💻" && text.length===1502);
            var old=text;
            append({toString(){text="replaced";return "!"}});
            check(text===old+"!");
            try {append({valueOf(){throw 17}});throw Error("expected throw")} catch(e){check(e===17)}
            check(text===old+"!");
            Object.defineProperty(globalThis,"text",{configurable:true,get(){calls++;return "x"},set(v){seen.push(v)}});
            append("y");
            check(calls===1 && seen.join("")==="xy");
            Object.defineProperty(globalThis,"text",{configurable:true,value:"readonly",writable:false});
            append("z");
            check(text==="readonly");
            Object.defineProperty(globalThis,"text",{configurable:true,value:"",writable:true});
            for(var t=0;t<150;t++) append("b");
            check(text==="b".repeat(150));
            checkEval("ok", "ok");
        

;__ce.end(undefined);
