#include <typeinfo>

namespace pixseed {
struct Seed {
  bool operator==(const Seed&) const = default;
};
}

constexpr unsigned long long operator""_graines(unsigned long long n) {
  return n;
}

void test() {
  auto valeur = new int(static_cast<int>(2.5));
  delete valeur;
  asm("nop");
  pixseed::Seed graine;

  unsigned masque = compl 0u;
  masque and_eq 12u;
  masque or_eq 3u;
  masque xor_eq 1u;
  bool aChange = masque not_eq 12u;
}

bool verifier(unsigned long long stock) noexcept {
  return stock <= 42_graines;
}

auto taille = sizeof(int);
auto alignement = alignof(int);

alignas(16) int stock = 12;
const auto& typeStock = typeid(stock);

bool disponible = (true and not false) or false;

auto masque = (12 bitand 10) bitor (3 xor 1);
