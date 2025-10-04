// Signup

    var signup = document.getElementById("signup-bar")
    var signUpSec = document.getElementById("signup-sec")
    signup.addEventListener("click",function()
  {
    signUpSec.style.display="none"
  })

  // search functionality
      var searchShirts = document.getElementById("search-shirts")
var product = document.getElementById("shirt-products")
var productList = product.querySelectorAll(".flex.flex-col")

 searchShirts.addEventListener("keyup",function()
{
  var enteredvalue = event.target.value.toUpperCase()
  for(count = 0;count<productList.length; count++)
    {
      var shirts = productList[count].querySelector("h1").textContent.toUpperCase();

      if(shirts.indexOf(enteredvalue)<0)
    {
      productList[count].style.display="none"
    }
    else{
      productList[count].style.display="flex"
    }

    }
    }
  
)
// checkbox search logic
 var checkbox = document.getElementsByName("redcheck")
 var product = document.getElementById("shirt-products")
 var productList = product.querySelectorAll(".flex.flex-col")
 var selected = []

 for(count = 0 ;count < checkbox.length ; count++)
 {
  checkbox[count].addEventListener("click",function(event)
{
   var val = event.target.value.toUpperCase();
  
   if(event.target.checked)
 {
     selected.push(val)
     
 }
 else{
  var index = selected.indexOf(val)
  selected.splice(index,1)

 }
 filterProducts();
})
 
 }

// filter function
 function filterProducts() {
  for (var i = 0; i < productList.length; i++) {
    var shirtName = productList[i].querySelector("h1").textContent.toUpperCase();

    // If no checkbox selected → show all
    if (selected.length === 0) {
      productList[i].style.display = "flex";
      continue;
    }

    // If any selected value matches shirt name → show
    var match = false;
    for (var j = 0; j < selected.length; j++) {
      if (shirtName.indexOf(selected[j]) > -1) {
        match = true;
        break;
      }
    }

    productList[i].style.display = match ? "flex" : "none";
  }
}

// Toggle Section
  var toggleSec = document.getElementById("toggle-sec");
  
  function slideBar()
  {
   toggleSec.classList.add("toggle-sec1")
  
  }
  function slideRemove()
  {
     toggleSec.classList.remove("toggle-sec1")
  }
