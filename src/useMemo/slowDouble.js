// Jaan-boojh kar slow function: lagbhag 300ms leta hai
export function slowDouble(number) {
  const start = performance.now();
  while (performance.now() - start < 300) {
    // time pass
  }
  return number * 2;
}
