interface Kisi {
  ad: string;
  yas: number;
}

interface okul extends Kisi {
  pozisyon: string;
  numara: number;
}

const ogrenci1: okul = {
  ad: "bedirhan",
  yas: 30,
  pozisyon: "ogrenci",
  numara: 15000,
};

console.log(ogrenci1);
