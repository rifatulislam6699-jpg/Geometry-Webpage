// triangle
const base = document.getElementById('base')
const height = document.getElementById('height')
const calculate = document.getElementById('calculate')
const result = document.getElementById('result');

calculate.addEventListener('click', 
    function(){
        let totalArea = 0.5 * base.value * height.value;
        result.innerHTML = `${totalArea} cm`;
    }
)


// rectriangle
const recBase = document.getElementById('recBase')
const recHeight = document.getElementById('recHeight')
const recCalculate = document.getElementById('recCalculate')
const recResult = document.getElementById('recResult');

recCalculate.addEventListener('click', 
    function(){
        let recTotalArea = recBase.value * recHeight.value;
        recResult.innerHTML = `${recTotalArea} cm`;
    }
)


// Parallelogram
const paraBase = document.getElementById('paraBase')
const paraHeight = document.getElementById('paraHeight')
const paraCalculate = document.getElementById('paraCalculate')
const paraResult = document.getElementById('paraResult');

paraCalculate.addEventListener('click', 
    function(){
        let paraTotalArea = paraBase.value * paraHeight.value;
        paraResult.innerHTML = `${paraTotalArea} cm`;
    }
)


// Rhombus
const rhomBase = document.getElementById('rhomBase')
const rhomHeight = document.getElementById('rhomHeight')
const rhomCalculate = document.getElementById('rhomCalculate')
const rhomResult = document.getElementById('rhomResult');

rhomCalculate.addEventListener('click', 
    function(){
        let rhomTotalArea = 0.5 * rhomBase.value * rhomHeight.value;
        rhomResult.innerHTML = `${rhomTotalArea} cm`;
    }
)


// Pentagon
const pentBase = document.getElementById('pentBase')
const pentHeight = document.getElementById('pentHeight')
const pentCalculate = document.getElementById('pentCalculate')
const pentResult = document.getElementById('pentResult');

pentCalculate.addEventListener('click', 
    function(){
        let pentTotalArea = 0.5 * pentBase.value * pentHeight.value;
        pentResult.innerHTML = `${pentTotalArea} cm`;
    }
)


// ellipse
const elliBase = document.getElementById('elliBase')
const elliHeight = document.getElementById('elliHeight')
const elliCalculate = document.getElementById('elliCalculate')
const elliResult = document.getElementById('elliResult');

elliCalculate.addEventListener('click', 
    function(){
        let elliTotalArea = Math.PI * elliBase.value * elliHeight.value;
        elliResult.innerHTML = `${elliTotalArea} cm`;
    }
)