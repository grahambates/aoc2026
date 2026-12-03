#include <stdio.h>
#include <stdlib.h>

#define MAX_NUMBERS 2048

int main() {
  int numbers[MAX_NUMBERS];
  int frequencies[MAX_NUMBERS] = {0};
  int i = 0;

  FILE *fd = fopen("input.txt", "r");
  char buffer[8];

  while (fgets(buffer, sizeof(buffer), fd)) {
    numbers[i++] = atoi(buffer);
  }

  int num_count = i;
  for (int i = 0; i < num_count; i++) {
    frequencies[numbers[i]]++;
  }

  int output = 1;

  for (int j = 0; j < 3; j++) {
    int max = 0;
    int max_key = 0;
    for (int i = 0; i < num_count; i++) {
      if (frequencies[i] > max) {
        max = frequencies[i];
        max_key = i;
      }
    }
    output *= max_key;
    frequencies[max_key] = 0;
  }

  printf("%d\n", output);

  return 1;
}
