#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char input[] = "[oct] [*7] [4] [0->3] [9] [*6] [1->9] [/3] [bksp]";

typedef enum { append, mul, divs, replace, oct, bksp } KIND;

typedef struct {
  KIND kind;
  uint8_t val1;
  uint8_t val2;
} Button;

Button btns[100];
int btn_count = 0;

void parse_input(char *input) {
  int offs = 0;
  int input_len = strlen(input);

  for (int i = 0; i <= input_len; i++) {
    Button btn;
    if (input[i] == ' ' || input[i] == 0) { // End of button token ?
      if (input[offs + 1] == '*') {
        btn = (Button){mul, input[offs + 2] - '0'};
      } else if (input[offs + 1] == '/') {
        btn = (Button){divs, input[offs + 2] - '0'};
      } else if (input[offs + 2] == '-') {
        btn = (Button){replace, input[offs + 1], input[offs + 4]};
      } else if (input[offs + 1] == 'o') {
        btn = (Button){oct};
      } else if (input[offs + 1] == 'b') {
        btn = (Button){bksp};
      } else {
        btn = (Button){append, input[offs + 1] - '0'};
      }
      offs = i + 1;
      btns[btn_count++] = btn;
    }
  }
}

int apply_button(int value, Button b) {
  int new_value;
  char new_str[8];

  switch (b.kind) {
  case append:
    new_value = value * 10 + b.val1;
    break;
  case mul:
    new_value = value * b.val1;
    break;
  case divs:
    new_value = value / b.val1;
    break;
  case replace:
    sprintf(new_str, "%d", value);
    for (int i = 0; i < strlen(new_str); i++) {
      if (new_str[i] == b.val1) {
        new_str[i] = b.val2;
      }
      new_value = atoi(new_str);
    }
    break;
  case oct:
    sprintf(new_str, "%o", value);
    new_value = atoi(new_str);
    break;
  case bksp:
    new_value = value / 10;
    break;
  }

  return new_value < 10000 ? new_value : value;
}

int total = 0;
bool seen_nums[10000] = {false};

void next_step(int value) {
  if (seen_nums[value]) {
    return;
  }
  seen_nums[value] = true;
  total += value;
  for (int i = 0; i < btn_count; i++) {
    next_step(apply_button(value, btns[i]));
  }
}

int main(void) {
  parse_input(input);
  next_step(0);
  printf("total: %d", total);
  return 0;
}
