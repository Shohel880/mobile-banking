document.getElementById("login-button").addEventListener("click",
    function (event) {
        event.preventDefault();
        const accountNumber = document.getElementById("account-number").value;
        const pinNumber = document.getElementById("pin-number").value;
        const convertPin = parseInt(pinNumber);

        if (accountNumber.length ===11){
            if (convertPin ===1234){
                window.location.href ="index2.html";
            }
            else{
                alert("Login failed! please check your PIN");
            }}
        else{
            alert("Login failed! please check your Account number");
            }
    });