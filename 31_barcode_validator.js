const prompt =require("prompt-sync")()
function validation(){
    const user = prompt("Enter the product barcode please: ");
    if (user.length != 8 ){
        console.log("Paasword is not valid: ");
        return 
    }
    for (var x = 0 ; x < user.length ; x++){
        if (user[x] < "0" || user[x] > "9" ){
            console.log ("Barcode is not valid")
            return 
        }
    }

}
validation()
