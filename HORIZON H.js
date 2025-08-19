/*var swiper = new Swiper('.swiper', {
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    slidesPerView: 1,
    spaceBetween: 30,
  });*/
  
 /* const enquiryModal = new bootstrap.Modal(document.getElementById('quickEnquiryModal'));
enquiryModal.show();*/
window.onload = function () {
  setTimeout(function () {
    const enquiryModal = new bootstrap.Modal(document.getElementById('quickEnquiryModal'));
    enquiryModal.show();
  }, 4000); // 4000 milliseconds = 4 seconds
};
 
let m=document.getElementsByClassName("modal header")