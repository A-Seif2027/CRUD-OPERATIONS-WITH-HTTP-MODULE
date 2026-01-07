import fs from "fs";


export const getUsers= ()=>{
    const readStream = fs.createReadStream("users.json");
    let data = "";

    readStream.on("data", (chunk) => {
        data += chunk;
    });

    readStream.on("end", () => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(data);
    });
}