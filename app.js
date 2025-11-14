let options = document.querySelectorAll('.option');


let selects = document.querySelectorAll('.imgSelect');



selects.forEach((select) => {
    select.addEventListener('click', (e) => {
        let showOption = select.nextElementSibling;
        if(showOption.style.display === 'none') {
            showOption.style.display = 'block';
            
        } else {
            showOption.style.display = 'none';
        }
    })
})





options.forEach((option) => {
    for(let country in countryList) {
        let div = document.createElement('div');
        let img = document.createElement('img');
        let ul = document.createElement('ul');
        let li = document.createElement('li');

        img.style.height = '40px';

        div.classList.add('fixFlag');

        li.innerText = country;
        img.src = `https://flagsapi.com/${countryList[country]}/flat/64.png`;


        option.appendChild(div);
        ul.appendChild(li);
        div.appendChild(img);
        div.appendChild(ul);
    }
});


options.forEach((option) => {
    option.addEventListener('click', (e) => {
        let clicked = e.target.closest('.fixFlag');
        if(!clicked) return;

        let img = clicked.querySelector('img');

        let code = clicked.querySelector('li');


        let currImg = option.previousElementSibling.querySelector('img');

        let currCode = option.previousElementSibling.querySelector('div')
        

        currImg.src = img.src;
        currCode.innerText = code.innerText;

        option.style.display = 'none';
    });
});



let excBtn = document.querySelector('button');
let inpBox = document.querySelector('input');

let fromNum = document.querySelector('.fromNum');
let fromCun = document.querySelector('.fromCun');

let toNum = document.querySelector('.toNum');
let toCun = document.querySelector('.toCun');

let url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/`;




async function getAmount() {
    let fromInfo = document.querySelector('#fromInfo');
    let toInfo = document.querySelector('#toInfo');
    let res = await axios.get(`${url}${fromInfo.innerText.toLowerCase()}.min.json`);

    let data = res.data;

    let from = fromInfo.innerText.toLowerCase();
    let to = toInfo.innerText.toLowerCase();


console.log("RAW DATA:", data);
console.log("FROM:", from);
console.log("TO:", to);
console.log("data[from]:", data[from]);
console.log("data[from][to]:", data[from] ? data[from][to] : "from does NOT exist");




    fromNum.innerText = inpBox.value;
    fromCun.innerText = fromInfo.innerText;

    toNum.innerText = (inpBox.value);
    toCun.innerText = toInfo.innerText;
}



excBtn.addEventListener('click', () => {
    if(inpBox.value === '') {
        alert('Enter the Amount');
    } else {
        getAmount();
    }
})

