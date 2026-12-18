const prompt = require("prompt-sync")()

function url(){
    const user = prompt("Please enter your website URL: ");
    if (!user.startsWith("http://") && !user.startsWith("https://")){
        console.log("That is not valid URL")
        return;
    }
    try {
        const website = new URL(user);
        const protocol = website.protocol.slice(0, -1);
        const domain = website.hostname;
        const path = website.pathname;
        const query = website.search.slice(1);
        console.log("Protocol: ", protocol);
        console.log("Domain: ", domain);
        console.log("Path: ", path);
        console.log("Query Parameters: ", query || "No query parameters");

    }
    catch(error){
        console.log("That is not valid URL");
    }
}

url()