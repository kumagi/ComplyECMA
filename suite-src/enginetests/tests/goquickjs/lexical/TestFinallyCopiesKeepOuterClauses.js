/*---
description: go-quickjs TestFinallyCopiesKeepOuterClauses
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
	  function f(c) {
	    for (var i = 0; i < 1; i++) {
	      try { try { try {
	        if (c) continue;
	      } finally { log.push("f2"); if (c == 2) continue; }
	      } finally { log.push("f3"); }
	      } finally { log.push("f4"); try { log.push("f4i") } finally { log.push("f4f") } }
	    }
	    for (;;) {
	      try { try {
	        break;
	      } finally { log.push("g1"); if (c == 2) break; }
	      } finally { log.push("g2"); try { log.push("g2i") } finally { log.push("g2f") } }
	    }
	    try { try {
	      return log.join();
	    } finally { log.push("h1"); if (c == 2) return "h"; }
	    } finally { log.push("h2"); try { log.push("h2i") } finally { log.push("h2f") } }
	  }
	  checkEval(f(1) + " | " + log.join() + " | " + (log = [], f(2)) + " | " + log.join(), "f2,f3,f4,f4i,f4f,g1,g2,g2i,g2f | f2,f3,f4,f4i,f4f,g1,g2,g2i,g2f,h1,h2,h2i,h2f | h | f2,f3,f4,f4i,f4f,g1,g2,g2i,g2f,h1,h2,h2i,h2f");

;__ce.end(undefined);
