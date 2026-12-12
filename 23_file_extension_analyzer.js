const prompt = require("prompt-sync")();
function analyzer(filename){
    var dot = filename.lastIndexOf(".")
    if (dot == -1 || dot == filename.length - 1){
        console.log("No extension found");
        return;
    }
    var filename = filename.slice(0,dot);
    var extension = filename.slice(dot).toLowerCase();
    var type = "";

    if (extension == ".jpg" || extension == ".png"){
        type = "Image";
    }
    else if (extension == ".pdf" || extension == ".docx" || extension == ".txt"){
        type = "Document";
    }
    else if (extension == ".mp4" || extension == ".mkv"){
        type = "Video";
    }
    else if (extension == ".mp3" || extension == ".wav"){
        type = "Audio";
    }
    else{
        type = "Unknown file type";
    }
    console.log("File name:", file_name);
    console.log("Extension:", extension);
    console.log("File type:", type);
}
const filename_1 = prompt("Enter filename: ");
analyzer(filename_1);