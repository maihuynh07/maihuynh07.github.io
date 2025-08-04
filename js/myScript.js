function sendEmail(){
            var name = document.getElementById("name").value;
            var email = document.getElementById("email").value; 
            var message = document.getElementById("message").value;

            var subject = encodeURIComponent('Contact from '+name);
            var body = encodeURIComponent('Name: '+name+'\nEmail: '+email+'\nMessage: '+message);
            
            window.location.href='mailto:nguyenthiphuc.ptit@gmail.com?subject='+subject+'&body='+body;

        }