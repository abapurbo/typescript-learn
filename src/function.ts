// arrow and normal function
function add(a: number, b: number) {
    return a + b;
}
const addition = add(3, 2);
console.log(addition);
// this is arrow function
const sub = (x: number, y: number): number => {
    return x - y;
}
console.log(sub(5, 1));

// objecte=>function=>method
const obj = {
    name: "apubo",
    seconName: "sarker",
    banlance: 2000,
    addbanlance: function (value: number) {
        const newBalance = this.banlance + value;
        return newBalance;
    }
}
const user: {
    name: string,
    middleNmae?: string,
    secondName: string,
} = {
    name: "apurbo",
    secondName: "sarker"
}
console.log(obj.addbanlance(500))
const number:number[]=[1,2,3,4,5];
const result=number.map((value:number):number=>{
    return value*value;
})
console.log(result);
