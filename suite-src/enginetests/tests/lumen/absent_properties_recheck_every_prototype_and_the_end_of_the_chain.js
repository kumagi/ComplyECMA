/*---
description: lumen absent_properties_recheck_every_prototype_and_the_end_of_the_chain
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function read(o) { return o.optional; }
        function nested(holder) { return holder.current.optional; }
        function invoke(o) { return o.optional(); }
        let log=[], hits=0;
        for(let depth=1;depth<=5;depth++){
            let last=Object.create(null), o=last;
            for(let j=1;j<depth;j++) o=Object.create(o);
            let holder={current:o};
            for(let i=0;i<100;i++){
                if(read(o)!==undefined || nested(holder)!==undefined) throw Error('early hit');
                try { invoke(o) } catch(e){ if(!(e instanceof TypeError)) throw e }
            }
            Object.setPrototypeOf(last,{optional(){return this===o}});
            log.push(invoke(o),read(o)===nested(holder));
            Object.setPrototypeOf(last,null);
            log.push(read(o)===undefined);
            Object.defineProperty(last,'optional',{configurable:true,get(){
                hits++; if(this!==o) throw Error('receiver'); return 20+depth;
            }});
            log.push(nested(holder),read(o));
            delete last.optional;
            log.push(read(o)===undefined);
            Object.setPrototypeOf(o,new Proxy({}, {get(t,k){hits++;throw k}}));
            try {read(o)} catch(e){log.push(e)}
            Object.defineProperty(o,'optional',{value:9});
            log.push(read(o));
        }
        function index(o){return o[0]}
        for(let i=0;i<100;i++) index({});
        log.push(index([37]),index(new String('ok')),hits);
        checkEval(log.join(','), "true,true,true,21,21,true,optional,9,true,true,true,22,22,true,optional,9,true,true,true,23,23,true,optional,9,true,true,true,24,24,true,optional,9,true,true,true,25,25,true,optional,9,37,o,15");
        

;__ce.end(undefined);
