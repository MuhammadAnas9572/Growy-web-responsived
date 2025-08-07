// // Scroll reveal animations using IntersectionObserver
// document.addEventListener('DOMContentLoaded', function() {
//     const sections = document.querySelectorAll('section');
//     const observerOptions = { threshold: 0.1 };
//     const observer = new IntersectionObserver((entries, obs) => {
//       entries.forEach(entry => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add('active');
//           obs.unobserve(entry.target);
//         }
//       });
//     }, observerOptions);
  
//     sections.forEach(section => {
//       section.classList.add('reveal');
//       observer.observe(section);
//     });
//   });
  
 
    // const observer = new IntersectionObserver((entries, obs) => {
    //   entries.forEach(entry => {
    //     if (entry.isIntersecting) {
    //       entry.target.classList.add('active');
    //       obs.unobserve(entry.target);
    //     }
    //   });
    // }, observerOptions);
  
    // sections.forEach(section => {
    //   section.classList.add('reveal');
    //   observer.observe(section);
    // });
    
    // Set active nav link based on current page
    const currentPage = location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
      }
    });
  

    function addInput(sectionId, name) {
      const section = document.getElementById(sectionId);
      const input = document.createElement('input');
      input.type = 'text';
      input.name = name;
      input.style.marginTop = '10px';
      input.style.width = '100%';
      input.style.padding = '10px';
      input.style.borderRadius = '6px';
      input.style.border = '1px solid #ccc';
      section.appendChild(input);
    }

    function addTextarea(sectionId, name) {
      const section = document.getElementById(sectionId);
      const textarea = document.createElement('textarea');
      textarea.name = name;
      textarea.rows = 2;
      textarea.style.marginTop = '10px';
      textarea.style.width = '100%';
      textarea.style.padding = '10px';
      textarea.style.borderRadius = '6px';
      textarea.style.border = '1px solid #ccc';
      section.appendChild(textarea);
    }

    function addFile(sectionId, name) {
      const section = document.getElementById(sectionId);
      const input = document.createElement('input');
      input.type = 'file';
      input.name = name;
      input.accept = 'image/*';
      input.style.marginTop = '10px';
      section.appendChild(input);
    }
    

document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const navbar = document.querySelector('.navbar');

  if (toggle && navbar) {
    toggle.addEventListener('click', function () {
      navbar.classList.toggle('active');
    });
  }
});

