// الانتقال من صفحة 1 إلى صفحة 2
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const nameForm = document.getElementById("nameForm");
const nameInput = document.getElementById("nameInput");
const employeeName = document.getElementById("employeeName");

// زر الحفظ و canvas
const saveBtn = document.getElementById("saveBtn");
const canvas = document.getElementById("canvas");
const img = document.querySelector(".greeting-img");

nameForm.addEventListener("submit", function(e){
  e.preventDefault();
  const name = nameInput.value.trim();
  if(name === "") return;

  // إضافة الاسم على الصفحة الثانية
  employeeName.textContent = name;

  // الانتقال للصفحة الثانية
  page1.classList.remove("active");
  page2.classList.add("active");
});

// حفظ الصورة مع الاسم باستخدام Canvas
saveBtn.addEventListener("click", function(){
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d");

  // رسم الصورة
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // إضافة الاسم على الصورة
  ctx.font = "12px Arial";
ctx.fillStyle = "#046c50";
ctx.textAlign = "center";
ctx.textBaseline = "middle";
ctx.fillText(employeeName.textContent, 140, 345); // نفس top من CSS

  // إنشاء رابط التحميل
  const link = document.createElement("a");
  link.download = "ramadan_with_name.png";
  link.href = canvas.toDataURL();
  link.click();
});
