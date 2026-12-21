/* v7-mg-shim.c — mg_str helpers referenced by v7.c but missing from its
 * amalgamation (upstream packaging gap; the definitions live in cesanta's
 * common/mg_str.c which v7 does not vendor). Compiled alongside v7.c.
 * Only the three symbols the linker actually needs are provided. */
#include <stddef.h>
#include <string.h>

struct mg_str {
  const char *p;
  size_t len;
};

struct mg_str mg_mk_str(const char *s) {
  struct mg_str r = {s, s == NULL ? 0 : strlen(s)};
  return r;
}

struct mg_str mg_mk_str_n(const char *s, size_t len) {
  struct mg_str r = {s, len};
  return r;
}

const char *mg_strchr(const struct mg_str s, int c) {
  if (s.p == NULL) return NULL;
  return memchr(s.p, c, s.len);
}
