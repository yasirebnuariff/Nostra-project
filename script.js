var signup = document.getElementById("signup-bar")
    var signUpSec = document.getElementById("signup-sec")
    signup.addEventListener("click",function()
  {
    signUpSec.style.display="none"
  })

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


   // <!-- carosuel using js -->
    const slider = document.getElementById("slider-image")
    var totalSlides = slider.children.length;
    var index = 0

    function updateSlide()
    {
      slider.style.transform= `translateX(-${index*100}%)`;
    }

    function nextImages()
    {
      index = (index + 1) % totalSlides;
      updateSlide()
    }

    function previousImages()
    {
      index = (index - 1 + totalSlides) % totalSlides;
      updateSlide()
    }

    // scroll sections(new arrivals & most wanted)
    document.getElementById('nav-home').addEventListener('click', () => {
  document.getElementById('slider-image').scrollIntoView({ behavior: 'smooth' });
});

  document.getElementById('nav-new-arrivals').addEventListener('click', () => {
  document.getElementById('new-arrivals').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('nav-most-wanted').addEventListener('click', () => {
  document.getElementById('most-wanted').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('toggle-new-arrivals').addEventListener('click', () => {
  document.getElementById('new-arrivals').scrollIntoView({ behavior: 'smooth' });
});

  document.getElementById('toggle-home').addEventListener('click', () => {
  document.getElementById('slider-image').scrollIntoView({ behavior: 'smooth' });
});






