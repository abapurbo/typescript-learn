// this is a implicit type declaration in typescript.
const user = {
    id: 1,
    name: {
        firstName: "apurbo",
        secondName: "sarker"

    },
    gendar: "male",
    favoriteColor: "black"
}

const { name: { firstName, secondName }, gendar, favoriteColor } = user;
console.log(secondName)

//  what is implicit in typeScript?
// implicit means typescript automatically  understan the data type without you explicitly writing it.
// what is explicit in typescript?
// explicit means you manually declare the data type.
// for example
// explicit
const user1:{ id: number ,name:string,gender:string} = {
id:1,
name:"apurbo",
gender:"male"
}
console.log(user1)
