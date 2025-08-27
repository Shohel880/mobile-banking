
document.getElementById("cash-out-section").style.display = "none";
document.getElementById("transfer-section").style.display = "none";
document.getElementById("add-money").addEventListener("click", function (event) {
    document.getElementById("add-money-section").style.display = "block";
    document.getElementById("cash-out-section").style.display = "none";
    document.getElementById("transfer-section").style.display = "none";
});
document.getElementById("cash-out").addEventListener("click", function (event) {
    document.getElementById("cash-out-section").style.display = "block";
    document.getElementById("add-money-section").style.display = "none";
    document.getElementById("transfer-section").style.display = "none";
});
document.getElementById("transfer").addEventListener("click", function (event) {
    document.getElementById("transfer-section").style.display = "block";
    document.getElementById("add-money-section").style.display = "none";
    document.getElementById("cash-out-section").style.display = "none";
});


document.getElementById("add-money-button").addEventListener("click",
    function (event) {
        event.preventDefault();
        const addMoneyAccount = document.getElementById("add-money-number").value;
        const addMoneyPin = document.getElementById("add-money-pin").value;
        const convertAddMoneyPin = parseInt(addMoneyPin);
        const addMoneyAmount = document.getElementById("add-money-amount").value;
        const convertAddMoneyAmount = parseFloat(addMoneyAmount);
        const mainBalance = document.getElementById("main-balance").innerText;
        const convertMainBalance = parseFloat(mainBalance);

        if (addMoneyAccount.length === 11) {
            if (convertAddMoneyPin === 1234) {
                const sum = convertMainBalance + convertAddMoneyAmount;
                document.getElementById("main-balance").innerText = sum;
            }
            else {
                alert("Please Enter Valid PIN");
            }
        }
        else {
            alert("Please Enter Valid Account Number");
        }
    });



document.getElementById("cash-out-button").addEventListener("click",
    function (event) {
        event.preventDefault();
        const transferAccount = document.getElementById("cash-out-number").value;
        const transferPin = document.getElementById("cash-out-pin").value;
        const converttransferPin = parseInt(transferPin);
        const transferAmount = document.getElementById("cash-out-amount").value;
        const converttransferAmount = parseFloat(transferAmount);
        const transferBalance = document.getElementById("main-balance").innerText;
        const converttransferMainBalance = parseFloat(transferBalance);

        if (transferAccount.length === 11) {
            if (converttransferPin === 1234) {
                const sub = converttransferMainBalance - converttransferAmount;
                document.getElementById(converttransferMainBalance).innerText = sub;
            }
            else {
                alert("Please Enter Valid PIN");
            }
        }
        else {
            alert("Please Enter Valid Account Number");
        }
    });

    
document.getElementById("transfer-button").addEventListener("click",
    function (event) {
        event.preventDefault();
        const addMoneyAccount = document.getElementById("transfer-number").value;
        const addMoneyPin = document.getElementById("transfer-pin").value;
        const convertAddMoneyPin = parseInt(addMoneyPin);
        console.log(convertAddMoneyPin);
        const addMoneyAmount = document.getElementById("transfer-amount").value;
        const convertAddMoneyAmount = parseFloat(addMoneyAmount);
        console.log(convertAddMoneyAmount);
        const mainBalance = document.getElementById("main-balance").innerText;
        const convertMainBalance = parseFloat(mainBalance);

        if (addMoneyAccount.length === 11) {
            if (convertAddMoneyPin === 1234) {
                const sum = convertMainBalance - convertAddMoneyAmount;
                document.getElementById("main-balance").innerText = sum;
            }
            else {
                alert("Please Enter Valid PIN");
            }
        }
        else {
            alert("Please Enter Valid Account Number");
        }
    });