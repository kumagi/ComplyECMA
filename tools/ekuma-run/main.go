// ekuma-run is a minimal command line for Ekuma, which is a library: it runs one script file
// with print() and gc(). memory/measure.py uses it; test262 runs through Ekuma's own runner.
package main

import (
	"context"
	"fmt"
	"os"
	"runtime"

	"github.com/hajimehoshi/ekuma"
	_ "github.com/hajimehoshi/ekuma/intl"
)

func main() {
	if err := run(); err != nil {
		fmt.Println("Uncaught", err)
		os.Exit(1)
	}
}

func run() error {
	src, err := os.ReadFile(os.Args[1])
	if err != nil {
		return err
	}
	ctx := context.Background()
	vm, err := ekuma.NewVM(nil)
	if err != nil {
		return err
	}
	print := vm.FuncOf("print", func(_ context.Context, _ ekuma.Value, args []ekuma.Value) (any, error) {
		for i, v := range args {
			if i > 0 {
				fmt.Print(" ")
			}
			fmt.Print(v.String())
		}
		fmt.Println()
		return nil, nil
	})
	gc := vm.FuncOf("gc", func(context.Context, ekuma.Value, []ekuma.Value) (any, error) {
		runtime.GC()
		return nil, nil
	})
	if err := vm.Global().Set(ctx, "print", print); err != nil {
		return err
	}
	if err := vm.Global().Set(ctx, "gc", gc); err != nil {
		return err
	}
	s, err := vm.ParseScript(ctx, os.Args[1], string(src))
	if err != nil {
		return err
	}
	_, err = s.Evaluate(ctx)
	return err
}
