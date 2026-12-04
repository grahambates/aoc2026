#include <stdbool.h>
#include <stdio.h>
#include <string.h>

int main() {
  int total = 0;
  FILE *file = fopen("input.txt", "r");
  char line[16];
  while (fgets(line, sizeof(line), file)) {
    int l = strlen(line) - 1;
    printf("%s", line);

    char pattern[16];
    for (int i = 0; i < l; i++) {
      int pat_len = i + 1;
      strncpy(pattern, line, pat_len);
      pattern[pat_len] = '\0';
      bool match = true;
      for (int j = 0; j < l; j++) {
        int k = j % pat_len;
        if (line[j] != pattern[k] && line[j] != '?') {
          if (pattern[k] == '?') {
            pattern[k] = line[j];
          } else {
            match = false;
            break;
          }
        }
      }
      if (match) {
        printf("   found pattern %s: %d\n", pattern, pat_len);
        total += pat_len;
        break;
      }
    }
  }
  printf("total: %d\n", total);
  return 0;
}
