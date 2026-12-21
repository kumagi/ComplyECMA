// goja-run — minimal file runner for the goja JS engine (no upstream CLI).
// Usage: goja-run <file.js>   (exit 1 + error on stderr when the script throws)
//
// It also exposes the parts of test262's $262 host object that goja's Go API
// can express: evalScript (a real global script, not eval) and
// detachArrayBuffer. Realms and agents have no equivalent across goja runtimes.
package main

import (
	"fmt"
	"os"
	"strings"

	"github.com/dop251/goja"
)

func printer(call goja.FunctionCall) goja.Value {
	parts := make([]string, len(call.Arguments))
	for i, v := range call.Arguments {
		parts[i] = v.String()
	}
	fmt.Println(strings.Join(parts, " "))
	return goja.Undefined()
}

func host(vm *goja.Runtime) *goja.Object {
	h := vm.NewObject()
	h.Set("evalScript", func(call goja.FunctionCall) goja.Value {
		prg, err := goja.Compile("evalScript", call.Argument(0).String(), false)
		if err != nil {
			panic(vm.NewGoError(err))
		}
		v, err := vm.RunProgram(prg)
		if err != nil {
			if ex, ok := err.(*goja.Exception); ok {
				panic(ex.Value())
			}
			panic(vm.NewGoError(err))
		}
		return v
	})
	h.Set("detachArrayBuffer", func(call goja.FunctionCall) goja.Value {
		if b, ok := call.Argument(0).Export().(goja.ArrayBuffer); ok {
			b.Detach()
			return goja.Null()
		}
		panic(vm.NewTypeError("not an ArrayBuffer"))
	})
	return h
}

func main() {
	if len(os.Args) < 2 {
		fmt.Fprintln(os.Stderr, "usage: goja-run <file.js>")
		os.Exit(2)
	}
	src, err := os.ReadFile(os.Args[1])
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(2)
	}
	vm := goja.New()
	vm.Set("print", printer)
	vm.GlobalObject().DefineDataProperty("$262", host(vm), goja.FLAG_TRUE, goja.FLAG_TRUE, goja.FLAG_FALSE)
	prg, err := goja.Compile(os.Args[1], string(src), false)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	if _, err := vm.RunProgram(prg); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}
