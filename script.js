const items = document.querySelectorAll(".project");

window.addEventListener("scroll", () => {
    items.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            let name = document.getElementById("name").value.trim();
            let email = document.getElementById("email").value.trim();
            let message = document.getElementById("message").value.trim();

            if (name === "" || email === "" || message === "") {
                alert("Please fill all fields");
                return;
            }

      
            let phone = "2348083256068";

      
            let text = encodeURIComponent(
                `Hello, my name is ${name}
Email: ${email}
Message: ${message}`
            );

  
            let url = `https://wa.me/${phone}?text=${text}`;
            window.open(url, "_blank");
        });
    }
});


function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgress');
  if (!progressBar) return;
  
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (scrollTop / scrollHeight) * 100;
    progressBar.style.width = scrolled + '%';
  });
}


function initCustomCursor() {
  const cursor = document.getElementById('customCursor');
  if (!cursor) return;
  
  if (window.matchMedia('(pointer: coarse)').matches) {
    cursor.style.display = 'none';
    return;
  }
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
  });
  
  const interactiveElements = document.querySelectorAll('a, button, .btn, .project, .skill-card, input, textarea');
  
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
}


document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initCustomCursor();
});