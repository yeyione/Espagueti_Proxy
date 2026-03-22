function getData(user, data) {
    if (user === "admin") {
        console.log("Access granted data:", data);
        return data;
    } else if (user === "moderator") {
        console.log("Access granted for user: moderator");
        return data;
    } else if (user === "guest") {
        console.log("Access denied for user: guest");
        return null;
    } else {
        console.log("User not recognized, access denied");
        return null;
    }
}

getData("admin", "secret data"); // Access granted data: secret data
getData("moderator", "secret data"); // Access granted for user: moderator
getData("guest", "secret data"); // Access denied for user: guest