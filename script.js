function validate(e){
    e.preventDefault();
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    const age = document.getElementById('age').value;
    var msgBox = document.getElementById('message')
    let message = '';
    if(email === '') {
        message = 'Please enter an email.'
        msgBox.style.color = 'red';
    } else if (pass === '') {
        message = 'Password must be at least 8 characters.';
        msgBox.style.color = 'red';
    } else if (age === '') {
        message = 'Age must be between 9 to 25.';
        msgBox.style.color = 'red';
    }else {
        message = 'Login Successful!';
        msgBox.style.color = 'yellow';
    }
    document.getElementById('message').innerText = message;
}