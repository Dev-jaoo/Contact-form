document.addEventListener('DOMContentLoaded', function(){

    const form = document.getElementById('form')

    const inputFirstName = document.getElementById('first-name')
    const inputLastName = document.getElementById('last-name')

    const spanErrorName = document.querySelector('.span-error-name')
    const spanErrorLastName = document.querySelector('.span-error-lastName')

    const inputEmail = document.getElementById('email')
    const spanErrorEmail = document.querySelector('.span-error-email')

    const inputRadio = document.querySelectorAll('input[type="radio"]')
    const spanErrorRadio = document.querySelector('.span-error-queryType')

    const inputArea = document.getElementById('message')
    const spanErrorMessageArea = document.querySelector('.span-error-messageArea')

    const inputCheckBox = document.getElementById('consent')
    const spanErrorConsent = document.querySelector('.span-error-consent')

    const successMessage = document.querySelector('.success-message')

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



    form.addEventListener('submit', function(e){
        e.preventDefault()

        const inputFirstName_value = inputFirstName.value.trim()
        const inputLastName_value = inputLastName.value.trim()

        const inputEmail_value = inputEmail.value.trim()

        const inputArea_value = inputArea.value.trim()


        if(inputFirstName_value == ''){
             spanErrorName.style.display = 'block'
             inputFirstName.style.borderColor = 'hsl(0, 66%, 54%)'
        }

        if(inputLastName_value == ''){
            spanErrorLastName.style.display = 'block'
            inputLastName.style.borderColor = 'hsl(0, 66%, 54%)'
        }


        if(!emailRegex.test(inputEmail_value) || inputArea_value == ''){
            spanErrorEmail.style.display = 'block'
            inputEmail.style.borderColor = 'hsl(0, 66%, 54%)'
        }


        if(!inputRadio[0].checked && !inputRadio[1].checked){
            spanErrorRadio.style.display = 'block'
        }


        if(inputArea_value == ''){
            inputArea.style.borderColor = 'hsl(0, 66%, 54%)'
            spanErrorMessageArea.style.display = 'block'
        }


        if(!inputCheckBox.checked){
            spanErrorConsent.style.display = 'block'
        }

        if(inputFirstName_value && inputLastName_value && inputEmail_value
            && inputArea_value && (inputRadio[0].checked || inputRadio[1].checked)
            && inputCheckBox.checked
        ){
            successMessage.style.display = 'block'
            form.reset()
            setTimeout(function() {
                successMessage.style.display = 'none'
            }, 5000);
        }
    })


    function clearError(input){

        if(input == inputFirstName){
            input.addEventListener('input', function(){
                spanErrorName.style.display = 'none';
                inputFirstName.style.borderColor = '';
            })
        }
        else if( input == inputLastName){
            input.addEventListener('input', function(){
                spanErrorLastName.style.display = 'none'
                inputLastName.style.borderColor = ''
            })
        }
        else if(input == inputEmail){
            input.addEventListener('input', function(){
                spanErrorEmail.style.display = 'none'
                inputEmail.style.borderColor = ''
            })
         }
        else if(input == inputRadio){
              input.forEach(e => {
                e.addEventListener('change', function(){
                    spanErrorRadio.style.display = 'none'
                });
            })
         }
         else if(input == inputArea){
              input.addEventListener('input', function(){
                spanErrorMessageArea.style.display = 'none'
                inputArea.style.borderColor = ''
            })
         }
         else if(input == inputCheckBox){
            input.addEventListener('change', function(){
                spanErrorConsent.style.display = 'none'
            })
         }
    }

    clearError(inputFirstName)
    clearError(inputLastName)
    clearError(inputEmail)
    clearError(inputRadio)
    clearError(inputArea)
    clearError(inputCheckBox)
})


