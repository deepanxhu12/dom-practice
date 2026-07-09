let form = document.querySelector('form');
let imageInput = document.querySelector('.imageInput');
let uploadImage = document.querySelector('.uploadImage');
let section = document.querySelector('.cards');

uploadImage.addEventListener('click' , function(event) {
event.preventDefault();
 imageInput.click();
})

imageInput.addEventListener('change', function() {
    if (imageInput.files.length > 0) {
        uploadImage.textContent = imageInput.files[0].name;
    }
    else{
        uploadImage.textContent = 'Upload Image';
    }

});

form.addEventListener('submit', function(event) {
    event.preventDefault();
    console.log('Form submitted');
    console.log(event)

    let card = document.createElement('div');
    card.classList.add('card');
    let h1 = document.createElement('h1');
    h1.textContent = event.target[2].value;
    let h3 = document.createElement('h3');
    h3.textContent = event.target[3].value;
    let p = document.createElement('p');
    p.textContent = event.target[4].value;
    let cardImage = document.createElement('div');
    cardImage.classList.add('cardImage');
    cardImage.style.backgroundImage = `url(${URL.createObjectURL(event.target[0].files[0])})`;
    let deleteButton = document.createElement('button');
    deleteButton.classList.add('delete');
    deleteButton.textContent = 'Delete';
    section.appendChild(card);
    card.appendChild(cardImage);
    card.appendChild(h1);
    card.appendChild(h3);
    card.appendChild(p);
    card.appendChild(deleteButton);
    deleteButton.addEventListener('click', function() {
        card.remove();
    })
    form.reset();
    uploadImage.textContent = 'Upload Image';

})
