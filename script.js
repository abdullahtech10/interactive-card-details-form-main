const form = document.querySelector('form')
const cvcInput = form.elements.cvc
const cardholderInput = form.elements.cardholder
const CardNumberInput = form.elements.cardNumber
const yearInput = form.elements.year
const monthInput = form.elements.month

const cardNumDisplay = document.querySelector('.card-num-display')
const cardNameDisplay = document.querySelector('.card-name-display')
// const cardExpiryDisplay = document.querySelector('.card-expiry-display')
const monthDisplay = document.querySelector('.month-display')
const yearDisplay = document.querySelector('.year-display')
const cardCvcDisplay = document.querySelector('.card-cvc-display')

CardNumberInput.addEventListener('input',(e)=>{
    let rawValue = e.target.value.replace(/\D/g, "")
    rawValue = rawValue.slice(0, 16)
    let formatted = rawValue.replace(/(.{4})/g, "$1 ").trim()
    e.target.value = formatted
    cardNumDisplay.textContent = formatted || '0000 0000 0000 0000'
})

cardholderInput.addEventListener('input', ()=>{
    cardNameDisplay.textContent  = cardholderInput.value || "JANE APPLESEED"
})

monthInput.addEventListener('input', ()=>{
    let month = monthInput.value.replace(/\D/g, "").slice(0,2)
    monthDisplay.textContent = monthInput.value || '00'
})

yearInput.addEventListener('input', ()=>{
    let year = yearInput.value.replace(/\D/g, "").slice(0,2)
    yearDisplay.textContent = year || '00'
})

cvcInput.addEventListener('input',  ()=>{
    cardCvcDisplay.textContent = cvcInput.value || '000'
})




form.addEventListener('submit', (e) => {
    e.preventDefault()
    let hasError = false

    //card holder name
    const cardHolderName = form.elements.cardholder.value.trim()

    let cardholderError = ''
    if (!cardHolderName) {
        cardholderError = 'name cannnot be blank'
        cardholderInput.classList.add('error')
        hasError = true
    } else if (cardHolderName.length < 6) {
        cardholderError = 'name must be greater than 6'
        hasError = true
        cardholderInput.classList.add('error')
    } else {
        cardholderInput.classList.remove('error')
        cardholderInput.classList.add('success')
    }

    document.getElementById('name-error-message').textContent = cardholderError

    //card number

    const CardNumberValue = CardNumberInput.value.replace(/\s/g, "")
    let CardNumberError = ''

    if (!CardNumberValue) {
        CardNumberError = 'card number cannot be blank'
        CardNumberInput.classList.add('error')
        hasError = true
    } else if (CardNumberValue.length !== 16 ) {
        CardNumberError = 'must have 16 digit'
        CardNumberInput.classList.add('error')
        hasError = true
    }else if( !/^\d+$/.test(CardNumberValue)){
        CardNumberInput.classList.add('error')
        CardNumberError = 'wrong format, numbers only'
        hasError = true

    }else {
        CardNumberInput.classList.remove('error')
        CardNumberInput.classList.add('success')
    }
    document.getElementById('num-error-message').textContent = CardNumberError


    //expiry date


    let year = yearInput.value.trim()
    let month = monthInput.value.trim()

    const now = new Date()
    const currentYear = now.getFullYear()
    const currentMonth = now.getMonth() + 1

    let dateError = ''

    month = month.replace(/\D/g, "").slice(0, 2)
    year = year.replace(/\D/g, "").slice(0, 2)

    if (month === '' || year === '') {
        dateError = 'cannot be blank'
        hasError = true
        yearInput.classList.add('error')
        monthInput.classList.add('error')
    }
    //check valid month
    else if (parseInt(month) < 1 || parseInt(month) > 12) {
        dateError = 'invalid month'
        hasError = true
        monthInput.classList.add('error')
    } else {
        const fullYear = parseInt('20' + year)

        if (fullYear < currentYear ||
            (fullYear === currentYear && parseInt(month) < currentMonth)
        ) {
            dateError = 'card has expired'
            hasError = true
            monthInput.classList.add('error')
            yearInput.classList.add('error')
        } else {
            monthInput.classList.remove('error')
            yearInput.classList.remove('error')
            monthInput.classList.add('success')
            yearInput.classList.add('success')
        }
    }
    document.getElementById('exp-error-message').textContent = dateError


    //cvc 

    const cvCode = cvcInput.value.trim()

    let cvcError = ''

    if (!cvCode) {
        cvcError = 'cannot be blank'
        hasError = true
        cvcInput.classList.add('error')
    } else if (cvCode.length !== 3 || !/^\d+$/.test(cvCode)) {
        cvcError = 'it must be 3 digit'
        hasError = true
        cvcInput.classList.add('error')
    } else {
        cvcInput.classList.remove('error')
        cvcInput.classList.add('success')
    }
    document.getElementById('cvc-error-message').textContent = cvcError


    const submitBtn = document.querySelector('.btn1')
    const thankYou = document.querySelector('.thankyou-con')
    
    if (!hasError) {
        form.style.display = 'none'
        thankYou.style.display = 'block'
    }
    
    
    
    
    const continueBtn = document.querySelector('.btn2')
    
    continueBtn.addEventListener('click', ()=>{
        form.style.display = 'block'
        thankYou.style.display = 'none'
        document.querySelector('#cardholder').value = ''
        document.querySelector('#card-number').value = ''
        document.querySelector('#month').value = ''
        document.querySelector('#year').value = ''
        document.querySelector('#cvc').value = ''
    
        document.getElementById('name-error-message').textContent = ''
        document.getElementById('num-error-message').textContent = ''
        document.getElementById('exp-error-message').textContent = ''
        document.getElementById('cvc-error-message').textContent = ''
    
        cardNameDisplay.textContent = "JANE APPLESEED"
        cardNumDisplay.textContent = '0000 0000 0000 0000'
        monthDisplay.textContent = '00'
        yearDisplay.textContent = '00'
        cardCvcDisplay.textContent = '000'
    
        document.querySelector('#cardholder').classList.remove('error', 'success')
        document.querySelector('#card-number').classList.remove('error', 'success')
        document.querySelector('#month').classList.remove('error', 'success')
        document.querySelector('#year').classList.remove('error', 'success')
        document.querySelector('#cvc').classList.remove('error', 'success')
    
    })
})



