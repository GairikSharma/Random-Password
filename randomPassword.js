const passwordContainer = document.getElementById("__password_container");

const generateRandomPassword = (noOfdigits) => {
  let result = "";

  for (i = 0; i < noOfdigits; i++) {
    let tempCode = 48 + Math.floor(Math.random() * (122 - 48));
    if ((tempCode > 90 && tempCode < 97) || (tempCode > 57 && tempCode < 65))
      tempCode += 7;

    result += String.fromCharCode(tempCode);
  }
  passwordContainer.innerHTML = result;
};
