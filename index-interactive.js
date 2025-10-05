const form = document.getElementById('form');
const Name = document.getElementById('Name');
const Card = document.getElementById('Card');
const date = document.getElementById('date');
const CVC = document.getElementById('CVC');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    checkInputs();
});

function checkInputs() {
    const NameValue = Name.value.trim();
    const CardValue = Card.value.trim();
    const dateValue = date.value.trim();
    const CVCValue = CVC.value.trim();

    if(NameValue === '') {
        setError(Name, "Can't be blank");
    } else {
        setSuccess(Name);
    };

     if(CardValue === '' || isNaN(CardValue)) {
        setError(Card, "Wrong format, numbers only");
    } else {
        setSuccess(Card);
    };

     if(dateValue === '') {
        setError(date, "Can't be blank");
    } else {
        setSuccess(date);
    };

     if(CVCValue === '') {
        setError(CVC, "Can't be blank");
    } else {
        setSuccess(CVC);
    };
}

function setError(input, message) {
    const formControl = input.parentElement;
    const small = formControl.querySelector('small');

    small.innerText = message;
    formControl.className = 'form-control error'

}

function setSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success'
}
