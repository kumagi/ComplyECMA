// Basic REPL and script runner for modernc.org/quickjs.
//
// SPDX-FileCopyrightText: 2025 Ivan Krasilnikov
// SPDX-License-Identifier: MIT

//go:build ignore

package main

import (
	"bufio"
	"flag"
	"fmt"
	"os"
	"path/filepath"

	"modernc.org/quickjs"
)

func main() {
	moduleMode := flag.Bool("module", false, "execute input files as ES modules")
	flag.Parse()

	vm, err := quickjs.NewVM()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Failed to create VM: %v\n", err)
		os.Exit(1)
	}
	defer vm.Close()

	vm.StdAddHelpers() // print, console.log bindings

	evalFlags := quickjs.EvalGlobal
	vm.SetDefaultModuleLoader()

	if flag.NArg() > 0 {
		for _, filename := range flag.Args() {
			data, err := os.ReadFile(filename)
			if err != nil {
				fmt.Fprintf(os.Stderr, "Failed to read file %s: %v\n", filename, err)
				os.Exit(1)
			}

			// ComplyECMA: a script has no name here, so imports go by the current directory.
			os.Chdir(filepath.Dir(filename))
			// ComplyECMA: imported from a script, because evaluating a module directly
			// gives a promise whose rejection this API cannot see.
			if *moduleMode {
				abs, _ := filepath.Abs(filename)
				data = []byte(fmt.Sprintf("import(%q).then(undefined, function (e) { globalThis.__failed = String(e); })", abs))
			}
			_, err = vm.Eval(string(data), evalFlags)
			if err != nil {
				fmt.Fprintf(os.Stderr, "Uncaught exception: %v\n", err)
				os.Exit(1)
			}
			// ComplyECMA: promise jobs only run when asked to.
			if _, err = vm.ExecutePendingJobs(); err != nil {
				fmt.Fprintf(os.Stderr, "Uncaught exception: %v\n", err)
				os.Exit(1)
			}
			if *moduleMode {
				if e, _ := vm.Eval("globalThis.__failed", quickjs.EvalGlobal); e != nil {
					if s, ok := e.(string); ok {
						fmt.Fprintf(os.Stderr, "Uncaught exception: %s\n", s)
						os.Exit(1)
					}
				}
			}
		}
	} else {
		scanner := bufio.NewScanner(os.Stdin)
		for {
			fmt.Print("> ")
			if !scanner.Scan() {
				break
			}

			result, err := vm.Eval(scanner.Text(), quickjs.EvalGlobal)
			if err != nil {
				fmt.Fprintf(os.Stderr, "Uncaught exception: %v\n", err)
			} else if _, isUndefined := result.(quickjs.Undefined); !isUndefined {
				fmt.Println(result)
			}
		}

		if err := scanner.Err(); err != nil {
			fmt.Fprintf(os.Stderr, "Error reading input: %v\n", err)
			os.Exit(1)
		}
	}
}
