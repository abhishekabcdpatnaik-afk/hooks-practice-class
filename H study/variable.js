const accountID = 144533
let accountEmail = "abhishek@google.com"
var accountpassword = "12345"
accountCity = "Cuttack"
let accountState;

// accountID = 2 not allowed

accountEmail = "ankit@google.com"
accountpassword = "21212121"
accountCity = "Bhubaneswar"

console.log(accountID);

/*

Prefer not to use var
because of issue in block scope and functional scope

*/



console.table([accountID, accountEmail, accountpassword, accountCity, accountState]);