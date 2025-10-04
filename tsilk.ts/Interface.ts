interface ben{
    isim:string
    yas:number
}
class cacaca implements ben {
  ad: string;
  yas: number;

  constructor(ad: string, yas: number) {
    this.ad = ad;
    this.yas = yas;
  }
}
const cacaca = new cacaca("Bedirhan", 22);
