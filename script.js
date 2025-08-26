//Todos 7/29/25
//change the rest of the background colors DONE
//change their div.innerText to the names DONE
//change their p.innerText to the hex code  DONE
//allow users to change the filter and color DONE
//allow user to copy the rgb values by clicking the color with Clipboard API DONE

const colorInp = document.getElementById("color-input");
const colorSchemeBtn = document.getElementById("get-color-scheme-btn");
let selectedColor = document.getElementById("color-input").value.slice(1,7);
let selectedScheme = document.getElementById("scheme-input").value;
let colorArray = []

//GET changes selected color when user changes color input
colorInp.addEventListener('input', function() {
    selectedColor = colorInp.value.slice(1,7);
});

//GET changes selected scheme when user chooses another option
document.body.addEventListener("change", function(event) {
  if (event.target.matches("#scheme-input")) {
    selectedScheme = event.target.value;
  }
});

//event handler for getting the rgb values of wanted color using clipboardAPI
document.body.addEventListener("click", function(event) {
  let copyColor = ""
  if (event.target.matches("#color-1")){
    if(!event.target.style.backgroundColor){
      copyColor = event.target.dataset.color
    }
    else{
      copyColor = event.target.style.backgroundColor
    }
  }
  else if (event.target.matches("#color-2")){
    if(!event.target.style.backgroundColor){
      copyColor = event.target.dataset.color
    }
    else{
      copyColor = event.target.style.backgroundColor
    } 
  }
  else if (event.target.matches("#color-3")){
    if(!event.target.style.backgroundColor){
      copyColor = event.target.dataset.color
    }
    else{
      copyColor = event.target.style.backgroundColor
    }
  }
  else if (event.target.matches("#color-4")){
    if(!event.target.style.backgroundColor){
      copyColor = event.target.dataset.color
    }
    else{
      copyColor = event.target.style.backgroundColor
    }
  }
  else if (event.target.matches("#color-5")){
    if(!event.target.style.backgroundColor){
      copyColor = event.target.dataset.color
    }
    else{
      copyColor = event.target.style.backgroundColor
    }
  }
  // Copy the rbg values inside the copyColor
  if(copyColor){
    navigator.clipboard.writeText(copyColor);
    alert("Copied the color: " + copyColor);
  }
});

// button to get colors with selected color and scheme while also clearing the array 
colorSchemeBtn.addEventListener("click", function(){
  colorArray = []
  fetchData();
})

//fetching colors from thecolorapi and pushing objects into colorArray and calling changeColor()
async function fetchData() {
  try {
    const response = await fetch(`https://www.thecolorapi.com/scheme?hex=${selectedColor}&mode=${selectedScheme}&count=5 `);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    data.colors.forEach(function(color){
        let colorBody = {
        name: color.name.value,
        rgb: color.rgb.value
        }
        colorArray.push(colorBody)
    })

    changeColor();

    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

//function to change the background colors
function changeColor() {
  const color1 = document.getElementById('color-1');
  const color2 = document.getElementById('color-2');
  const color3 = document.getElementById('color-3');
  const color4 = document.getElementById('color-4');
  const color5 = document.getElementById('color-5');

  const color1Hex = document.getElementById('color-1-code');
  const color2Hex = document.getElementById('color-2-code');
  const color3Hex = document.getElementById('color-3-code');
  const color4Hex = document.getElementById('color-4-code');
  const color5Hex = document.getElementById('color-5-code');

  //changes background color
  color1.style.backgroundColor = colorArray[0].rgb;
  color2.style.backgroundColor = colorArray[1].rgb;
  color3.style.backgroundColor = colorArray[2].rgb; 
  color4.style.backgroundColor = colorArray[3].rgb;
  color5.style.backgroundColor = colorArray[4].rgb;
  //shows name of the color
  color1.innerText = colorArray[0].name;
  color2.innerText = colorArray[1].name;
  color3.innerText = colorArray[2].name; 
  color4.innerText = colorArray[3].name;
  color5.innerText = colorArray[4].name;

  //shows the rgb values of the color
  color1Hex.innerText = colorArray[0].rgb;
  color2Hex.innerText = colorArray[1].rgb;
  color3Hex.innerText = colorArray[2].rgb; 
  color4Hex.innerText = colorArray[3].rgb;
  color5Hex.innerText = colorArray[4].rgb;
  
}







