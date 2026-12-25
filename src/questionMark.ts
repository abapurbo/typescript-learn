// ? ternary operator for decision making.
// ?? this operator is used to check null or undefined value. this operator name is nullish coalescing operator.
// ?.optional chaining operator is used to check the property of on object if the property is not exist then it will return undefined instead of throwing an error.
const biyerJonnoEligible = (age: number): number | string => {
    const result = age >= 21 ? "You are eligible for marriage" : "You are not eligible for marriage";
    return result;
}
const result = biyerJonnoEligible(21);
console.log(result);

// nullish coalescing operator
const user = "apurbo";
const ans = user ?? "guest";
console.log(ans);
const isAuthenticated = "";

const resultWithTernary = isAuthenticated ? isAuthenticated : "You are guest !";

const resultWithNulish = isAuthenticated ?? '"You are guest !';
console.log(resultWithTernary);
console.log(resultWithNulish);