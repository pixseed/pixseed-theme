#include "stddef.h"

#define MAX_SEEDS 42

const char *label = "PixSeed";

typedef struct {
    const char *nom;
    int stock;
} Graine;

int stock_total(const Graine *graines, size_t nombre) {
    int total = 0;
    for (size_t i = 0; i < nombre; ++i) {
        total += graines[i].stock;
    }
    return total;
}
