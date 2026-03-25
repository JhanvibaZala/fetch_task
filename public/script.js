// country
let selectIdCountry = document.getElementById("country");
let firstOptionCountry = document.createElement('option');
firstOptionCountry.value="";
firstOptionCountry.textContent = "Select Country";
selectIdCountry.appendChild(firstOptionCountry)
console.log("Hello")

function getCountries() {
    while(selectIdCountry.lastElementChild) {
        selectIdCountry.removeChild(selectIdCountry.lastElementChild);
    }
    fetch('/getCountries', {
        method: 'get'
    })
    .then(res => res.json())
    .then(data => {
        data.forEach(elt => {
            let option = document.createElement('option');
            option.value = elt.country_name;
            option.textContent = elt.country_name;
            if(elt.country_name == selectedCountry.innerText) {
                option.selected = true;
            }
            selectIdCountry.appendChild(option);
            })
        })
}

let selectedCountry = document.getElementById("selectedCountry");

document.getElementById('country').addEventListener('change', function() {
    let selectedValue = this.value;
    console.log(selectedValue);
    selectedCountry.innerText = selectedValue;
})

// state
let selectIdState = document.getElementById("state"); 

let firstOptionState = document.createElement('option');
firstOptionState.textContent = "Select State";
firstOptionState.value = "";
selectIdState.appendChild(firstOptionState);
function getStates() {
    while(selectIdState.lastElementChild) {
        selectIdState.removeChild(selectIdState.lastElementChild);
    }
    let countryName = selectedCountry.innerText;
    fetch(`/getStates/${countryName}`, {
        method: 'GET'
    })
        .then(res => res.json())
        .then(data => {
            data.forEach(elt => {
                let option = document.createElement('option');
                option.value = elt.state_name;
                option.textContent = elt.state_name;
                if(elt.state_name == selectedState.innerText) {
                    option.selected = true;
                }
                selectIdState.appendChild(option);
            });
        })
}

let selectedState = document.getElementById("selectedState");

document.getElementById('state').addEventListener('change', function() {
    let selectedValue = this.value;
    console.log(selectedValue);
    selectedState.innerText = selectedValue;

})


// city
let selectIdCity = document.getElementById('city');

let firstOptionCity = document.createElement('option');
firstOptionCity.value = "";
firstOptionCity.textContent = "Select City";
selectIdCity.appendChild(firstOptionCity);

function getCities() {
    while(selectIdCity.lastElementChild) {
        selectIdCity.removeChild(selectIdCity.lastElementChild)
    }
    let stateName = selectedState.innerText;
    fetch(`/getCities/${stateName}`, {
        method : 'GET'
    }).then(res => res.json()).then(data => {
        data.forEach(elt => {
            let option = document.createElement('option');
            option.value = elt.city_name;
            option.textContent = elt.city_name;
            if(elt.city_name == selectedCityName.textContent) {
                option.selected = true;
            }
            selectIdCity.appendChild(option);
        })
    })
}

let selectedCityName = document.getElementById('selectedCity');
document.getElementById('city').addEventListener('change', function() {
    let selectedValue = this.value;
    console.log(selectedValue);
    selectedCityName.innerText = selectedValue;

})