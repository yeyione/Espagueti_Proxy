
// Define a database object with confidential data

const dataBase = {

    data:"data confidential"

};

// User roles that are allowed to access the confidential data

const userAllowed = ["admin", "moderator"];

  
  

// Create a Proxy to control access to the database object

const dataBaseProtected = new Proxy(dataBase, {

  

    // The get trap is called when a property is accessed on the proxy

    get(target, property, context) {

        const user = context.user; // Get the user from the context of the call

  
  

        // Check if the user is in the allowed list and return the data if access is granted, otherwise return null

  

        if (userAllowed.includes(user)){ // Check if the user is in the allowed list

            console.log('Access Allowed for user: ${user}'); // Log access granted message

            return target[property]; // Return the requested property from the target object

  
  

            // If the user is not in the allowed list, log access denied message and return null

        } else { // Log access denied message

            console.log('Access Denied for user: ${user}'); // Log access denied message

            return null; // Return null to indicate access denied

  

        }

    }

});

  
  

// Test the proxy with different user roles to see the access control in action

const admin = { user: "admin" }; // Create an admin user object with the role "admin"

const moderator = { user: "moderator" }; // Create a moderator user object with the role "moderator"

const guest = { user: "guest" }; // Create a guest user object with the role "guest"

  

// Call the data property on the proxy with different user contexts to test access control

console.log(dataBaseProtected.data.call(admin)); // Access Allowed for user: admin

console.log(dataBaseProtected.data.call(moderator)); // Access Allowed for user: moderator

console.log(dataBaseProtected.data.call(guest)); // Access Denied for user: guest

  

// Add a new user role to the allowed list and test access again

userAllowed.push("supervisor"); // Add "supervisor" to the allowed user roles

  
  

// Test access for the new user role "supervisor" to see if access is granted

const supervisor = { user: "supervisor" }; // Create a supervisor user object with the role "supervisor"

console.log(dataBaseProtected.data.call(supervisor)); // Access Allowed for user: supervisor