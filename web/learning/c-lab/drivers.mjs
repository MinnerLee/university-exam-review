// The three exercises provide a function, not an entire translation unit.
const driver=(prototype,body)=>`#include <stdio.h>
${prototype};

int main() {
    ${body}

    return 0;
}`;
export const drivers={
  'exercise-factor-digits':driver('int factor_score(int n)',`int n;
    if (scanf("%d", &n) == 1) {
        printf("%d\\n", factor_score(n));
    }`),
  'exercise-extract-average':driver('int above_mean(const int values[], int n, int out[])',`int n, a[1000], out[1000];
    if (scanf("%d", &n) != 1 || n < 1 || n > 1000) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) {
            return 1;
        }
    }

    int cnt = above_mean(a, n, out);
    if (cnt < 0 || cnt > n) {
        return 1;
    }
    if (cnt == 0) {
        puts("EMPTY");
        return 0;
    }

    for (int i = 0; i < cnt; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", out[i]);
    }`),
  'exercise-compact-string':driver('void keep_first(char s[])',`char s[16001] = {0};
    scanf("%16000s", s);
    keep_first(s);
    puts(s);`),
};
