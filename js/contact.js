let feedbackForm = document.getElementById("feedbackForm");

let successMessage = document.getElementById("successMessage");



feedbackForm.addEventListener("submit", function(event){

    event.preventDefault();



    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let message = document.getElementById("message").value;



    /* Store data in object */

    let feedbackData = {

        username: name,
        useremail: email,
        usermessage: message

    };

    /* Save in localStorage */

    localStorage.setItem(
        "feedback",
        JSON.stringify(feedbackData)
    );

    successMessage.textContent =
        "Feedback Submitted Successfully!";
    /* Reset Form */
    feedbackForm.reset();

});