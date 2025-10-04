//?????
abstract class Shape {
  abstract area(): number; // gövdesiz, soyut metod

  describe(): void {
    console.log("Bu bir şekildir.");
  }
}

class Square extends Shape {
  constructor(private side: number) {
    super(); // üst sınıfın constructor’ını çağırır
  }

  area(): number {
    return this.side * this.side;
  }
}

const sq = new Square(5);
sq.describe();        // "Bu bir şekildir."
console.log(sq.area()); // 25
