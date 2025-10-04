class kisi{
    name:string;
    age:number;
    constructor(name:string,age:number){
        this.name=name
        this.age=age

    }
    introduce():string{
        return`hgello,I am ${this.name}and ı am${this.age}old`;
    }
}const kisi0=new kisi("Bedirhan",23)
console.log(kisi0.introduce())