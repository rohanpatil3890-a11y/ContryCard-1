const cl = console.log;

const loder = document.getElementById("loder");



const params = new URLSearchParams(window.location.search);

cl(params)

const CODE = params.get("code");

let commenName = JSON.parse(localStorage.getItem("contryBorder"));


const API_URL = `https://restcountries.com/v3.1/alpha/${CODE}`;
cl(API_URL)


async function loadContry() {

    loder.classList.remove("d-none");
    try {

        let res = await fetch(API_URL, {
            method: "GET",
            body: null
        })

        let data = await res.json();

        if (!res.ok) {
            throw new Error("Something Went Wrong !!!")
        }

        let c = data[0];

        cl(c);

      
      if(c.borders){

          borderInfo = c.borders.map(b => {
            return `<a href="country.html?code=${b}" class="border-link">${commenName[b]}</a>`;
        }).join(" ");

      }else{

         borderInfo = "No borders";
      }


        const rowConatiner = document.getElementById("rowContainer");

        rowConatiner.innerHTML = `
                               <div class="col-md-5 mt-5 col-12">
                    <img src="${c.flags.png}">
                </div>
                <div class="col-md-7 col-12">
                    <h2 class="">${c.name.common}</h2>
                    <ul class="list-group-flush mt-3">
                        <li class="list-group-item"><strong>Official Name : </strong>${c.name.official}</li>
                        <li class="list-group-item"><strong>Capital : </strong>${c.capital?.[0] || "N/A"}</li>
                        <li class="list-group-item"><strong>Region : </strong>${c.region}</li>
                        <li class="list-group-item"><strong>Subregion : </strong>${c.subregion}</li>
                        <li class="list-group-item"><strong>Population : </strong>${c.population}</li>
                        <li class="list-group-item"><strong>Area : </strong>${c.area}</li>
                        <li class="list-group-item"><strong>Laguages : </strong>${Object.values(c.languages || {}).join(", ")}</li>
                        <li class="list-group-item"><strong>Currencies : </strong>${Object.values(c.currencies || {}).map(cur =>{
                            return `${cur.symbol} ${cur.name}`
                        }).join(", ")
                    }</li>
                        <li class="list-group-item">
                            <strong>Borders : </strong>
                            ${borderInfo}


                        </li>
                        <li class="list-group-item">
                            <strong> Google Map : </strong>
                            <a href="${c.maps.googleMaps}">Maps</a>
                        </li>

                        
                    </ul>
                </div>   
     
     `

    }
    catch (err) {
        cl(err);
    }
    finally {
        loder.classList.add("d-none")
    }

}
loadContry();



