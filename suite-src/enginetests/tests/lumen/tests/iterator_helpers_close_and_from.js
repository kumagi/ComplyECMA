/*---
description: lumen tests::iterator_helpers_close_and_from
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var closed = false;
            var iter = { next(){ return {done:false, value:1}; }, return(){ closed=true; return {}; } };
            try { Iterator.from(iter).forEach(()=>{ throw 0; }); } catch(e) {}
            closed
;

            var closed=false;
            var iter={ next(){return{done:false,value:1};}, return(){closed=true;return{};} };
            try { Iterator.from(iter).every(5); } catch(e) {}
            checkEval(closed, "true");
        

            var i=0;
            var bare={ next(){ return i<3?{done:false,value:++i}:{done:true}; } };
            checkEval(Iterator.from(bare).map(x=>x*2).toArray().join(','), "2,4,6");
        
checkEval(Iterator.from('abc').toArray().join('-'), "a-b-c");
checkEval([1,2].values().flatMap(x=>[x,x].values()).toArray().join(','), "1,1,2,2");

;__ce.end(undefined);
