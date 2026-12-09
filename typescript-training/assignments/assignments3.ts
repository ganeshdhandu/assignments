let customerName: string = "John Doe";
let creditScore: number = 720;
let income: number = 55000.0;
let isEmployed: boolean = true;
let debtToIncomeRatio: number = 35.0;

console.log(`Customer Name: ${customerName}`);

if (creditScore > 750) {

    console.log("Loan is automatically approved");

} else if (creditScore >= 650 && creditScore <= 750) {

    console.log("Additional checks are performed");

    if (income >= 50000) {

        console.log("Income condition passed");

        if (isEmployed == true) {

            console.log("Employment condition passed");

            if (debtToIncomeRatio < 40) {

                console.log("Loan Approved");

            } else {

                console.log("Loan Denied");

            }

        } else {

            console.log("Loan Denied");

        }

    } else {

        console.log("Loan Denied");

    }

} else {

    console.log("Loan Denied");

}