

const dropdown = document.getElementById('datadropdown');
const dropdown2 = document.getElementById('datadropdown2');
const apikey = " bcfe1a5815f6d4ee019ac42a"

const apiurl = `https://v6.exchangerate-api.com/v6/bcfe1a5815f6d4ee019ac42a/latest/USD`

var amount = document.getElementById("amount")
var rate = document.getElementById("rate")


async function getRate(){
        
    const url = `https://v6.exchangerate-api.com/v6/bcfe1a5815f6d4ee019ac42a/latest/USD`;
    const response = await fetch(url);
    const data = await response.json()      
    console.log(data)

   var dataConversion = data.conversion_rates
  
    for(var key in dataConversion){
       
        var option = document.createElement("option")
        
        option.value = key
        option.textContent = key
        
        dropdown.appendChild(option)

       var zeroRate = dataConversion[dropdown.value] 
       zeroRate =(1)   
       console.log(zeroRate)  
    }
    //console.log(dropdown.value , dataConversion[dropdown.value] , zeroRate)

    
   
    for(var key2 in dataConversion){
        var option2 = document.createElement("option")

        option2.value = key2

        option2.textContent = key2
        
        dropdown2.appendChild(option2)
   
    }

   // console.log(dropdown2.value , dataConversion[dropdown2.value])
  
  TotalAmount( zeroRate , dataConversion[dropdown.value] , dataConversion[dropdown2.value])

//   console.log(zeroRate)
//   console.log(dataConversion[dropdown.value])
//   console.log(dataConversion[dropdown2.value])
//   console.log(data.base_code)
  
}


function TotalAmount( myzeroRate , ele1 , ele2){
  
    var zeroRate = myzeroRate
    var Recever1= ele1
    var Recever2 = ele2
  
   if(rate.value == ""  ){
        amount.value = "0" 
   }
   else{
        amount.value = ((rate.value/Recever1)*Recever2).toFixed(2)
    }
    
   console.log( amount.value)

}
getRate()