let income=prompt("Enter your monthly income:","5000");
income=Number(income);
let rent=prompt("Enter your rent:","2000");
rent=Number(rent);
let groceries=prompt("Enter your groceries:","1500");
groceries=Number(groceries);
let transport=prompt("enter your transport:","1000");
transport=Number(transport);
let totalexpense =rent+groceries+transport;
let remainingbalance=income-totalexpense;
let percentagespent=(totalexpense/income)*100;
let msg;
if(totalexpense>income){
    msg="Overspending";
}
else{
    msg="Within budget";
}
alert("Total Expenses:"+totalexpense+"\nRemaining Balance:"+remainingbalance+"\nPercentage Spent:"+percentagespent.toFixed(2)+"%"+"\nMsg:"+msg);