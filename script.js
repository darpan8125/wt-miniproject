$(document).ready(function() {

    $("#loginForm").submit(function(e) {
        e.preventDefault();

        let user = $("#username").val();
        let pass = $("#password").val();

        if(user === "admin" && pass === "1234") {
            $("#message").text("Login Successful!").css("color", "green");
        } else {
            $("#message").text("Invalid Credentials!").css("color", "red");
        }
    });

});