// عند الضغط على أي أيقونة، الانتقال للصفحة المحددة
document.querySelectorAll('.icon-card').forEach(card => {
  card.addEventListener('click', () => {
    const page = card.getAttribute('data-page');
    window.location.href = page;
  });
});





const bookArea = document.getElementById("bookArea");
const book3D = document.getElementById("book3D");

bookArea.addEventListener("mousemove", function(e) {
    const rect = bookArea.getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;

    const rotateY = (x / rect.width - 0.5) * 40; 
    const rotateX = -(y / rect.height - 0.5) * 40; 

    book3D.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
});

bookArea.addEventListener("mouseleave", function() {
    book3D.style.transform = "rotateX(12deg) rotateY(-18deg) scale(1)";
});

// إضافة فتح/غلق عند النقر
let isOpen = false;
bookArea.addEventListener("click", function() {
    if (!isOpen) {
        book3D.style.transform += " rotateY(20deg)";
        isOpen = true;
    } else {
        book3D.style.transform = "rotateX(12deg) rotateY(-18deg) scale(1)";
        isOpen = false;
    }
});



// ======================================================= Start visit Functions 

document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll('.icon-card').forEach(card => {
    card.addEventListener('click', () => {
      const targetPage = card.getAttribute("data-page");
      if (targetPage === "visit.html") {
        window.location.href = "visit.html";
      } else {
        window.location.href = "login.html";
      }
    });
  });
});


// ======================================================= End visit Functions 




// ======================================================= Start Logine Functions 

// تحديد كل كرت أيقونة
document.querySelectorAll('.icon-card').forEach(card => {
  card.addEventListener('click', () => {
    const page = card.getAttribute('data-page');

    // إذا كانت صفحة الزائر، نذهب لصفحة عامة
    if(page === 'guest.html') {
      window.location.href = 'guestPage.html'; // الصفحة العامة
    } else {
      // باقي الأيقونات تذهب لصفحة تسجيل دخول
      window.location.href = 'login.html'; // صفحة تسجيل الدخول العامة
    }
  });
});
// ======================================================= End Logine Functions 
