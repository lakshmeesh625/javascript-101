function randomPasswordGenerator(length, includeUppercase, includeLowercase, includeNumbers, includeSpecialChars) {
    let uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    let numberChars = '0123456789';
    let specialChars = '!@#$%^&*()_+[]{}|;:,.<>?';


    let allowedChars = '';
    let password = '';



    if (length <= 0) {
        return 'Password length must be greater than 0';
    }
    if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSpecialChars) {
        return 'At least one character type must be selected';
    }

    
    if (includeUppercase) {
        allowedChars += uppercaseChars;
    }
    if (includeLowercase) {
        allowedChars += lowercaseChars;
    }
    if (includeNumbers) {
        allowedChars += numberChars;
    }
    if (includeSpecialChars) {
        allowedChars += specialChars;
    }

    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    return password;
}





console.log(randomPasswordGenerator(12, true, true, true, true)); // Example usage





