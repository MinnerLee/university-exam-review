'use strict';

const pdfExamPrograms = {
  'pdf09-d1': String.raw`#include <stdio.h>

long long reverseNum(int num) {
    long long rev = 0;
    while (num > 0) {
        rev = rev * 10 + num % 10;
        num /= 10;
    }
    return rev;
}

int main() {
    int num;
    long long mx = 0;
    while (scanf("%d", &num) == 1 && num != -1) {
        long long rev = reverseNum(num);
        if (rev > mx) {
            mx = rev;
        }
        scanf(" ,");
    }
    printf("%lld\n", mx);

    return 0;
}`,

  'pdf09-d2': String.raw`#include <stdio.h>

int main() {
    for (int i = 0; i < 10; i++) {
        for (int j = 0; j < 10; j++) {
            putchar(j <= i ? '*' : ' ');
        }
        for (int j = 0; j < 10; j++) {
            putchar(j < 10 - i ? '*' : ' ');
        }
        for (int j = 0; j < 10; j++) {
            putchar(j >= i ? '*' : ' ');
        }
        for (int j = 0; j < 10; j++) {
            putchar(j >= 9 - i ? '*' : ' ');
        }
        printf("\n");
    }

    return 0;
}`,

  'pdf23-c1': String.raw`#include <stdio.h>

int subRemainder(int num, int k) {
    int rem = (num / 100) % k;
    return (num / 10 % 1000) % k == rem && (num % 1000) % k == rem;
}

int main() {
    int a, b, k;
    if (scanf("%d%d%d", &a, &b, &k) != 3 || k == 0) {
        return 0;
    }
    for (int num = a; num <= b; num++) {
        if (subRemainder(num, k)) {
            printf("%d\n", num);
        }
    }

    return 0;
}`,

  'pdf23-d1': String.raw`#include <stdio.h>

int main() {
    int n, m;
    if (scanf("%d%d", &n, &m) != 2) {
        return 0;
    }

    long long cnt = 0;
    for (int a = m; a <= n / 3; a++) {
        int lastB = (n - a) / 2;
        cnt += lastB - a + 1;
    }
    printf("%lld\n", cnt);

    return 0;
}`,

  'pdf23-d2': String.raw`#include <stdio.h>

static int isSquare(int n) {
    int low = 1, high = n;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        long long square = (long long)mid * mid;
        if (square == n) {
            return 1;
        }
        if (square < n) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return 0;
}

static int isPalindrome(int n) {
    long long rev = 0;
    for (int rest = n; rest > 0; rest /= 10) {
        rev = rev * 10 + rest % 10;
    }
    return rev == n;
}

int main() {
    int t, n;
    if (scanf("%d", &t) != 1) {
        return 0;
    }
    while (t-- > 0 && scanf("%d", &n) == 1) {
        puts(isSquare(n) && isPalindrome(n) ? "Yes" : "No");
    }

    return 0;
}`,

  'pdf22en-f': String.raw`#include <stdio.h>

int main() {
    int num = 2, den = 1;
    double sum = 0.0;
    for (int i = 0; i < 20; i++) {
        sum += (double)num / den;
        int next = num + den;
        den = num;
        num = next;
    }
    printf("%.6f\n", sum);

    return 0;
}`,

  'pdf22en-g': String.raw`#include <stdio.h>

static int isPrime(int n) {
    if (n < 2) {
        return 0;
    }
    for (int d = 2; d <= n / d; d++) {
        if (n % d == 0) {
            return 0;
        }
    }
    return 1;
}

int main() {
    int n;
    if (scanf("%d", &n) != 1) {
        return 0;
    }

    for (int p = 2; p <= n / 2; p++) {
        if (isPrime(p) && isPrime(n - p)) {
            printf("%d = %d + %d\n", n, p, n - p);
            break;
        }
    }

    return 0;
}`,

  'pdf22en-h': String.raw`#include <stdio.h>

int gcd(int a, int b) {
    if (b == 0) {
        return a;
    }
    return gcd(b, a % b);
}

int main() {
    int a, b;
    if (scanf("%d%d", &a, &b) == 2) {
        printf("%d\n", gcd(a, b));
    }

    return 0;
}`,

  'pdf22en-i': String.raw`#include <stdio.h>
#include <stdlib.h>

void Merge(int *A, int *B, int *C, int m, int n) {
    int a = 0, b = 0, c = 0;
    while (a < m && b < n) {
        C[c++] = A[a] <= B[b] ? A[a++] : B[b++];
    }
    while (a < m) {
        C[c++] = A[a++];
    }
    while (b < n) {
        C[c++] = B[b++];
    }
}

int main() {
    /* Standalone input: m n, then m values of A and n values of B. */
    int m, n;
    if (scanf("%d%d", &m, &n) != 2 || m < 0 || n < 0) {
        return 0;
    }
    size_t len = (size_t)m + (size_t)n;
    if (len == 0) {
        printf("\n");
        return 0;
    }
    int *input = (int *)calloc(len, sizeof(int));
    int *output = (int *)calloc(len, sizeof(int));
    if (!input || !output) {
        free(input);
        free(output);
        return 1;
    }
    for (size_t i = 0; i < len; i++) {
        if (scanf("%d", &input[i]) != 1) {
            free(input);
            free(output);
            return 1;
        }
    }
    Merge(input, input + m, output, m, n);
    for (size_t i = 0; i < len; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", output[i]);
    }
    printf("\n");
    free(input);
    free(output);

    return 0;
}`,

  'pdf22net-d1': String.raw`#include <stdio.h>

void create(int array[], int length) {
    for (int i = 0; i < length; i++) {
        scanf("%d", &array[i]);
    }
}

void insert(int A[], int B[], int lenA, int lenB, int pos) {
    for (int i = lenA - 1; i >= pos; i--) {
        A[i + lenB] = A[i];
    }
    for (int i = 0; i < lenB; i++) {
        A[pos + i] = B[i];
    }
}

int main() {
    int A[100], B[100], m, n, pos;
    if (scanf("%d%d%d", &m, &n, &pos) != 3) {
        return 0;
    }
    create(A, m);
    create(B, n);
    insert(A, B, m, n, pos);
    for (int i = 0; i < m + n; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", A[i]);
    }
    printf("\n");

    return 0;
}`,

  'pdf22net-d2': String.raw`#include <stdio.h>

int findMin(int numbers[], int first, int n) {
    int minimum = numbers[first];
    if (first + 1 < n) {
        int suffixMin = findMin(numbers, first + 1, n);
        if (suffixMin < minimum) {
            minimum = suffixMin;
        }
    }
    printf("%d\n", minimum);
    return minimum;
}

int main() {
    int n, numbers[100];
    if (scanf("%d", &n) != 1 || n < 1 || n > 100) {
        return 0;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &numbers[i]);
    }
    int minimum = findMin(numbers, 0, n);
    printf("%d\n", minimum);

    return 0;
}`,

  'pdf22net-d3': String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int code(char s[]) {
    const char *groups[] = {"", "BFPV", "CGJKQSXZ", "DT", "L", "MN", "R"};
    int last = 0, len = 0;
    for (size_t i = 0; s[i] != '\0'; i++) {
        int cur = 0;
        for (int digit = 1; digit <= 6; digit++) {
            if (strchr(groups[digit], s[i])) {
                cur = digit;
                break;
            }
        }
        if (cur != 0 && cur != last) {
            putchar('0' + cur);
            len++;
        }
        last = cur;
    }
    printf("\n");
    return len;
}

int main() {
    /* Local driver: encode one line of uppercase letters. */
    size_t len = 0, cap = 32;
    char *letters = (char *)malloc(sizeof(char) * cap);
    if (!letters) {
        return 1;
    }
    int ch;
    while ((ch = getchar()) != EOF && ch != '\n') {
        if (ch == '\r') {
            continue;
        }
        if (len + 1 == cap) {
            char *grown = (char *)realloc(letters, sizeof(char) * cap * 2);
            if (!grown) {
                free(letters);
                return 1;
            }
            letters = grown;
            cap *= 2;
        }
        letters[len++] = (char)ch;
    }
    letters[len] = '\0';
    code(letters);
    free(letters);

    return 0;
}`,

  'pdf22net-d4': String.raw`#include <stdio.h>

int hasFive(const int row[5], const int col[5]) {
    int sameRow = 1, sameCol = 1;
    int minRow = row[0], maxRow = row[0], minCol = col[0], maxCol = col[0];

    for (int i = 0; i < 5; i++) {
        for (int j = 0; j < i; j++) {
            if (row[i] == row[j] && col[i] == col[j]) {
                return 0;
            }
        }
        sameRow &= row[i] == row[0];
        sameCol &= col[i] == col[0];
        if (row[i] < minRow) {
            minRow = row[i];
        }
        if (row[i] > maxRow) {
            maxRow = row[i];
        }
        if (col[i] < minCol) {
            minCol = col[i];
        }
        if (col[i] > maxCol) {
            maxCol = col[i];
        }
    }
    return (sameRow && maxCol - minCol == 4) || (sameCol && maxRow - minRow == 4);
}

int main() {
    /* Local driver: five row/column pairs, with Yes or No as output. */
    int row[5], col[5];
    for (int i = 0; i < 5; i++) {
        if (scanf("%d%d", &row[i], &col[i]) != 2) {
            return 0;
        }
    }
    puts(hasFive(row, col) ? "Yes" : "No");

    return 0;
}`,

  'pdf22net-e1': String.raw`#include <stdio.h>
#include <stdlib.h>

int main() {
    /* Local format: n followed by n numbers. */
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) {
        return 0;
    }
    int *numbers = (int *)calloc((size_t)n, sizeof(int));
    if (!numbers) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &numbers[i]);
    }

    int printed = 0;
    for (int group = 0; group < 3; group++) {
        for (int i = 0; i < n; i++) {
            if ((numbers[i] % 3 + 3) % 3 == group) {
                if (printed) {
                    printf(" ");
                }
                printf("%d", numbers[i]);
                printed = 1;
            }
        }
    }
    printf("\n");
    free(numbers);

    return 0;
}`,

  'pdf22net-e2': String.raw`#include <stdio.h>
#include <stdlib.h>

int main() {
    /* Local format: rows cols, matrix, number of operations, then positions. */
    int rows, cols;
    if (scanf("%d%d", &rows, &cols) != 2 || rows <= 0 || cols <= 0) {
        return 0;
    }
    int *lights = (int *)calloc((size_t)rows * (size_t)cols, sizeof(int));
    if (!lights) {
        return 1;
    }

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            scanf("%d", &lights[(size_t)r * cols + c]);
        }
    }
    const int dr[] = {0, -1, -1, 1, 1};
    const int dc[] = {0, -1, 1, -1, 1};
    int cnt;
    if (scanf("%d", &cnt) != 1) {
        free(lights);
        return 1;
    }
    for (int i = 0; i < cnt; i++) {
        int row, col;
        if (scanf("%d%d", &row, &col) != 2) {
            break;
        }
        for (int d = 0; d < 5; d++) {
            int r = row - 1 + dr[d], c = col - 1 + dc[d];
            if (r >= 0 && r < rows && c >= 0 && c < cols) {
                lights[(size_t)r * cols + c] ^= 1;
            }
        }
    }
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (c > 0) {
                printf(" ");
            }
            printf("%d", lights[(size_t)r * cols + c]);
        }
        printf("\n");
    }
    free(lights);

    return 0;
}`,

  'pdf22net-e3': String.raw`#include <stdio.h>
#include <stdlib.h>

static int cmp(const void *left, const void *right) {
    int a = *(const int *)left, b = *(const int *)right;
    return (a > b) - (a < b);
}

int main() {
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) {
        return 0;
    }
    int *positions = (int *)calloc((size_t)n, sizeof(int));
    if (!positions) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &positions[i]);
    }

    qsort(positions, (size_t)n, sizeof *positions, cmp);
    long long prefix = 0, sum = 0;
    for (int i = 0; i < n; i++) {
        sum += (long long)i * positions[i] - prefix;
        prefix += positions[i];
    }
    printf("%lld\n", 2 * sum);
    free(positions);

    return 0;
}`,

  'pdf22net-e4': String.raw`#include <stdio.h>
#include <stdlib.h>

static int cmp(const void *left, const void *right) {
    int a = *(const int *)left, b = *(const int *)right;
    return (a > b) - (a < b);
}

static int canPlace(const int positions[], int n, int m, long long dist) {
    int cnt = 1, last = positions[0];
    for (int i = 1; i < n && cnt < m; i++) {
        if ((long long)positions[i] - last >= dist) {
            last = positions[i];
            cnt++;
        }
    }
    return cnt >= m;
}

int main() {
    int n, m, positions[10000];
    if (scanf("%d%d", &n, &m) != 2 || m < 2 || m > n || n > 10000) {
        return 0;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &positions[i]);
    }

    qsort(positions, (size_t)n, sizeof positions[0], cmp);
    long long low = 0, high = (long long)positions[n - 1] - positions[0];
    while (low < high) {
        long long mid = low + (high - low + 1) / 2;
        if (canPlace(positions, n, m, mid)) {
            low = mid;
        } else {
            high = mid - 1;
        }
    }
    printf("%lld\n", low);

    return 0;
}`
};
