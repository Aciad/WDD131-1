





async function getParksByState (stateList) {
    console.log(stateList);
    let URLString = `https://developer.nps.gov/api/v1/parks?stateCode=${stateList}&api_key=L9ggqQWqBtRMNbhPwhNTFcLRbcdL7QN68CGB8tHF`
    console.log(URLString);
    const response = await fetch(
        URLString,
        {
            headers: {
                'accept': 'application/json',
                'X-Api-Key': 'L9ggqQWqBtRMNbhPwhNTFcLRbcdL7QN68CGB8tHF'
            }
        }
    );
    console.log(response);
    const data = await response.json();
    console.log(data);

    return data.data;
}

function parkNamer (parkString) {
    console.log(parkString);
    parkString.replaceAll(' ', '');
    let states = parkString.split(",");
    let statesOutput = [];
    const statesMap = [
        "Alabama", "AL",
        "Alaska", "AK",
        "Arizona", "AZ",
        "Arkansas", "AR",
        "California", "CA",
        "Colorado", "CO",
        "Connecticut", "CT",
        "Delaware", "DE",
        "Florida", "FL",
        "Georgia", "GA",
        "Hawaii", "HI",
        "Idaho", "ID",
        "Illinois", "IL",
        "Indiana", "IN",
        "Iowa", "IA",
        "Kansas", "KS",
        "Kentucky", "KY",
        "Louisiana", "LA",
        "Maine", "ME",
        "Maryland", "MD",
        "Massachusetts", "MA",
        "Michigan", "MI",
        "Minnesota", "MN",
        "Mississippi", "MS",
        "Missouri", "MO",
        "Montana", "MT",
        "Nebraska", "NE",
        "Nevada", "NV",
        "New Hampshire", "NH",
        "New Jersey", "NJ",
        "New Mexico", "NM",
        "New York", "NY",
        "North Carolina", "NC",
        "North Dakota", "ND",
        "Ohio", "OH",
        "Oklahoma", "OK",
        "Oregon", "OR",
        "Pennsylvania", "PA",
        "Rhode Island", "RI",
        "South Carolina", "SC",
        "South Dakota", "SD",
        "Tennessee", "TN",
        "Texas", "TX",
        "Utah", "UT",
        "Vermont", "VT",
        "Virginia", "VA",
        "Washington", "WA",
        "West Virginia", "WV",
        "Wisconsin", "WI",
        "Wyoming", "WY"
    ];
    states.forEach((state) => {
        // state.replace(/\s+/g, '')
        // state = state.trim();
        state = state.replaceAll(' ', '');
        state = state.toUpperCase()
        console.log(state);
        if (statesMap.includes(state)) {
            statesOutput.push(state);
        }
    })
    console.log('blako');
    console.log(statesOutput);
    statesOutput = statesOutput.join("%2C");
    return statesOutput;
}

document.querySelector('#searchbutton').addEventListener('click', async () => {
    let resultRegion = document.querySelector('#resultRegion');
    let stateSearchTerm = document.querySelector('#textInput').value;
    try {
        let parks = await getParksByState(parkNamer(stateSearchTerm));
        resultRegion.innerHTML = ``;
        parks.forEach((park) => {
        let dynamicHTML = `
            <article class="ParkBox">
                <h2 class="parkName">${park.fullName}</h2>
                <img class="parkImage" src="${park.images[0].url}" alt="${park.images[0].altText}">
                <p>${park.description}</p>
                
            </article>
        `;
        resultRegion.innerHTML += dynamicHTML;
        // let activitiesList = park.activities;
        // activitiesList.forEach((activity) => {
        //     const parkBoxes = document.querySelectorAll('.ParkBox');
        //     const lastParkBox = parkBoxes.at(-1);
        //     const activitiesList = lastParkBox?.querySelector('.activities');
        //     ActivityDynamicHTML = `
        //         <li><p>${activity.name}</p></li>
        //     `;
        //     activitiesList.innerHTML += ActivityDynamicHTML;
        // })
        
    } )
    }
    catch {
        alert("Invalid Park list")
    }
    // console.log(parks);


                
} );