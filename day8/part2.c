#include <stdint.h>
#include <stdio.h>
#include <string.h>

#define START_BIAS 100000000000000

const char seed[] = "qwdbpkgr";
const uint64_t start = 1614;
const uint64_t len = 16;

const size_t seed_end = sizeof seed - 2;

static uint64_t get_index(uint64_t i) {
  uint64_t n = 0;
  // Find triangle number >= required length
  uint64_t t = 0;
  while (t + seed_end < i) {
    t += ++n;
  }
  // Delta from end of triangle number to required length
  uint64_t d = t + seed_end - i;
  return n - 1 + d; // Index of character in previous string
}

int main(void) {
  char pw[32];

  for (int i = 0; i < len; i++) {
    // index of character in full string
    // `start` input is 1 based index
    uint64_t char_offset = start + START_BIAS + i - 1;

    // Keep looking up character source until it falls within the seed string
    do {
      char_offset = get_index(char_offset);
    } while (char_offset > seed_end);
    pw[i] = seed[char_offset];
  }

  pw[len] = 0; // terminate

  printf("%s\n", pw);
}
