/*---
description: go-quickjs TestNewArrayBuffer
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(buf) => {
		"use strict";
		const out = [buf.byteLength];
		const view = new Uint8Array(buf);
		try { view[0] = 9; out.push("wrote " + view[0]) } catch (e) { out.push(e.name) }
		return out.join(" ");
	}
;
(b) => String(new Uint8Array(b)[0])
;
(b) => String(new Uint8Array(b)[0])
;
checkEval((b) => { const t = b.transfer(); new Uint8Array(t)[0] = 6; return [b.detached, new Uint8Array(t)[0]].join(" ") }, "(b) => { const t = b.transfer(); new Uint8Array(t)[0] = 6; return [b.detached, new Uint8Array(t)[0]].join(\" \") }");

;__ce.end(undefined);
