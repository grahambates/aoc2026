#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

#define MAX_ID 1000

int main() {
  int frequencies[MAX_ID] = {0};

  FILE *fd = fopen("input.txt", "r");
  char buffer[8];

  while (fgets(buffer, sizeof(buffer), fd)) {
    int num = atoi(buffer);
    frequencies[num]++;
  }

  // Assumes ID 0 is not used
  int top[] = {0, 0, 0};
  frequencies[0] = INT_MAX;

  for (int i = 0; i < MAX_ID; i++) {
    int f = frequencies[i];
    if (f == 0)
      continue;
    if (f < frequencies[top[0]]) {
      top[2] = top[1];
      top[1] = top[0];
      top[0] = i;
    } else if (f < frequencies[top[1]]) {
      top[2] = top[1];
      top[1] = i;
    } else if (f < frequencies[top[2]]) {
      top[2] = i;
    }
  }

  int output = top[0] * top[1] * top[2];
  printf("%d\n", output);

  return 1;
}
