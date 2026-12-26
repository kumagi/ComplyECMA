# SPDX-FileCopyrightText: 2025 Ivan Krasilnikov
# SPDX-License-Identifier: MIT

ARG BASE=jsz-clang
FROM $BASE

WORKDIR /src
ARG REPO=https://github.com/solarbrowser/quanta.git
RUN git clone --depth=1 "$REPO" .

ARG REV=main
RUN git fetch --depth=1 origin "$REV" && git checkout FETCH_HEAD && git rev-parse HEAD
RUN git submodule update --init --recursive

RUN sed -i '1i #include <climits>' include/quanta/core/runtime/Value.h
RUN QUANTA_ARCH_FLAGS="-march=x86-64-v2" bash ./build.sh || (tail -n 1000 build/*.log; exit 1)

COPY build/dist.py ./
RUN ./dist.py /dist/quanta --binary=/src/build/bin/quanta
