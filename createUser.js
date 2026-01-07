import fs from "fs";


export const createUser= ()=>{
            let body = "";
    
            req.on("data", (chunk) => {
                body += chunk;
            });
    
            req.on("end", () => {
                let newUser;
                try {
                    newUser = JSON.parse(body);
                } catch (err) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ message: "Invalid JSON" }));
                }
    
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
    
                    const userExists = users.find(
                        (u) => u.email === newUser.email
                    );
    
                    if (userExists) {
                        res.writeHead(409, { "Content-Type": "application/json" });
                        return res.end(JSON.stringify({ message: "User already exists" }));
                    }
    
                    newUser.id = users.length
                        ? users[users.length - 1].id + 1
                        : 1;
    
                    users.push(newUser);
    
                    const writeStream = fs.createWriteStream("users.json");
                    writeStream.write(JSON.stringify(users));
    
                    res.writeHead(201, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ message: "User created", user: newUser }));
                });
            });
    
}