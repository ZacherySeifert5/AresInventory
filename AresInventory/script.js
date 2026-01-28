let inventory = [
    { name: "Thermal Sensors", quantity: 12, category: "Electronics" },
    { name: "Titanium Plating", quantity: 3, category: "Armor" },
    { name: "Ion Batteries", quantity: 8, cateogory: "Power" },
    { name: "Hydraulic Fluid", quantity: 2, category: "Mechnical" },
    { name: "Iron Plating", quantity: 5, category: "Armor" },
    { name: "Hydraulic Springs", quantity: 12, category: "Mechanical" },
    { name: "Robot Tires", quantity: 3, category: "Mechnical" },
    { name: "Windshield Glass", quantity: 5, category: "Miscellanous" },
    { name: "Robotic Controllers", quantity: 2, cateogory: "Electronics"}
];

const listContainer = document.querySelector("#inventory-list");

//render function to display fluid data:
function renderInventory(dataToRender) {
    listContainer.innerHTML = "";

    //grab the stats paragraph and udpate it with the array length:
    const totalDisplay = document.querySelector("#total-items");
    totalDisplay.innerText = `Total Parts: ${dataToRender.length}`;

    //for each loop to update array information:
    dataToRender.forEach((item) => {
        //1. create the "handle"
        const card = document.createElement("div");
        //2. add the base label:
        card.classList.add("item-card");
        //3. The CHECK "while i'm holding this specific item:
        if (item.quantity < 5 ) {
            card.classList.add("low-stock");
        }

        //Pour into data:
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>Stock: ${item.quantity}</p>
        `;
        listContainer.appendChild(card);
        
        });      
    }
    //Filter button that will filter out inventory for low stock:
    const filterBtn = document.querySelector("#filter-low");
    
    filterBtn.addEventListener("click", () => {
        //create a "Mini-List" of just the low stock items:
        const lowStockItems = inventory.filter(item => item.quantity < 5);
        renderInventory(lowStockItems);
    })

    //Button for switching to full inventory list:
    const showAllBtn = document.querySelector("#show-all");
    
    showAllBtn.addEventListener("click", () => {
        renderInventory(inventory);
    });

//Paste the whole inventory:
renderInventory(inventory);

// 1. Where is the data? (The Array)

// 2. Where am I putting the cards on the HTML? (The Container)

// 3. Create a function to "Draw" the screen
    // A. Wipe the old cards away (Clear Slate)
    
    // B. Loop through the data
        // i. Build a box (The Handle)
        // ii. Label the box (The Class)
        // iii. Check for low stock (The If-Statement)
        // iv. Fill the box with data (The innerHTML)
        // v. Put the box in the parking lot (The appendChild)

// 4. Run the function!// 1. Where is the data? (The Array)

// 2. Where am I putting the cards on the HTML? (The Container)

// 3. Create a function to "Draw" the screen
    // A. Wipe the old cards away (Clear Slate)
    
    // B. Loop through the data
        // i. Build a box (The Handle)
        // ii. Label the box (The Class)
        // iii. Check for low stock (The If-Statement)
        // iv. Fill the box with data (The innerHTML)
        // v. Put the box in the parking lot (The appendChild)

// 4. Run the function!