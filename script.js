

let vehicles = {
    toyota: {
        aqua: [
            { model: 'aqua', modelYear: 2012, color: 'silver', instock: true, image: 'IMAGES/aqua silver.jpg' },
            { model: 'aqua', modelYear: 2015, color: 'red', instock: false, image: 'IMAGES/aqua red.jpg' },
            { model: 'aqua', modelYear: 2018, color: 'blue', instock: true, image: 'IMAGES/blue.jpg' },

        ]
    },
    honda: {
        city: [

            { model: 'city', modelYear: 2012, color: 'silver', instock: true, image : 'IMAGES/cityblue.jpg'   },
            { model: 'city', modelYear: 2012, color: 'silver', instock: true, image : 'IMAGES/cityblue.jpg'   },
            { model: 'city', modelYear: 2012, color: 'silver', instock: true, image : 'IMAGES/cityblue.jpg'   }
        ],

        civic: [

            { model: 'civic', modelYear: 2015, color: 'red', instock: true, image : 'IMAGES/civicRed.jpg'   },
            { model: 'civic', modelYear: 2015, color: 'red', instock: true, image : 'IMAGES/civicRed.jpg'   },
            { model: 'civic', modelYear: 2015, color: 'red', instock: true, image : 'IMAGES/civicRed.jpg'   }
        ],

        accord: [

            { model: 'accord', modelYear: 2018, color: 'blue', instock: true, image : 'IMAGES/accordBlue.jpg'},
            { model: 'accord', modelYear: 2018, color: 'blue', instock: true, image : 'IMAGES/accordBlue.jpg'},
            { model: 'accord', modelYear: 2018, color: 'blue', instock: true, image : 'IMAGES/accordBlue.jpg'},
        ]
    }


};

let cardRow = document.getElementById('cardRow');

console.log(vehicles);
console.log(vehicles.toyota.aqua[0].modelYear);

for (let brands in vehicles) {
    let vehiclesBrands = vehicles[brands];
    // console.log(vehiclesBrands);
    for (let models in vehiclesBrands) {
        let vehiclesModels = vehiclesBrands[models];
        // console.log(vehiclesModels);

        vehiclesModels.forEach(eachCar => {
            
            console.log(eachCar.model, eachCar.modelYear, eachCar.instock);

            let card = ` 
                <div class= "col-md-4 mb-4 mx-auto ">
                    <div class="card h-100 bg-dark text-white">
                         <img src="${eachCar.image} " class="card-img-top" alt="...">
                     <div class="card-body">
                         <h5 class="card-title">${eachCar.model.toUpperCase()}</h5>
                         <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                     <a href="#" class="btn btn-primary" id='stockBtn'>Check Availibility </a>                    
                     </div>
                     </div>
                </div>            
                `;
                
                
                cardRow.innerHTML += card;
                
            });
            
        }
    };

    //////////////////////////////////////////////////////////////////////////////////

        // ================= SEARCH FUNCTIONALITY =================

// selecting search form and input
let searchForm = document.querySelector('form[role="search"]');
let searchInput = searchForm.querySelector('input');

// function to render cards (reusable)
function renderCards(filteredVehicles) {
    cardRow.innerHTML = ''; // clear existing cards

    for (let brands in filteredVehicles) {
        let vehiclesBrands = filteredVehicles[brands];

        for (let models in vehiclesBrands) {
            let vehiclesModels = vehiclesBrands[models];

            vehiclesModels.forEach(eachCar => {
                let card = `
                <div class="col-md-4 mb-4 mx-auto">
                    <div class="card h-100 bg-dark text-white">
                        <img src="${eachCar.image}" class="card-img-top" alt="">
                        <div class="card-body">
                            <h5 class="card-title">${eachCar.model.toUpperCase()}</h5>
                            <p class="card-text">
                                Year: ${eachCar.modelYear} <br>
                                Color: ${eachCar.color}
                            </p>
                            <a href="#" class="btn btn-primary">Check Availability</a>
                        </div>
                    </div>
                </div>
                `;
                cardRow.innerHTML += card;
            });
        }
    }
}

// search event
searchForm.addEventListener('submit', function (e) {
    e.preventDefault(); // stop page reload

    let searchValue = searchInput.value.toLowerCase().trim();

    // if empty search → show all vehicles
    if (searchValue === '') {
        renderCards(vehicles);
        return;
    }

    let filteredVehicles = {};

    for (let brand in vehicles) {
        for (let model in vehicles[brand]) {
            let matchedCars = vehicles[brand][model].filter(car => {
                return (
                    brand.toLowerCase().includes(searchValue) ||
                    model.toLowerCase().includes(searchValue) ||
                    car.color.toLowerCase().includes(searchValue) ||
                    car.modelYear.toString().includes(searchValue)
                );
            });

            if (matchedCars.length > 0) {
                if (!filteredVehicles[brand]) {
                    filteredVehicles[brand] = {};
                }
                filteredVehicles[brand][model] = matchedCars;
            }
        }
    }

    renderCards(filteredVehicles);
});








    /////////////////////////////////////////////////////////////////////////////////////
    
        
/*

let cardRow = document.getElementById('cardRow');

// Step 1: loop through brands (toyota, honda)
for (let brand in vehicles) {

    // Step 2: loop through models (aqua, city, civic, accord)
    for (let model in vehicles[brand]) {

        // Step 3: loop through cars array
        vehicles[brand][model].forEach(car => {

            // Step 4: create card HTML
            let card = `
                <div class="col-md-4 mb-4">
                    <div class="card h-100">
                        <img 
                          src="${car.image || 'https://via.placeholder.com/300'}" 
                          class="card-img-top" 
                          alt="${car.model}"
                        >
                        <div class="card-body">
                            <h5 class="card-title text-capitalize">
                                ${brand} ${car.model}
                            </h5>
                            <p class="card-text">
                                <strong>Year:</strong> ${car.modelYear} <br>
                                <strong>Color:</strong> ${car.color} <br>
                                <strong>Status:</strong> 
                                ${car.instock ? 'In Stock' : 'Out of Stock'}
                            </p>
                        </div>
                    </div>
                </div>
            `;

            // Step 5: insert card into row
            cardRow.innerHTML += card;
        });
    }
}
*/