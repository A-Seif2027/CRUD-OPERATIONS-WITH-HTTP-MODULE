import http from "http";

import { getUsers } from "./getUsers.js";
import { createUser } from "./createUser.js";
import { updateUser } from "./updateUser.js";
import { deleteUser } from "./deleteUser.js";
import { getUserById } from "./GetUserById.js";

const port = 4000;

const server = http.createServer((req, res) => {
    const { method, url } = req;

    //GET ALL USERS
    if (method === "GET" && url === "/users") {
        getUsers()
    }

    // GET USER BY ID
    // /users/id
    else if (method === "GET" && url.startsWith("/users/")) {
        getUserById()
    }

    // CREATE USER
    // POST /users

    else if (method === "POST" && url === "/users") {
        createUser()
    }

    // UPDATE USER
    // PATCH /users
    else if (method === "PATCH" && url === "/users") {
        updateUser()
    }

    // Delete USER
    // Delete/users/1
    else if (method === "DELETE" && url.startsWith("/users/")) {
        deleteUser()
    }

    // Not Found
    else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Route not found" }));
    }
});

server.listen(port, () => {
    console.log(`Server running on port ${port} ✌️😎`);
});
