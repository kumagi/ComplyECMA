// ComplyECMA harvest hook, added to a COPY of go-quickjs by harvest_embedded.sh.
// Its regression tests keep their JavaScript inside Go code. Running them with
// CE_RECORD=<file> writes down every script a test evaluates, and what came out.
package quickjs

import (
	"encoding/json"
	"fmt"
	"os"
	"runtime"
	"strings"
	"sync"
)

var ceMu sync.Mutex
var ceOut *os.File

func ceRecord(r *Runtime, src string, v Value, err error) {
	path := os.Getenv("CE_RECORD")
	if path == "" {
		return
	}
	test, file := "", ""
	pc := make([]uintptr, 60)
	frames := runtime.CallersFrames(pc[:runtime.Callers(2, pc)])
	for {
		f, more := frames.Next()
		if strings.HasSuffix(f.File, "_test.go") {
			name := f.Function[strings.LastIndex(f.Function, "/")+1:]
			if i := strings.Index(name, ".Test"); i >= 0 {
				test, file = strings.SplitN(name[i+1:], ".", 2)[0], f.File[strings.LastIndex(f.File, "/")+1:]
			}
		}
		if !more {
			break
		}
	}
	if test == "" {
		return
	}
	rec := map[string]any{"rt": fmt.Sprintf("%p", r), "test": test, "file": file, "src": src}
	if err != nil {
		rec["err"] = err.Error()
	} else {
		rec["out"] = v.String()
	}
	b, _ := json.Marshal(rec)
	ceMu.Lock()
	defer ceMu.Unlock()
	if ceOut == nil {
		ceOut, _ = os.OpenFile(path, os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0o644)
	}
	ceOut.Write(append(b, '\n'))
}
