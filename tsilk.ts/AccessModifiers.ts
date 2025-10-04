class araba {
  public model: string;
  private speed: number;
  protected year: number;

  constructor(model: string, year: number) {
    this.model = model;
    this.year = year;
    this.speed = 0;
  }
  sur(speed: number) {
    this.speed = speed;
    console.log(`${this.model} ${speed} km hızla gidiyor.`);
  }
}

const araba1 = new araba("BMW", 2023);
