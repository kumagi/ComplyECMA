/*---
description: go-quickjs TestUint8ArrayBase64RoundTrip
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var all = new Uint8Array(256);
		for (var i = 0; i < 256; i++) all[i] = i;
		var viaBase64 = Uint8Array.fromBase64(all.toBase64());
		var viaURL = Uint8Array.fromBase64(all.toBase64({alphabet: "base64url"}),
		                                   {alphabet: "base64url"});
		var viaHex = Uint8Array.fromHex(all.toHex());
		checkEval([viaBase64, viaURL, viaHex].every(
		    out => out.length === 256 && all.every((b, i) => out[i] === b)), "true");
	

;__ce.end(undefined);
