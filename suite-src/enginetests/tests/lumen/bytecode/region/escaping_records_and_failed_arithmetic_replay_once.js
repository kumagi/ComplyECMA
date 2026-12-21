/*---
description: lumen bytecode::region::tests::escaping_records_and_failed_arithmetic_replay_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var calls=0, escaped=null;
        function Entry(value,next){this.value=value;this.next=next}
        function wrap(x){++calls;return new Entry(x,null)}
        function read(node){
            if(node.value===0)escaped=node;
            return node.value+1;
        }
        function calc(x){return read(wrap(x))}
        for(var j=1;j<50;j++)calc(j);
        [calls,calc(0),escaped.value,calls].join("/")
;

        escaped=null;
        var big=calc(268435456);
        var sets=0;
        Object.defineProperty(Entry.prototype,"value",{set:function(x){++sets},get:function(){return 12}});
        checkEval([big,calc(1),sets,calls].join("/"), "268435457/13/1/52");
    

;__ce.end(undefined);
