# SPDX-FileCopyrightText: 2025 Ivan Krasilnikov
# SPDX-License-Identifier: MIT

# Requires clang, gcc unsupported
ARG BASE=jsz-clang
FROM $BASE

WORKDIR /src
ARG REPO=https://github.com/chakra-core/ChakraCore.git
RUN git clone --depth=1 "$REPO" .

ARG REV=master
RUN git fetch --depth=1 origin "$REV" && git checkout FETCH_HEAD && git rev-parse HEAD

# TODO: fix x64 build with --embed-icu, seems to use system ICU instead of downloaded
# ChakraICU.h:21:10: fatal error: 'unicode/uvernum.h' file not found
RUN apt-get update -y && apt-get install -y libicu-dev

# ComplyECMA: with clang 23 numbers beyond the range of int come out wrong (4294967295|0
# is not -1). Its own CI builds with the clang of an Ubuntu release, so take an older one.
RUN apt-get install -y clang-19 && clang-19 -v 2>&1 | sed -ne 's/.*clang version /clang /p' >/jsz_cc

# FULL=y: enable Intl support and test flags (especially -Test262)
ARG FULL=n
# JITLESS=y: JIT-less build
ARG JITLESS=n
# CPUS=0-5: build on these only
ARG CPUS=

RUN $([ -n "$CPUS" ] && echo taskset -c $CPUS) ./build.sh --cxx=/usr/bin/clang++-19 --cc=/usr/bin/clang-19 --ninja --static \
      $(if [ "$FULL" = y ]; then \
          echo --embed-icu --test-build; \
        else \
          echo --no-icu --without-intl; \
        fi) \
      $(if [ "$JITLESS" = y ] || [ "$(uname -m)" != "x86_64" ]; then \
          echo --no-jit; \
        fi)

COPY build/dist.py ./
RUN ./dist.py /dist/chakracore \
      --binary=$(ls /src/out/*/ch) \
      jit="$(grep DDISABLE_JIT=1 /src/out/*/build.ninja >/dev/null 2>&1 || echo true)"
