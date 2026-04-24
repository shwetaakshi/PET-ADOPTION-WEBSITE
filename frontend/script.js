// Pet landing page interactions and component rendering.
const petGrid = document.getElementById('petGrid');
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const faqCards = document.querySelectorAll('.faq-card');

const pets = [
  {
    name: 'Sunny',
    type: 'Dog',
    breed: 'Golden Retriever',
    description: 'A joyful pup who loves long walks and afternoon cuddles.',
    traits: ['Friendly', 'Playful', 'Loyal'],
    image: 'assets/images/sunny.jpg',
  },
  {
    name: 'Luna',
    type: 'Cat',
    breed: 'Siamese',
    description: 'Graceful and curious, Luna adores quiet window-side naps.',
    traits: ['Gentle', 'Curious', 'Calm'],
    image: 'assets/images/luna.jpg',
  },
  {
    name: 'Milo',
    type: 'Rabbit',
    breed: 'Mini Lop',
    description: 'Soft and sweet, Milo is perfect for a loving family home.',
    traits: ['Sweet', 'Gentle', 'Playful'],
    image: 'assets/images/milo.jpg',
  },
  {
    name: 'Coco',
    type: 'Bird',
    breed: 'Cockatiel',
    description: 'A cheerful companion who loves singing and attention.',
    traits: ['Chatty', 'Friendly', 'Bright'],
    image: 'assets/images/coco.jpg',
  },
  {
    name: 'Nala',
    type: 'Dog',
    breed: 'Beagle',
    description: 'Curious and energetic — ready for adventure and belly rubs.',
    traits: ['Curious', 'Affectionate', 'Active'],
    image: 'assets/images/nala.jpg',
  },
  {
    name: 'Mochi',
    type: 'Cat',
    breed: 'Scottish Fold',
    description: 'Loves quiet cuddles and watching the world from a cozy corner.',
    traits: ['Chill', 'Soft', 'Affectionate'],
    image: 'assets/images/mochi.jpg',
  },
  {
    name: 'Peaches',
    type: 'Rabbit',
    breed: 'Dutch',
    description: 'Playful bunny who enjoys nibbling treats and gentle pets.',
    traits: ['Playful', 'Sweet', 'Soft'],
    image: 'assets/images/peaches.jpg',
  },
  {
    name: 'Sky',
    type: 'Bird',
    breed: 'Budgie',
    description: 'Bright, social, and always ready to brighten your day.',
    traits: ['Social', 'Lively', 'Smart'],
    image: 'assets/images/sky.jpg',
  },
];

function renderPets() {
  petGrid.innerHTML = pets
    .map((pet) => `
      <article class="pet-card fade-up">
        <img src="${pet.image}" alt="${pet.name}" />
        <div class="pet-card-body">
          <span class="pet-category">${pet.type}</span>
          <h3>${pet.name}</h3>
          <p><strong>${pet.breed}</strong></p>
          <p>${pet.description}</p>
          <div class="pet-traits">
            ${pet.traits.map((trait) => `<span class="pet-trait">${trait}</span>`).join('')}
          </div>
        </div>
      </article>
    `)
    .join('');
}

function initFAQ() {
  faqCards.forEach((card) => {
    const question = card.querySelector('.faq-question');
    question.addEventListener('click', () => {
      card.classList.toggle('active');
    });
  });
}

function initForm() {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formFeedback.textContent = '';

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
      formFeedback.textContent = 'Please fill in all fields before sending.';
      formFeedback.style.color = '#d14462';
      return;
    }

    formFeedback.textContent = 'Thanks for reaching out! We will respond soon.';
    formFeedback.style.color = '#3b2c59';
    contactForm.reset();
  });
}

function initScrollAnimations() {
  const observers = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  observers.forEach((element) => observer.observe(element));
}

renderPets();
initFAQ();
initForm();
initScrollAnimations();
