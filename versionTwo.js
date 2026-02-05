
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

// console.log(vehicles);

let cardRow = document.getElementById('cardRow');

for (let brands in vehicles) {
    let vehiclesBrands = vehicles[brands];
    // console.log(vehiclesBrands);

    for (let models in vehiclesBrands) {
        let vehiclesModels = vehiclesBrands[models];

        vehiclesModels.forEach(model => {
            // console.log(model.model, model.modelYear);

            let card = `

                <div class="col-md-4 mb-4 ">
                
                    <div class="card h-100 bg-dark text-white" >
                        <img src="${model.image}" class="card-img-top" alt="...">
                        <div class="card-body">
                        <h5 class="card-title">${model.model.toUpperCase()}</h5>
                        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                        <a href="#" class="btn btn-primary">Go somewhere</a>
                    </div>
                    </div>                
                </div>

            
            `;

            cardRow.innerHTML += card;
        });
    }
};
//////////////////////////////////////////////////////////////////////////////////////////


// ================= SEARCH FUNCTIONALITY All CARS =================

// 1. Get reference of dropdown
let carSelect = document.getElementById("cars");

// 2. Listen for change event on dropdown
carSelect.addEventListener("change", function  ()  {
    
    // 3. Get selected car value
    let selectedCar = this.value;
    
    // 4. Clear existing cards
    cardRow.innerHTML = "";
    
    if(selectedCar === 'allCars'){
        for(let brands in vehicles){
            for(models in vehicles[brands]){
                vehicles[brands][models].forEach(model => {
                    
                    let card = `
                    
                    <div class="col-md-4 mb-4 ">
                    
                    <div class="card h-100 bg-dark text-white" >
                    <img src="${model.image}" class="card-img-top" alt="...">
                    <div class="card-body">
                    <h5 class="card-title">${model.model.toUpperCase()}</h5>
                    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                    <a href="#" class="btn btn-primary">Go somewhere</a>
                    </div>
                    </div>                
                    </div>           
                    `;
                    
                    cardRow.innerHTML += card;
                    
                })
            }
        }
    };

    // ================= INDIVISUAL SEARCH FUNCTIONALITY  =================

    for(let brands in vehicles){
        for(model in vehicles[brands]){
            if(model === selectedCar) {
                vehicles[brands][model].forEach(model => {

                    let card = `

                <div class="col-md-4 mb-4 ">
                
                    <div class="card h-100 bg-dark text-white" >
                        <img src="${model.image}" class="card-img-top" alt="...">
                        <div class="card-body">
                        <h5 class="card-title">${model.model.toUpperCase()}</h5>
                        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                        <a href="#" class="btn btn-primary">Go somewhere</a>
                    </div>
                    </div>                
                </div>           
            `;

            cardRow.innerHTML += card;

                })
            }
        }
    }

});

// class Motors {
//     constructor(model, modelYear, color, image) {
//         this.model = model;
//         this.modelYear = modelYear;
//         this.color = color;
//         this.image = image;
//     }
// };

// let aqua1 = new Motors ('aqua', 2012, 'silver', 'image');
// console.log(aqua1)
// let motorsCar = {
//     toyo : {
//         aqu : []
//     }
    
// };
// motorsCar.toyo.aqu.push(aqua1);
// console.log(motorsCar.toyo.aqu[0]);

// for (let brand in motorsCar){

//     for(model in motorsCar[brand]){
//         motorsCar[brand][model].forEach(car => {
//             console.log(car.modelYear)
//         })
//     }
// }