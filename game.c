#include <stdlib.h>
#include <emscripten.h>

static int board[9];
static int winner_state;
static int difficulty = 2;

static const int lines[8][3] = {
    {0,1,2},{3,4,5},{6,7,8},
    {0,3,6},{1,4,7},{2,5,8},
    {0,4,8},{2,4,6}
};

static int check(void) {
    for (int i = 0; i < 8; i++) {
        int a = board[lines[i][0]];
        if (a && a == board[lines[i][1]] && a == board[lines[i][2]]) return a;
    }
    for (int i = 0; i < 9; i++) if (!board[i]) return 0;
    return 3;
}

static int minimax(int player, int depth) {
    int w = check();
    if (w == 2) return 10 - depth;
    if (w == 1) return depth - 10;
    if (w == 3) return 0;
    int best = player == 2 ? -100 : 100;
    for (int i = 0; i < 9; i++) {
        if (board[i]) continue;
        board[i] = player;
        int s = minimax(3 - player, depth + 1);
        board[i] = 0;
        if (player == 2 ? s > best : s < best) best = s;
    }
    return best;
}

static int random_move(void) {
    int free_cells[9], n = 0;
    for (int i = 0; i < 9; i++) if (!board[i]) free_cells[n++] = i;
    return n ? free_cells[rand() % n] : -1;
}

static int best_move(void) {
    int best = -100, move = -1;
    for (int i = 0; i < 9; i++) {
        if (board[i]) continue;
        board[i] = 2;
        int s = minimax(1, 1);
        board[i] = 0;
        if (s > best) { best = s; move = i; }
    }
    return move;
}

EMSCRIPTEN_KEEPALIVE void init_game(int seed) { srand(seed); }

EMSCRIPTEN_KEEPALIVE void set_difficulty(int d) { difficulty = d; }

EMSCRIPTEN_KEEPALIVE void reset_game(void) {
    for (int i = 0; i < 9; i++) board[i] = 0;
    winner_state = 0;
}

EMSCRIPTEN_KEEPALIVE int get_cell(int i) { return board[i]; }

EMSCRIPTEN_KEEPALIVE int get_winner(void) { return winner_state; }

EMSCRIPTEN_KEEPALIVE int get_win_line(void) {
    for (int i = 0; i < 8; i++) {
        int a = board[lines[i][0]];
        if (a && a == board[lines[i][1]] && a == board[lines[i][2]]) return i;
    }
    return -1;
}

EMSCRIPTEN_KEEPALIVE int player_move(int i) {
    if (winner_state || i < 0 || i > 8 || board[i]) return 0;
    board[i] = 1;
    winner_state = check();
    return 1;
}

EMSCRIPTEN_KEEPALIVE int ai_move(void) {
    if (winner_state) return -1;
    int move;
    if (difficulty == 0) move = random_move();
    else if (difficulty == 1) move = (rand() % 100 < 55) ? best_move() : random_move();
    else move = best_move();
    if (move >= 0) {
        board[move] = 2;
        winner_state = check();
    }
    return move;
}