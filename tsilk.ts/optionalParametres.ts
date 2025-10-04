function a(name: string, age?: number): string {
  if (age) {
    return `Merhaba ${name}, yaşın ${age}`;
  }
  return `Merhaba ${name}`;
}

console.log(a("Bedirhan"));
console.log(a("Mehmet", 23));
