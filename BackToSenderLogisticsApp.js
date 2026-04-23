const prompt = require("prompt-sync")();

function BackToSenderLogisticsApp() {

    let collectionRate = prompt("Enter the number of successful deliveries (in percentages): ");
    let amountPerParcel = prompt("Enter the amount per parcel: ");
    let basePayment = prompt("Enter the base payment: ");

    if (collectionRate < 50) {
        amountPerParcel = 160;
    } 
    else if (collectionRate >= 50 && collectionRate <= 59) {
        amountPerParcel = 200;
    } 
    else if (collectionRate >= 60 && collectionRate <= 69) {
        amountPerParcel = 250;
    } 
    else {
        amountPerParcel = 500;
    }

    let totalPayment = (collectionRate / 100) * amountPerParcel + parseFloat(basePayment);
    console.log(`Total Payment: ${totalPayment.toFixed(2)}`);

    
}
BackToSenderLogisticsApp();