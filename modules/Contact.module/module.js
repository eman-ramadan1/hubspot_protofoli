<script>
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  const successMessage = document.getElementById('successMessage');

  if (!form || !successMessage) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // ❌ يمنع الإرسال الحقيقي

    // Reset form
    form.reset();

    // Show success message
    successMessage.style.display = 'block';

    // Scroll to message
    successMessage.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

    // Optional: hide message after 5 seconds
    setTimeout(() => {
      successMessage.style.display = 'none';
    }, 5000);
  });
});
</script>





// <script>
// document.addEventListener('DOMContentLoaded', function () {
//   const form = document.getElementById('contactForm');
//   const successMessage = document.getElementById('successMessage');

//   if (!form) return;

//   form.addEventListener('submit', function (e) {
//     e.preventDefault();

//     emailjs.sendForm(
//       'service_6w6zgn6',
//       'template_jgeqgov',
//       form
//     ).then(() => {
//       form.reset();
//       successMessage.style.display = 'block';

//       successMessage.scrollIntoView({
//         behavior: 'smooth',
//         block: 'center'
//       });
//     }).catch((error) => {
//       alert('Message failed to send 😥');
//       console.error(error);
//     });
//   });
// });
// </script>
