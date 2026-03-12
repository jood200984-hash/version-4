// فتح القائمة في الهاتف

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}


// تكبير النص

function zoomText(){

document.body.style.fontSize="20px";

}


// قراءة النص صوتياً

function speakText(){

let speech=new SpeechSynthesisUtterance(
"مرحبا بكم في فندق لوفينغ هومز للكلاب"
);

speech.lang="ar";

speechSynthesis.speak(speech);

}


// زر التواصل

function contactAlert(){

alert("يرجى التواصل معنا للحصول على المزيد من المعلومات");

}

function zoomIn() {
    document.body.style.transform = "scale(1.1)";
}

function zoomOut() {
    document.body.style.transform = "scale(1)";
}

function zoomOutText(){

document.body.style.fontSize="14px";

}




//زر تغيير صورة
function colorBlindMode(){

document.body.style.backgroundColor = "#ffffff";
document.body.style.color = "#000000";

let cards = document.querySelectorAll(".card");

cards.forEach(function(card){
card.style.backgroundColor = "#f0f0f0";
card.style.border = "2px solid black";
});

let buttons = document.querySelectorAll("button");

buttons.forEach(function(btn){
btn.style.backgroundColor = "#003366";
btn.style.color = "white";
});

}
function changeColor(button){

let img = button.parentElement.querySelector("img");

if(img.classList.contains("color-mode")){
    
    img.classList.remove("color-mode");

}else{

    img.classList.add("color-mode");

}

}







let currentLang = "ar";

function setLanguage(lang){

currentLang = lang;

let elements = document.querySelectorAll("[data-ar]");

elements.forEach(el => {

if(lang === "ar"){

el.textContent = el.getAttribute("data-ar");

document.documentElement.lang = "ar";
document.body.dir = "rtl";

}else{

el.textContent = el.getAttribute("data-en");

document.documentElement.lang = "en";
document.body.dir = "ltr";

}

});

localStorage.setItem("lang", lang);

}

/* حفظ اللغة عند فتح الموقع */

window.onload = function(){

let savedLang = localStorage.getItem("lang");

if(savedLang){
setLanguage(savedLang);
}

}




function setLanguage(lang) {
  // تغيير نصوص العناصر العادية
  const elements = document.querySelectorAll('[data-ar], [data-en]');
  elements.forEach(el => {
    if(el.tagName !== "INPUT" && el.tagName !== "TEXTAREA") { // استثناء الحقول
      if(lang === 'ar') el.textContent = el.getAttribute('data-ar');
      else if(lang === 'en') el.textContent = el.getAttribute('data-en');
    }
  });

  // تغيير الـ placeholder للحقول
  const inputs = document.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    if(lang === 'ar' && input.hasAttribute('data-ar-placeholder')) {
      input.placeholder = input.getAttribute('data-ar-placeholder');
    } else if(lang === 'en' && input.hasAttribute('data-en-placeholder')) {
      input.placeholder = input.getAttribute('data-en-placeholder');
    }
  });

  // تحديث عنوان الصفحة
  const pageTitle = document.querySelector('title');
  if(lang === 'ar') pageTitle.text = pageTitle.getAttribute('data-ar');
  else if(lang === 'en') pageTitle.text = pageTitle.getAttribute('data-en');
}

function showHelp() {

let lang = document.querySelector(".help-btn").textContent.trim();

if(lang === "Help"){
alert("🐶 Welcome to Loving Homes!\n\nIf you need help or advice about dog care services or booking, we are happy to assist you.");
}

else{
alert("🐶 مرحبًا بك في Loving Homes!\n\nإذا كنت بحاجة إلى مساعدة أو استشارة حول خدمات رعاية الكلاب أو الحجز يسعدنا مساعدتك.");
}

}