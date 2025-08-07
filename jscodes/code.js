/*
author: meenakchi
    date:   7/8/2024
    class:  DIT/1a/05
    file:   my js code for all three html pages*/
    
    /* js feature - countdown */
function countdown() {
  const targetDate = new Date("2024-10-27T00:00:00").getTime(); // target date october 27 th 2024
  const now = new Date().getTime();
  const difference = targetDate - now;
  /* calcualting remaining days hours minute and seconds*/
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);
  /* display time in respective containers*/
  document.getElementById("date").textContent = `${days} days`;
  document.getElementById("wday").textContent = `${hours} hours`;
  document.getElementById("time").textContent = `${minutes} min ${seconds} sec`;
}

// Start the countdown when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
  countdown(); 
  setInterval(countdown, 1000); 
});
/*js feature-- form further validation */
/* i am creating a function called validate to check for blank spaces and@ sign in emails*/
function validate() {
    var name = document.getElementById("name");
    var email = document.getElementById("email");
    var message = document.getElementById("message");
    var userType = document.querySelector('input[name="userType"]:checked');
    
    if (name.value.trim() == "") {
        window.alert("Please provide your name!");
        name.focus();
        return false;
    }
    
    if (email.value.trim() == "") {
        window.alert("Please provide your Email!");
        email.focus();
        return false;
    }
   
    if (message.value.trim() == "") {
        window.alert("Please provide your message!");
        message.focus(); // message.focus--changes cursor type to ready to type
        return false;
    }
    
    if (!userType) {
        window.alert("Please select your user type!");
        return false;
    }

    if (email.value.indexOf('@') == -1 || email.value.indexOf('.') == -1) {
        window.alert("Please provide a valid Email address!");
        email.focus();
        return false;
    }
    return true;
}

/*js feature displays user inputs after submission */
   //event listener added- it waits for the domcontent to be loaded to run the function()
   document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('messageForm');
    const formResult = document.getElementById('formResult');
    const submissionDetails = document.getElementById('submissionDetails');
    // event listener added - waits for the user to press submit button to run function (e) which isto prevent form from submitting
    form.addEventListener('submit', function(e) {
        e.preventDefault();  // Prevent the form from actually submitting

        // running the validate() function and if true, collects form data
        if (validate()) {
            // Collect form data if validation is done and accepted
            var name = document.getElementById("name").value;
            var email = document.getElementById("email").value;
            var phone = document.getElementById("phone").value;
            var message = document.getElementById("message").value;
            var userType = document.querySelector('input[name="userType"]:checked').value;

            // Display the submitted information
            //the values of the ids are inserted into the paragraph element not provided under phone number ensures that if that line
            //is undefined null 0 or false it will display not provided
            submissionDetails.innerHTML = `
                <p>Full Name: ${name}</p>
                <p>Email: ${email}</p>
                <p>Phone:  ${phone || 'Not provided'}</p> 
                <p>Message:  ${message}</p>
                <p>You are:  ${userType}</p>
            `;
 
            // Hide the form and show the result
            form.style.display = 'none';
            formResult.style.display = 'block';
        }
    });
});


  
/* js feature- timeline show or hide description button*/
window.onload = function() {
  var toggleButtons = document.getElementsByClassName('toggle-description');
  var descriptions = document.querySelectorAll('.timeline-content p');/*returns all elements that match the specified selector, not just the first one.*/


  // Hide all descriptions initially
  // .foreach is a method 
  descriptions.forEach(function(desc) {
      desc.style.display = 'none';
  });

  for (var i = 0; i < toggleButtons.length; i++) {
    toggleButtons[i].addEventListener('click', function() {
      var description = this.parentElement.querySelector('p');
      
      if (description.style.display === 'none') {
        description.style.display = 'block';
        this.textContent = 'Hide Description';
      } else {
        description.style.display = 'none';
        this.textContent = 'Show Description';
      }
    });
  }
};

 /*js feature- modal*/
// this one gets the modal 
var modal = document.getElementById("myModal");

// this one is for the modal button thaat opens the modal
var btn = document.getElementById("myBtn");
// close button 
var div = document.getElementsByClassName("close")[0];

// When the user clicks on the button, open the modal
btn.onclick = function() {
  modal.style.display = "block";
}

// When the user clicks on (x), close the modal
div.onclick = function() {
  modal.style.display = "none";
}


