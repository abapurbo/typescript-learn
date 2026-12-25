const friends = ["Rahim", "Karim"];

const schoolFriends = ["pintu", "chintu", "bulbul"];
schoolFriends.push(...friends);
console.log(schoolFriends);

// rest operator means to collect the remaining elements into an array.it is used in function parameter to collect the remaining arguments into an array.   
const Name=(...friends:string[])=>{
    friends.forEach((friend:string)=>{
        console.log(friend);
    })
}
Name('apurbo','subroto','beauty','sefali')