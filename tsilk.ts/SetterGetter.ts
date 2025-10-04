class calısan {
  private maas: number;
  constructor(maass: number) {
    this.maas = maass;
  }
  get maass():number{
    return this.maas
  }
  set maass(bakiye:number){
    if(bakiye>0){
        this.maas=bakiye
    }else{
        console.log("bakiye 0 olamaz")
    }
  }
}
