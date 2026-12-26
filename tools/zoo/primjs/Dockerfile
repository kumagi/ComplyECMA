# SPDX-FileCopyrightText: 2025 Ivan Krasilnikov
# SPDX-License-Identifier: MIT

ARG BASE=jsz-clang
FROM $BASE

WORKDIR /src
ARG REPO=https://github.com/lynx-family/primjs.git
RUN git clone --depth=1 "$REPO" .

ARG REV=develop
RUN git fetch --depth=1 origin "$REV" && git checkout FETCH_HEAD && git rev-parse HEAD

# DISABLE_GC=y: disables tracing GC
ARG DISABLE_GC=n
# DIST262=y: package run-test262 binary as primjs_262
ARG DIST262=y

# Fix: logging.cc:(.text._ZN6primjs7general7logging10LogMessageD2Ev+0x64): undefined reference to `primjs::general::logging::Log(primjs::general::logging::LogMessage*)'
RUN sed -i '/^set(quickjs_sources/a     ${CMAKE_CURRENT_SOURCE_DIR}/src/basic/log/primjs_logging.cc' CMakeLists.txt

RUN sed -i 's/ -Os / -O3 /' CMakeLists.txt

# Fix current upstream build breakages with newer Clang/libc++ headers.
RUN sed -i '/sys.time.h/a #include <cstring>' src/gc/thread_pool.cc
RUN sed -i '/#include <fstream>/a #include <functional>' src/gc/cartesian_tree.h
RUN sed -i 's/size_t allocatedSize = AllocatedMemory();/size_t allocatedSize = this->AllocatedMemory();/' src/gc/ros_allocator.h

RUN sed -i '/target_link_libraries(\(qjs\|run-test262\) primjs_static)/d' CMakeLists.txt

# ComplyECMA: the qjs shell only runs scripts; --module runs its file as a module.
RUN python3 -c "p='testing/quickjs/compiler/qjs.cc'; s=open(p).read(); \
t=open('testing/quickjs/run-test262.cc').read(); t=t[t.index('static LEPUSModuleDef *js_module_loader_test('):t.index('int is_line_sep(')]; s=s.replace('static int eval_file(','static bool run_module = false;\n'+t+'static int eval_file(',1); \
s=s.replace('eval_flags = LEPUS_EVAL_TYPE_GLOBAL;','eval_flags = run_module ? LEPUS_EVAL_TYPE_MODULE : LEPUS_EVAL_TYPE_GLOBAL;',1); \
s=s.replace('    if (!strcmp(argv[i], \"-d\")) {','    if (!strcmp(argv[i], \"--module\")) {\n      run_module = true;\n    } else if (!strcmp(argv[i], \"-d\")) {',1); \
s=s.replace('    if (eval_file(ctx, filename','    LEPUS_SetModuleLoaderFunc(rt, NULL, js_module_loader_test, NULL);\n    if (eval_file(ctx, filename',1); \
assert s.count('run_module') == 3, s.count('run_module'); open(p,'w').write(s)"

RUN args="-DENABLE_UNITTESTS=ON"; \
    if [ "${DISABLE_GC}" != "y" ]; then \
      args="$args -DENABLE_LEPUSNG=ON -DENABLE_PRIMJS_SNAPSHOT=ON -DENABLE_COMPATIBLE_MM=ON -DCMAKE_C_FLAGS=-DENABLE_TRACING_GC -DCMAKE_CXX_FLAGS=-DENABLE_TRACING_GC"; \
      args="$args -DPLATFORM_ABI=$(uname -m | sed 's/^aarch64$/arm64/; s/^arm64$/arm64/; s/^x86_64$/x86_64/')"; \
    fi; \
    if [ "$DIST262" = y ]; then \
      args="$args -DCMAKE_EXE_LINKER_FLAGS=-Wl,--allow-multiple-definition"; \
      cmake -B build -G Ninja $args && \
      ninja -C build qjs run-test262; \
    else \
      cmake -B build -G Ninja $args && \
      ninja -C build qjs; \
    fi;

COPY build/dist.py ./
RUN ./dist.py /dist/primjs --binary=/src/build/qjs

RUN if [ "$DIST262" = y ]; then ./dist.py /dist/primjs_262 --binary=/src/build/run-test262 --no-test; fi
