import fs from "fs";


export const getUserById= ()=>{
    const id = Number(url.split("/")[2]);
            let users = "";
    
            const readStream = fs.createReadStream("users.json");
            readStream.on("data", (chunk) => {
                users += chunk;
            });
    
            readStream.on("end", () => {
                try {
                    users = JSON.parse(users);
                } catch (err) {
                    res.writeHead(500, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ error: err.message }));
                }
    
                const user = users.find((u) => u.id === id);
    
                if (!user) {
                    res.writeHead(404, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ message: "user not found" }));
                }
    
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify(user));
            });
}