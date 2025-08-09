function validateName(name) {
    const regex = /^[A-Za-z\s]+$/;
    if (name.trim() === "") {
      return "Name cannot be empty";
    }
    if (!regex.test(name)) {
      return "Name can only contain letters and spaces";
    }
    return "";
  }
  
  function validateEmail(email) {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (email.trim() === "") {
      return "Email cannot be empty";
    }
    if (!regex.test(email)) {
      return "Invalid email format";
    }
    return "";
  }
  
  function validatePassword(password) {
    const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (password.trim() === "") {
      return "Password cannot be empty";
    }
    if (!regex.test(password)) {
      return "Password must be at least 8 characters long, contain an uppercase letter, and a number";
    }
    return "";
  }
  
  function validatePhone(phone) {
    const regex = /^[0-9]{10}$/;
    if (phone.trim() === "") {
      return "Phone number cannot be empty";
    }
    if (!regex.test(phone)) {
      return "Phone number must be 10 digits long";
    }
    return "";
  }
  
  function validateForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const phone = document.getElementById("phone").value;
  
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    const phoneError = validatePhone(phone);
  
    document.getElementById("nameError").textContent = nameError;
    document.getElementById("emailError").textContent = emailError;
    document.getElementById("passwordError").textContent = passwordError;
    document.getElementById("phoneError").textContent = phoneError;
  
    if (nameError === "" && emailError === "" && passwordError === "" && phoneError === "") {
      return true;
    }
  
    return false;
  }
  