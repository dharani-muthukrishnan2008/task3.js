let PIN="1234";
let balance=1000;
let user=prompt("Enter the PIN number:","1234");
if(user===PIN){
    let choice=prompt("choose an option:1. withdraw,2. deposit,3. check balance");

if(choice=="1"){
    let amount=prompt("Enter the withdrawl amount: ");
    alert("your amount is withdrawl successfully!");
}
if(choice=="2"){
    let amount=prompt("Enter the deposit amount: ");
    alert("your amount is deposited successfully!");
}
if(choice=="3"){
    let amount=alert("your current balance is: 800");
}
}
else{
    alert("Invalid PIN");
}