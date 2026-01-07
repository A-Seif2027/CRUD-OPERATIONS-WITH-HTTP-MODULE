import fs from "fs";

export const updateUser=()=>{
    let body = "";

    req.on("data", (chunk) => {
        body += chunk;
    });

    req.on("end", () => {
        let updateData;
        try {
            updateData = JSON.parse(body);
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
            users = JSON.parse(users);

            let found = false;
            users = users.map((user) => {
                if (user.id === updateData.id) {
                    found = true;
                    return { ...user, ...updateData };
                }
                return user;
            });

            if (!found) {
                res.writeHead(404, { "Content-Type": "application/json" });
                return res.end(JSON.stringify({ message: "User not found" }));
            }

            const writeStream = fs.createWriteStream("users.json");
            writeStream.write(JSON.stringify(users));

            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "User updated", users }));
        });
    });

}