const form = document.getElementById('form')
const masukinNamapertama = document.getElementById('inputnamapengguna')
const email_input = document.getElementById('masukinemail')
const peweh_input = document.getElementById('masukinPeweh')
const berulangpeweh_input = document.getElementById('peweh_input_ulang')
const pesan_error = document.getElementById('')

form.addEventListener('submit', (e) => {
    // e.preventDefault()
    let error = []
    if (masukinNamapertama){
        error = getSignupFormErrors(masukinNamapertama.value, email_input.value, peweh_input.value, berulangpeweh_input.value)
    }
    else {
        error = getLoginFormErrors(email_input.value, peweh_input.value)
    }

    if(error.length > 0){
        e.preventDefault()
        pesan_error.innerText = error.join(". ")
    }
})

function getSignupFormErrors(namaPertama, email, password, ulangPassword){
    let error = []

    if(namaPertama === '' || namaPertama === null){
        error.push('Nama dibutuhin')
        masukinNamapertama.parentElement.classList.add('incorrect')
    }

    if(email === '' || email === null){
        error.push('Email dibutuhin')
        email_input.parentElement.classList.add('incorrect')
    }

    if(password === '' || password === null){
        error.push('Password dibutuhin')
        peweh_input.parentElement.classList.add('incorrect')
    }
    if (berulangpeweh_input !== peweh_input){
        error.push('PEWEH NGGAK SAMA')
        peweh_input.parentElement.classList.add('incorrect')
        berulangpeweh_input.parentElement.classList.add('incorrect')
    }
    return error;
}

const semuaInput = [masukinNamapertama, email_input, peweh_input, berulangpeweh_input]
semuaInput.forEach(input => {
    input.addEventListener('input', () => {
        if (input.parentElement.classList.contains('incorrect')){
            input.parentElement.classList.remove('incorrect')
        }
    })
})