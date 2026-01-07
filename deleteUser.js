import fs from "fs";



export const deleteUser= ()=>{
    const id = Number(url.split("/")[2]);
    let users = "";

    const readStream = fs.createReadStream("users.json");
    readStream.on("data", (chunk) => {
        users += chunk;
    });

    readStream.on("end", () => {
        users = JSON.parse(users);

        const index = users.findIndex((u) => u.id === id);
        if (index === -1) {
            res.writeHead(404, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ message: "User not found" }));
        }

        users.splice(index, 1);

        const writeStream = fs.createWriteStream("users.json");
        writeStream.write(JSON.stringify(users));

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "User deleted" }));
    });

}