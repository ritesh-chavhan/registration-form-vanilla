function handleSubmit(event) {
    event.preventDefault(); 

    // Full Name
    const name = document.getElementById('Fullname').value;
    document.getElementById('name-data').innerText = `Full Name: ${name}`;
    
    // Date of Birth
    const dob = document.getElementById('bday').value;
    document.getElementById('birthday').innerText = `Date of Birth: ${dob}`;

    //gender
       const genderInputs = document.getElementsByName('gender');
    let selectedGender = '';
    for (const input of genderInputs) {
        if (input.checked) {
            selectedGender = input.value;
            break;
        }
    }
    document.getElementById('user-gender').innerText = `User Gender: ${selectedGender}`;

    //mobile number
     const mobile = document.getElementById('mobilenumber').value;
    document.getElementById('user-number').innerText = `User Mobile Number: ${mobile}`;

    //email
        const email = document.getElementById('email').value;
    document.getElementById('user-email').innerText = `User Email: ${email}`;    


    //address
           const address = document.getElementById('address').value;
    document.getElementById('user-address').innerText = `User Address: ${address}`;    

    //pincode
            const pincode = document.getElementById('pincode').value;
    document.getElementById('user-pincode').innerText = `User Pincode: ${pincode}`;    


    //city
             const city = document.getElementById('city').value;
    document.getElementById('user-city').innerText = `User City: ${city}`;    

    //state
              const state = document.getElementById('state').value;
    document.getElementById('user-state').innerText = `User State: ${state}`;    


    // Clear inputs
     document.getElementById('Fullname').value = '';
    document.getElementById('bday').value = '';
    document.getElementById('mobilenumber').value = '';
    document.getElementById('email').value = '';
    document.getElementById('address').value = '';
    document.getElementById('pincode').value = '';
    document.getElementById('city').value = '';
    document.getElementById('state').value = '';
    
    for (const input of genderInputs) {
        input.checked = false;
    }

}
