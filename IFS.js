



// Función que simula un control de acceso basado en roles de usuario
// Recibe un usuario y datos, y decide si conceder acceso o no
function getData(user, data) {
    // Si el usuario es "admin", concede acceso completo
    if (user === "admin") {
        console.log("Access granted data:", data);
        return data;
    // Si el usuario es "moderator", concede acceso pero con mensaje específico
    } else if (user === "moderator") {
        console.log("Access granted for user: moderator");
        return data;
    // Si el usuario es "guest", deniega acceso
    } else if (user === "guest") {
        console.log("Access denied for user: guest");
        return null;
    // Para cualquier otro usuario no reconocido, deniega acceso
    } else {
        console.log("User not recognized, access denied");
        return null;
    }
}

getData("admin", "secret data"); // Access granted data: secret data
getData("moderator", "secret data"); // Access granted for user: moderator
getData("guest", "secret data"); // Access denied for user: guest


// La funcion getData mezcla control de acceso con el objeto, haciendo el código más acoplado y dificil de mantener

// Cada nuevo rol o regla requiere editar la funcion directamente

// Cada objeto necesitaria su propia funcion de control

// hay que llamar explicitamente a la funcion

// expone el objeto y requiere disciplina para no accederlo directamente