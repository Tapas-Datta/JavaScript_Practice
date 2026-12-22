const prompt = require("prompt-sync")();
function http_analyzer(){
    var http_list = [];
    var informational_count = 0;
    var success_count = 0;
    var redirection_count = 0;
    var client_count = 0;
    var server_count = 0;
    var invalid_count = 0;
    var total_valid = 0;
    for (var x = 0; x < 10; x++){
        const http = Number(prompt("Please, enter your code serially: "));
        http_list.push(http);
        if (http % 1 != 0 || http < 100 || http > 599){
            console.log("That is not a valid HTTP code");
            invalid_count += 1;
        }
        else if (http >= 100 && http < 200){
            informational_count += 1;
            console.log("Informational");
            total_valid += 1;
        }
        else if (http >= 200 && http < 300){
            success_count += 1;
            console.log("Success");
            total_valid += 1;
        }
        else if (http >= 300 && http < 400){
            redirection_count += 1;
            console.log("Redirection");
            total_valid += 1;
        }
        else if (http >= 400 && http < 500){
            client_count += 1;
            console.log("Client Error");
            total_valid += 1;
        }
        else if (http >= 500 && http < 600){
            server_count += 1;
            console.log("Server Error");
            total_valid += 1;
        }
    }
    var error_count = client_count + server_count;
    var error_rate = 0;
    if (total_valid > 0){
        error_rate = (error_count / total_valid) * 100;
    }
    console.log("\n===== HTTP ANALYSIS =====");
    console.log("Informational: ", informational_count);
    console.log("Success: ", success_count);
    console.log("Redirection: ", redirection_count);
    console.log("Client Errors: ", client_count);
    console.log("Server Errors: ", server_count);

    console.log("Invalid Codes: ", invalid_count);
    console.log("Total Valid Responses: ", total_valid);
    console.log("Error Rate: ", error_rate + "%");

    console.log("All HTTP Codes: ", http_list);
}

http_analyzer();