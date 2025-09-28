// FRUIT FUNCTION START
function fruits() {
  
  const fruitList = [
    "Oranges",
    "Grapes",
    "Bananas",
    "Apples",
    "Kiwis",
    "Guyabano",
    "Guava",
    "Rambutan",
    "Lanzones",
    "Mangoes",
    "Pineapples",
    "Strawberries",
    "Watermelons",
    "Lemons",
    "Limes",
    "Cherries",
    "Pears",
    "Plums",
    "Peaches",
    "Apricots",
    "Cranberries",
    "Raspberries",
    "Blueberries",
    "Blackberries",
    "Avocados",
    "Coconuts",
    "Pomegranates",
    "Figs",
    "Dates",
    "Papayas",
    "Passion Fruit",
    "Lychees",
    "Dragon Fruit",
    "Star Fruit (Carambola)",
    "Mangosteen",
    "Jackfruit",
    "Durian",
    "Sapodilla (Chico)",
    "Pomelos",
    "Tangerines",
    "Clementines",
    "Grapefruit",
    "Açaí",
    "Breadfruit",
    "Cantaloupe",
    "Honeydew",
    "Mulberries",
    "Persimmons",
    "Quince",
    "Gooseberries",
    "Currants",
    "Nectarines",
    "Olives",
    "Tamarind",
    "Soursop",
    "Sugar Apple (Atemoya)",
    "Pulasan",
    "Longan",
    "Salak (Snake Fruit)",
    "Feijoa",
    "Kumquats",
    "Miracle Fruit",
    "Jabuticaba",
    "Black Sapote",
    "Red Currant",
    "White Currant",
    "Cloudberries",
    "Elderberries",
    "Lingonberries",
    "Ackee",
    "Bael",
    "Canistel (Egg Fruit)",
    "Cupuaçu",
    "Finger Limes",
    "Hala Fruit",
    "Jujube",
    "Kaffir Lime",
    "Marang",
    "Monstera Deliciosa",
    "Noni",
    "Orinoco Apple (Manzana de Agua)",
    "Pepino Melon",
    "Physalis (Cape Gooseberry)",
    "Poha Berries",
    "Riberry",
    "Saskatoon Berries",
    "Soncoya",
    "Surinam Cherry",
    "Tayberry",
    "Ugni",
    "Velvet Tamarind",
    "Yuzu",
    "Zigzag Vine Fruit",
    "Pawpaw (Asimina triloba)",
    "Cainito (Star Apple)",
    "Ice Cream Bean",
    "Loquat",
    "Mamey Sapote",
    "White Sapote",
    "Macadamia Nut (fruit part)",
    1,
    true
  ];
  
  console.log(fruitList);
  
  // 2. Select the HTML <ul> element
  const unorderedList = document.getElementById('fruitList');
  
  // 3. Initialize an empty string variable to build the <li> tags
  let fruitElement = ""; // Renamed from showFruit for clarity
  
  // 4. Loop and <li> creation inside the <ul>
  for (let i = 0; i < fruitList.length; i++) {
    fruitElement = fruitElement + "<li>" + fruitList[i] + "</li>";
  }
  
  // 5. Inject the final HTML string into the <ul> element
  unorderedList.innerHTML = fruitElement;
}
// FRUIT FUNCTION END

function whatDay() {
  
  let day;
  let date = new Date().getDay();
  // The variable date (or dayIndex) will hold an integer 
  // between 0 and 6, according to the following mapping:
  // Value	Day of the Week
  // 0	Sunday
  // 1	Monday
  // 2	Tuesday
  // 3	Wednesday
  // 4	Thursday
  // 5	Friday
  // 6	Saturday
  // So, if today is Tuesday, the variable date will be 
  // equal to 2.

  switch (date) {
    case 0:
    day = "Sunday";
    break;
    case 1:
    day = "Monday";
    break;
    case 2:
    day = "Tuesday";
    break;
    case 3:
    day = "Wednesday";
    break;
    case 4:
    day = "Thursday";
    break;
    case 5:
    day = "Friday";
    break;
    case  6:
    day = "Saturday";
  }

  document.getElementById("whatDay").innerHTML = "Today is " + day;
}

// RANDOM FUNTION START
function random() {
  console.log("random() FUNTION ACTIVATED (BUTTON n1)");
}
// RANDOM FUNTION END

// ANONYMOUS FUNCTION START
$(function() {
  $('.second-btn').click(function() {
    console.log('ANONYMOUS FUNCTION ACTIVATED (BUTTON n2)');
  });
});
// ANONYMOUS FUNCTION END

// CHECK IF J QUERY IS LOADED PROPERLY START
function isjQueryLoaded() {
  
  if (typeof jQuery != 'undefined') {
    console.log("jQuery is loaded and ready!");
    return true;
    
  } else {
    console.log("jQuery is NOT loaded.");
    return false;
  }
}
// CHECK IF J QUERY IS LOADED PROPERLY END

// ----------------------------

/* INIT */
function init () {
  isjQueryLoaded();
  fruits();
  whatDay();
};

$(document).ready(init);