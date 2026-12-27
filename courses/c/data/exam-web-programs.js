'use strict';

const cycloneWordProgram = String.raw`#include <stdio.h>
#include <string.h>

int isCycloneWord(char *word) {
    size_t len = strlen(word);
    int pre = 0;
    for (size_t i = 0; i < len; i++) {
        size_t idx = i % 2 == 0 ? i / 2 : len - 1 - i / 2;
        unsigned char cur = (unsigned char)word[idx];
        if (i != 0 && cur < pre) {
            return 0;
        }
        pre = cur;
    }
    return 1;
}

int main() {
    int t;
    char word[31];
    if (scanf("%d", &t) != 1) {
        return 0;
    }
    while (t-- > 0 && scanf("%30s", word) == 1) {
        puts(isCycloneWord(word) ? "YES" : "NO");
    }

    return 0;
}`;

const aboveAverageProgram = String.raw`#include <stdio.h>

int getBigNumbers(int numbers[], int bigNumbers[], int size) {
    long long sum = 0;
    for (int i = 0; i < size; i++) {
        sum += numbers[i];
    }
    int count = 0;
    for (int i = 0; i < size; i++) {
        if ((long long)numbers[i] * size > sum) {
            bigNumbers[count++] = numbers[i];
        }
    }
    return count;
}

int main() {
    int n, numbers[100], bigNumbers[100];
    if (scanf("%d", &n) != 1 || n < 1 || n > 100) {
        return 0;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &numbers[i]);
    }
    int count = getBigNumbers(numbers, bigNumbers, n);
    if (count == 0) {
        return 0;
    }

    for (int i = 0; i < count; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", bigNumbers[i]);
    }
    printf("\n");

    return 0;
}`;

const matrixAdditionProgram = String.raw`#include <stdio.h>
#define MAX_COL 10
#define MAX_ROW 10

void matrixInput(int matrix[][MAX_COL], int rows, int cols) {
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            scanf("%d", &matrix[r][c]);
        }
    }
}

void matrixAddition(int matrix1[][MAX_COL], int matrix2[][MAX_COL], int result[][MAX_COL],
                    int rows, int cols) {
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            result[r][c] = matrix1[r][c] + matrix2[r][c];
        }
    }
}

void matrixOutput(int matrix[][MAX_COL], int rows, int cols) {
    if (cols <= 0) {
        return;
    }
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (c > 0) {
                printf(" ");
            }
            printf("%d", matrix[r][c]);
        }
        printf("\n");
    }
}

int main() {
    int a[MAX_ROW][MAX_COL], b[MAX_ROW][MAX_COL], sum[MAX_ROW][MAX_COL];
    int rows, cols;
    if (scanf("%d%d", &rows, &cols) != 2) {
        return 0;
    }
    matrixInput(a, rows, cols);
    matrixInput(b, rows, cols);
    matrixAddition(a, b, sum, rows, cols);
    matrixOutput(sum, rows, cols);

    return 0;
}`;

const dailyStarProgram = String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct Time {
    int hour, minute, second;
} TIME;
typedef struct student {
    int id;
    TIME start, end;
} STUDENT;

STUDENT *Create(int size) {
    return (STUDENT *)malloc(sizeof(STUDENT) * (size_t)size);
}

static int seconds(TIME time) {
    return time.hour * 3600 + time.minute * 60 + time.second;
}

static int duration(STUDENT student) {
    return seconds(student.end) - seconds(student.start);
}

void Sort(STUDENT *p, int n) {
    for (int i = 1; i < n; i++) {
        STUDENT cur = p[i];
        int j = i;
        while (j > 0 && duration(p[j - 1]) < duration(cur)) {
            p[j] = p[j - 1];
            j--;
        }
        p[j] = cur;
    }
}

int main() {
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) {
        return 0;
    }
    STUDENT *students = Create(n);
    if (!students) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        STUDENT *s = &students[i];
        scanf("%d%d%d%d%d%d%d", &s->id, &s->start.hour, &s->start.minute, &s->start.second,
              &s->end.hour, &s->end.minute, &s->end.second);
    }
    Sort(students, n);
    for (int i = 0; i < n; i++) {
        printf("%d\n", students[i].id);
    }
    free(students);

    return 0;
}`;

const webExamPrograms = {
  'byr24mid-b4': String.raw`#include <stdio.h>

int isLeapYear(int year) {
    return year % 400 == 0 || (year % 4 == 0 && year % 100 != 0);
}

int gcd(int a, int b) {
    while (b != 0) {
        int rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}

int main() {
    int cnt, a, b;
    if (scanf("%d", &cnt) != 1) {
        return 0;
    }
    while (cnt-- > 0 && scanf("%d%d", &a, &b) == 2) {
        if (isLeapYear(a) && isLeapYear(b)) {
            printf("%d\n", gcd(a, b));
        } else {
            puts("no");
        }
    }

    return 0;
}`,

  'byr25mid-b4': String.raw`#include <stdio.h>

int isPalindrome(int n) {
    int reverse = 0;
    for (int rest = n; rest > 0; rest /= 10) {
        reverse = reverse * 10 + rest % 10;
    }
    return reverse == n;
}

int sumPalindrome(int x, int y) {
    int sum = x + y;
    return isPalindrome(x) && isPalindrome(y) && isPalindrome(sum) ? sum : -1;
}

int main() {
    int t, x, y;
    if (scanf("%d", &t) != 1) {
        return 0;
    }
    while (t-- > 0 && scanf("%d%d", &x, &y) == 2) {
        int result = sumPalindrome(x, y);
        if (result == -1) {
            puts("invalid");
        } else {
            printf("%d\n", result);
        }
    }

    return 0;
}`,

  'byr25mid-c1': String.raw`#include <stdio.h>

int isOddEvenEqualed(int n) {
    int sums[2] = {0, 0};
    for (int group = 0; n > 0; n /= 10, group ^= 1) {
        sums[group] += n % 10;
    }
    return sums[0] == sums[1];
}

int main() {
    int t, n;
    if (scanf("%d", &t) != 1) {
        return 0;
    }
    while (t-- > 0 && scanf("%d", &n) == 1) {
        puts(isOddEvenEqualed(n) ? "YES" : "NO");
    }

    return 0;
}`,

  'byr25mid-c2': String.raw`#include <stdio.h>

static int sumDigits(int n) {
    int sum = 0;
    for (; n > 0; n /= 10) {
        sum += n % 10;
    }
    return sum;
}

int isSumOfDigitsEqualed(int n) {
    int expected = sumDigits(n), factorSum = 0;
    for (int d = 2; d <= n / d; d++) {
        while (n % d == 0) {
            factorSum += sumDigits(d);
            n /= d;
        }
    }
    if (n > 1) {
        factorSum += sumDigits(n);
    }
    return factorSum == expected;
}

int main() {
    int t, n;
    if (scanf("%d", &t) != 1) {
        return 0;
    }
    while (t-- > 0 && scanf("%d", &n) == 1) {
        puts(isSumOfDigitsEqualed(n) ? "YES" : "NO");
    }

    return 0;
}`,

  'byr25mid-d1': String.raw`#include <stdio.h>

int main() {
    long long n;
    if (scanf("%lld", &n) != 1) {
        return 0;
    }

    const long long period = 83LL * 89 * 97;
    long long solution = 2;
    while (solution % 89 != 3 || solution % 97 != 2) {
        solution += 83;
    }
    if (n >= solution) {
        solution += ((n - solution) / period + 1) * period;
    }
    printf("%lld\n", solution);

    return 0;
}`,

  'byr25mid-d2': String.raw`#include <stdio.h>

static int gcd(int a, int b) {
    while (b != 0) {
        int rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}

int main() {
    int t;
    if (scanf("%d", &t) != 1) {
        return 0;
    }
    for (int i = 0; i < t; i++) {
        int cnt = 0, a, b;
        while (scanf("%d%d", &a, &b) == 2 && (a != 0 || b != 0)) {
            if (gcd(a, b) > 100) {
                cnt++;
            }
        }
        printf("%d\n", cnt);
    }

    return 0;
}`,

  'byr25mid-d3': String.raw`#include <stdio.h>

int main() {
    int t;
    if (scanf("%d", &t) != 1) {
        return 0;
    }
    while (t-- > 0) {
        int n, largest, second = 0, foundSecond = 0;
        if (scanf("%d%d", &n, &largest) != 2) {
            return 0;
        }
        for (int i = 1; i < n; i++) {
            int value;
            if (scanf("%d", &value) != 1) {
                return 0;
            }
            if (value > largest) {
                second = largest;
                largest = value;
                foundSecond = 1;
            } else if (value < largest && (!foundSecond || value > second)) {
                second = value;
                foundSecond = 1;
            }
        }
        if (foundSecond) {
            printf("%d %d\n", largest, second);
        }
    }

    return 0;
}`,

  'byr24final-avg': aboveAverageProgram,
  'byr24net-avg': aboveAverageProgram,
  'byr24final-matrix': matrixAdditionProgram,
  'byr24net-matrix': matrixAdditionProgram,
  'byr24final-word': cycloneWordProgram,
  'byr24net-word': cycloneWordProgram,
  'byr24final-daily': dailyStarProgram,
  'byr24net-daily': dailyStarProgram,

  'byr24final-yearly': String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

enum { MAX_STUDENTS = 5999, LINE_CAPACITY = 10002 };
typedef struct {
    long offset;
    char excellent[11];
} Record;

static FILE *spool;
static int readFailed;
static char leftLine[LINE_CAPACITY], rightLine[LINE_CAPACITY];

static int readBadges(long offset, char line[]) {
    return fseek(spool, offset, SEEK_SET) == 0 && fgets(line, LINE_CAPACITY, spool);
}

static int compare(const void *p, const void *q) {
    const Record *a = p, *b = q;
    int order = strcmp(b->excellent, a->excellent);
    if (order != 0) {
        return order;
    }

    if (!readBadges(a->offset, leftLine) || !readBadges(b->offset, rightLine)) {
        readFailed = 1;
        return 0;
    }
    return strcmp(rightLine, leftLine);
}

int main() {
    static Record records[MAX_STUDENTS];
    static char line[LINE_CAPACITY];
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > MAX_STUDENTS) {
        return 0;
    }
    char ch;
    while (scanf("%c", &ch) == 1 && ch != '\n') {
    }

    spool = tmpfile();
    if (!spool) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        int len = 0, result;
        while ((result = scanf("%c", &ch)) == 1 && ch != '\n') {
            if (ch == '\r') {
                continue;
            }
            if (len >= 9999) {
                fclose(spool);
                return 1;
            }
            line[len++] = ch;
        }
        if (result != 1 && len == 0) {
            fclose(spool);
            return 1;
        }
        line[len] = '\0';
        int length = 0;
        for (size_t j = 0; line[j] && length < 10; j++) {
            if (line[j] >= 'A' && line[j] <= 'E') {
                records[i].excellent[length++] = line[j];
            }
        }
        records[i].excellent[length] = '\0';
        records[i].offset = ftell(spool);
        if (records[i].offset < 0 || fprintf(spool, "%s\n", line) < 0) {
            fclose(spool);
            return 1;
        }
    }

    qsort(records, (size_t)n, sizeof records[0], compare);
    if (readFailed) {
        fclose(spool);
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (!readBadges(records[i].offset, line)) {
            fclose(spool);
            return 1;
        }
        fputs(line, stdout);
    }
    return fclose(spool) != 0;
}`,

  'byr24net-contacts': String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct con {
    int xh;
    char name[20], tel[20];
    struct con *next;
} con;

static void freeList(con *head) {
    while (head) {
        con *next = head->next;
        free(head);
        head = next;
    }
}

con *creatList(void) {
    int n;
    if (scanf("%d", &n) != 1) {
        return NULL;
    }
    con *head = NULL;
    for (int i = 0; i < n; i++) {
        con *node = (con *)malloc(sizeof(con));
        if (!node || scanf("%d%19s%19s", &node->xh, node->name, node->tel) != 3) {
            free(node);
            freeList(head);
            return NULL;
        }
        node->next = head;
        head = node;
    }
    return head;
}

int main() {
    con *head = creatList();
    for (con *p = head; p; p = p->next) {
        printf("%d %s %s\n", p->xh, p->name, p->tel);
    }
    freeList(head);

    return 0;
}`,

  'byr25cs-dedup': String.raw`#include <stdio.h>

int deduplicate(char *str) {
    int seen[26] = {0};
    int read = 0, write = 0;
    for (; str[read] != '\0'; read++) {
        int letter = str[read] - 'a';
        if (!seen[letter]) {
            seen[letter] = 1;
            str[write++] = str[read];
        }
    }
    str[write] = '\0';
    return read - write;
}

int main() {
    char str[100];
    if (scanf("%99s", str) != 1) {
        return 0;
    }
    int removed = deduplicate(str);
    printf("%d\n%s\n", removed, str);

    return 0;
}`,

  'byr25cs-blackjack': String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct card {
    char face, suit;
} CARD;

CARD *create(int n) {
    return (CARD *)malloc(sizeof(CARD) * (size_t)n);
}

int getPoints(CARD *deck, int size) {
    const char suits[] = "ABCD";
    int bySuit[4] = {0}, total = 0, aces = 0;
    int largestSuit = 0;
    for (int i = 0; i < size; i++) {
        for (int suit = 0; suit < 4; suit++) {
            if (deck[i].suit == suits[suit]) {
                bySuit[suit]++;
                if (bySuit[suit] > largestSuit) {
                    largestSuit = bySuit[suit];
                }
            }
        }
        char face = deck[i].face;
        total += face == '0' ? 10 : face - '0';
        if (face == '1') {
            aces++;
        }
    }
    if (largestSuit >= 4) {
        total += 5;
    } else if (largestSuit == 3) {
        total += 2;
    }
    while (aces > 0 && total + 10 <= 21) {
        total += 10;
        aces--;
    }
    return total;
}

int main() {
    int n;
    if (scanf("%d", &n) != 1 || n < 2 || n > 9) {
        return 0;
    }
    CARD *deck = create(n);
    if (!deck) {
        return 0;
    }
    for (int i = 0; i < n; i++) {
        if (scanf(" %c%c", &deck[i].suit, &deck[i].face) != 2) {
            free(deck);
            return 0;
        }
    }
    printf("%d\n", getPoints(deck, n));
    free(deck);

    return 0;
}`,

  'byr25cs-votes': String.raw`#include <stdio.h>

void points(int *votes, int **students, int num) {
    for (int i = 0; i < num; i++) {
        students[i] = votes;
        votes += votes[0] + 1;
    }
}

void count(int **students, int *ranks, int num) {
    for (int i = 0; i < num; i++) {
        int score = 0;
        for (int j = 1; j <= students[i][0]; j++) {
            int voter = students[i][j];
            score += students[voter][0];
        }
        ranks[i] = score;
    }
}

int main() {
    enum { MAX = 100 };
    int num, votes[MAX * (MAX + 1)], ranks[MAX];
    int *students[MAX];
    if (scanf("%d", &num) != 1 || num < 2 || num > MAX) {
        return 0;
    }
    int used = 0;
    for (int i = 0; i < num; i++) {
        int got;
        if (scanf("%d", &got) != 1 || got < 0 || got > num) {
            return 0;
        }
        votes[used++] = got;
        for (int j = 0; j < got; j++) {
            if (scanf("%d", &votes[used]) != 1 || votes[used] < 0 || votes[used] >= num) {
                return 0;
            }
            used++;
        }
    }
    points(votes, students, num);
    count(students, ranks, num);
    for (int i = 0; i < num; i++) {
        printf("%d\n", students[i][0]);
    }
    for (int i = 0; i < num; i++) {
        printf("%d\n", ranks[i]);
    }

    return 0;
}`,

  'byr25cs-total': String.raw`#include <stdio.h>

int main() {
    int n, qty[99];
    if (scanf("%d", &n) != 1 || n < 1 || n > 99) {
        return 0;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &qty[i]) != 1) {
            return 0;
        }
    }
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int price;
        if (scanf("%d", &price) != 1) {
            return 0;
        }
        total += (long long)qty[i] * price;
    }
    printf("%lld\n", total);

    return 0;
}`,

  'byr25cs-pool': String.raw`#include <stdio.h>

int main() {
    int n, matrix[100][100];
    if (scanf("%d", &n) != 1 || n < 2 || n > 100 || n % 2) {
        return 0;
    }
    for (int row = 0; row < n; row++) {
        for (int col = 0; col < n; col++) {
            if (scanf("%d", &matrix[row][col]) != 1) {
                return 0;
            }
        }
    }
    for (int row = 0; row < n; row += 2) {
        for (int col = 0; col < n; col += 2) {
            int best = matrix[row][col];
            for (int dr = 0; dr < 2; dr++) {
                for (int dc = 0; dc < 2; dc++) {
                    int value = matrix[row + dr][col + dc];
                    if (value > best) {
                        best = value;
                    }
                }
            }
            if (col > 0) {
                printf(" ");
            }
            printf("%d", best);
        }
        printf("\n");
    }

    return 0;
}`,

  'byr25cs-chat': String.raw`#include <stddef.h>

typedef struct {
    int id;
    char name[51];
    int time;
    char **questionList;
    char **answerList;
    size_t questionCount, answerCount;
} CHAT;

typedef struct {
    CHAT *chats;
    size_t count;
} StudentDay;

void getChatNum(const StudentDay records[10][30], size_t *total) {
    *total = 0;
    for (size_t classId = 0; classId < 10; classId++) {
        for (size_t student = 0; student < 30; student++) {
            *total += records[classId][student].count;
        }
    }
}

int main() {
    StudentDay dayRecord[10][30] = {0};
    StudentDay (*p)[30] = dayRecord;
    size_t total;
    getChatNum((const StudentDay (*)[30])p, &total);
    return total != 0;
}`,

  'byr25com-discount': String.raw`#include <stdio.h>

int main() {
    long long total = 0;
    for (int i = 0; i < 4; i++) {
        int price;
        if (scanf("%d", &price) != 1) {
            return 0;
        }
        total += price;
    }
    if (total >= 300) {
        total -= 100;
    } else if (total >= 200) {
        total -= 75;
    } else if (total >= 100) {
        total -= 30;
    }
    printf("%lld\n", total);

    return 0;
}`,

  'byr25com-case': codingExercises.find(({ id }) => id === 'invert-case').code.trim(),

  'byr25com-volley': String.raw`#include <stdio.h>

int main() {
    int games, total = 0;
    if (scanf("%d", &games) != 1) {
        return 0;
    }
    while (games-- > 0) {
        int won, lost;
        if (scanf("%d%d", &won, &lost) != 2) {
            return 0;
        }
        if (won == 3) {
            total += lost == 2 ? 2 : 3;
        } else if (won == 2 && lost == 3) {
            total++;
        }
    }
    printf("%d\n", total);

    return 0;
}`,

  'byr25com-goldbach': String.raw`#include <stdio.h>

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
            printf("%d and %d\n", p, n - p);
        }
    }

    return 0;
}`,

  'byr25com-singer': String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[21];
    int votes[6];
    long long score;
} Singer;

static int compare(const void *left, const void *right) {
    const Singer *a = left, *b = right;
    return (a->score < b->score) - (a->score > b->score);
}

int main() {
    const int weights[] = {7, 4, 2, 400, 200, 100};
    Singer singers[10];
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 10) {
        return 0;
    }
    char line[128], ch;
    while (scanf("%c", &ch) == 1 && ch != '\n') {
    }

    for (int i = 0; i < n; i++) {
        int len = 0;
        while (scanf("%c", &ch) == 1 && ch != '\n') {
            if (ch == '\r') {
                continue;
            }
            if (len >= (int)sizeof line - 1) {
                return 1;
            }
            line[len++] = ch;
        }
        Singer *s = &singers[i];
        char *end = line + len;
        *end = '\0';
        /* Read the last six fields, leaving the name at the start. */
        for (int j = 5; j >= 0; j--) {
            while (end > line && end[-1] == ' ') {
                end--;
            }
            *end = '\0';
            char *start = end;
            while (start > line && start[-1] != ' ') {
                start--;
            }
            if (start == end) {
                return 0;
            }
            s->votes[j] = (int)strtol(start, NULL, 10);
            end = start;
        }
        while (end > line && end[-1] == ' ') {
            end--;
        }
        *end = '\0';
        if (strlen(line) >= sizeof s->name) {
            return 0;
        }
        strcpy(s->name, line);
        s->score = 0;
        for (int j = 0; j < 6; j++) {
            s->score += (long long)s->votes[j] * weights[j];
        }
    }

    qsort(singers, (size_t)n, sizeof singers[0], compare);
    for (int i = 0; i < n; i++) {
        const Singer *s = &singers[i];
        printf("%s", s->name);
        for (int j = 0; j < 6; j++) {
            printf(" %d", s->votes[j]);
        }
        putchar('\n');
    }

    return 0;
}`
};
