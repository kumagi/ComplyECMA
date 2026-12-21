/*---
description: lumen jit::kernels::graph::tests::traced_list_walk_rebuilds_nodes_and_guards_its_entry
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var seed=7;
        function Link(next, weight){this.next=next; this.weight=weight}
        Link.prototype.advance=function(acc){
            acc.total=acc.total+this.weight;
            return this.next
        };
        function Walk(head){this.head=head;this.total=0}
        Walk.prototype.visit=function(){
            while(this.head!=null){this.head=this.head.advance(this)}
        };
        function compute(){
            var a=new Link(null,seed),b=new Link(a,3),w=new Walk(b);
            w.visit();
            return w.total
        }
        for(var warm=0;warm<12;warm++)compute();
;
checkEval(seed=11, "11");
checkEval(compute(), "14");
checkEval(seed=7, "7");
Link.prototype.advance=function(acc){acc.total++;return this.next}
;
checkEval(compute(), "2");

;__ce.end(undefined);
