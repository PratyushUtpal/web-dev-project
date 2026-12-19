// This function runs when the visitor clicks "Send Enquiry".
function checkForm() {
  // Step 1: read what the visitor typed.
  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var email = document.getElementById("email").value;
  var date = document.getElementById("date").value;
  var time = document.getElementById("time").value;
  var guests = document.getElementById("guests").value;
  var message = document.getElementById("message");

  // Step 2: check each field. If one is wrong, show a red message and stop.
  message.style.color = "red";
  if (name === "") {
    message.textContent = "Please enter your name.";
    return false;
  }
  if (phone.length !== 10 || isNaN(phone)) {
    message.textContent = "Phone number must be exactly 10 digits.";
    return false;
  }
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    message.textContent = "Please enter a valid email address.";
    return false;
  }
  if (date === "") {
    message.textContent = "Please choose a date.";
    return false;
  }
  if (time === "") {
    message.textContent = "Please choose a time.";
    return false;
  }
  if (guests === "") {
    message.textContent = "Please select the number of guests.";
    return false;
  }
  
  message.style.color = "green";
  message.textContent = "Thank you, " + name + "! We will call you on " + phone + " to confirm your table.";
  return false;
}
