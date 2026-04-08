const button = document.getElementById('click-me');
const heading = document.getElementById('main-heading');

button.addEventListener('click', () => {
  heading.style.color = heading.style.color === 'red' ? 'black' : 'red';
  console.log("Button was clicked! Heading color was toggled successfully.");
});
