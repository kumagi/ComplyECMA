# SPDX-FileCopyrightText: 2026 Ivan Krasilnikov
# SPDX-License-Identifier: MIT

ARG BASE=jsz-gcc
FROM $BASE

WORKDIR /src
ARG REPO=https://github.com/syoyo/lightjs.git
RUN git clone --depth=1 "$REPO" .

ARG REV=main
RUN git fetch --depth=1 origin "$REV" && git checkout FETCH_HEAD && git rev-parse HEAD

# ComplyECMA: running a file prints a banner, and an uncaught exception goes unreported with status 0.
RUN python3 -c "p='src/repl.cc'; s=open(p).read(); a='      // File mode: exit after execution\n'; assert s.count(a)==1; \
s=s.replace(a,'      EventLoopContext::instance().getLoop().run();\n      if (interpreter.hasError()) {\n        std::cerr << \"Uncaught exception: \" << interpreter.getError().toString() << std::endl;\n        return 1;\n      }\n'+a); \
s='#include \"event_loop.h\"\n'+s; s=s.replace('  std::cout << \"LightJS REPL v1.0.0','  if (argc < 2) std::cout << \"LightJS REPL v1.0.0').replace('  std::cout << \"Type \'.help\'','  if (argc < 2) std::cout << \"Type \'.help\''); open(p,'w').write(s)"

RUN cmake -S . -G Ninja -B build && \
    cmake --build build --target lightjs_repl

COPY build/dist.py ./
RUN ./dist.py /dist/syoyo --binary=/src/build/lightjs
