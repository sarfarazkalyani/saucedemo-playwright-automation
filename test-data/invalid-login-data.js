export const invalidLogins = [
    {
        testName: "TC02 - Incorrect password is rejected - @regression",
        username: "standard_user",
        password: "wrong_password",
        expectedError: "Epic sadface: Username and password do not match any user in this service"
    },

    {
        testName: "TC03 - Locked-out user cannot log in - @regression",
        username: "locked_out_user",
        password: "secret_sauce",
        expectedError: "Epic sadface: Sorry, this user has been locked out."
    },

    {
        testName: "TC04 - Blank username is not accepted - @regression",
        username: "",
        password: "secret_sauce",
        expectedError: "Epic sadface: Username is required"
    }
];