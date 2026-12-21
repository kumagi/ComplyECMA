/*---
description: lumen jit::kernels::graph::tests::revisiting_a_mutated_graph_reads_the_live_endpoints
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var mode={forward:1};
        function Node(x){this.data=x}
        function Edge(a,b){this.left=a;this.right=b;this.dir=1}
        Edge.prototype.src=function(){return this.dir==mode.forward?this.left:this.right};
        Edge.prototype.dst=function(){return this.dir==mode.forward?this.right:this.left};
        Edge.prototype.applyValue=function(){this.dst().data=this.src().data};
        function List(){this.items=new Array()}
        List.prototype.count=function(){return this.items.length};
        List.prototype.get=function(i){return this.items[i]};
        List.prototype.walk=function(){
            for(var i=0;i<this.count();i++){var edge=this.get(i);edge.applyValue()}
        };
        function compute(n){
            var a=new Node(0),b=new Node(0),c=new Node(0),d=new Node(0);
            var first=new Edge(a,b), second=new Edge(b,c), list=new List();
            list.items.push(first); list.items.push(second);
            list.items.push(new Edge(c,c));list.items.push(new Edge(d,d));list.items.push(new Edge(a,a));
            for(var j=0;j<n;j++){
                a.data=j;
                list.walk();
                if(j==3)second.right=d;
            }
            return c.data*100+d.data;
        }
        for(var warm=0;warm<150;warm++)compute(8);
;
checkEval(mode.forward=0, "0");

;__ce.end(undefined);
