const quizData = [
    {
        question: "What's your vibe?",
        options: [
            { text: "Soft and cuddly 🥰", traits: { boldness: 1, softness: 3, playfulness: 1, elegance: 1 } },
            { text: "Fun and playful 🎉", traits: { boldness: 2, softness: 1, playfulness: 3, elegance: 0 } },
            { text: "Bold and energetic ⚡", traits: { boldness: 3, softness: 0, playfulness: 2, elegance: 1 } },
            { text: "Calm and chill 🌸", traits: { boldness: 0, softness: 2, playfulness: 1, elegance: 2 } }
        ]
    },
    {
        question: "What do you love most?",
        options: [
            { text: "Cozy naps and comfort 💤", traits: { boldness: 0, softness: 3, playfulness: 0, elegance: 1 } },
            { text: "Making friends and laughing 😄", traits: { boldness: 1, softness: 1, playfulness: 3, elegance: 0 } },
            { text: "Exploring new things 🗺️", traits: { boldness: 3, softness: 0, playfulness: 2, elegance: 1 } },
            { text: "Quiet time with loved ones 💕", traits: { boldness: 0, softness: 3, playfulness: 0, elegance: 2 } }
        ]
    },
    {
        question: "When meeting someone new, you...",
        options: [
            { text: "Hide behind your ears 👂", traits: { boldness: 0, softness: 3, playfulness: 0, elegance: 1 } },
            { text: "Light up and say hi! 👋", traits: { boldness: 2, softness: 1, playfulness: 3, elegance: 0 } },
            { text: "Lead the conversation 💬", traits: { boldness: 3, softness: 0, playfulness: 1, elegance: 2 } },
            { text: "Warm up gradually 🌟", traits: { boldness: 1, softness: 2, playfulness: 1, elegance: 2 } }
        ]
    },
    {
        question: "Your ideal weekend is...",
        options: [
            { text: "Snuggled in a blanket fort 🏰", traits: { boldness: 0, softness: 3, playfulness: 1, elegance: 0 } },
            { text: "With friends doing silly things 🎪", traits: { boldness: 1, softness: 0, playfulness: 3, elegance: 0 } },
            { text: "On an adventure! 🏔️", traits: { boldness: 3, softness: 0, playfulness: 2, elegance: 1 } },
            { text: "Peaceful and graceful time 🍵", traits: { boldness: 0, softness: 2, playfulness: 0, elegance: 3 } }
        ]
    },
    {
        question: "What's your greatest strength?",
        options: [
            { text: "Loyalty and kindness 💜", traits: { boldness: 0, softness: 3, playfulness: 1, elegance: 1 } },
            { text: "Courage and boldness 🔥", traits: { boldness: 3, softness: 0, playfulness: 1, elegance: 1 } },
            { text: "Sweetness and gentleness 🌸", traits: { boldness: 0, softness: 3, playfulness: 0, elegance: 2 } },
            { text: "Humor and fun energy 😆", traits: { boldness: 1, softness: 0, playfulness: 3, elegance: 0 } }
        ]
    }
];

const characters = [
    {
        name: "Bashful Bunny",
        emoji: "🐰",
        description: "Sweet, shy, and absolutely adorable! You have the softest heart and love snuggling. People feel safe around you, and your quiet kindness speaks volumes.",
        image: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=400&h=400&fit=crop",
        traits: { boldness: 0, softness: 3, playfulness: 0, elegance: 1 }
    },
    {
        name: "Bashful Kitten",
        emoji: "😸",
        description: "A gentle feline friend with a mysterious charm. You're quietly observant and have a cozy, elegant demeanor. Perfect for those who love a touch of class with their cuddles.",
        image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop",
        traits: { boldness: 1, softness: 3, playfulness: 1, elegance: 2 }
    },
    {
        name: "Amuseable Lemon",
        emoji: "🍋",
        description: "Fun, quirky, and absolutely hilarious! You have an infectious energy that makes people smile. You're friendly, optimistic, and ready for a good laugh.",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=400&fit=crop",
        traits: { boldness: 1, softness: 0, playfulness: 3, elegance: 0 }
    },
    {
        name: "Amuseable Strawberry",
        emoji: "🍓",
        description: "Sweet, cheerful, and wonderfully playful! You bring joy and sweetness wherever you go. You're the friend who makes everything fun and brings smiles to faces.",
        image: "https://images.unsplash.com/photo-1585327286749-c4a483f18e82?w=400&h=400&fit=crop",
        traits: { boldness: 0, softness: 2, playfulness: 3, elegance: 1 }
    },
    {
        name: "Amuseable Cloud",
        emoji: "☁️",
        description: "Peaceful, dreamy, and wonderfully balanced! You value calm moments and meaningful connections. You're thoughtful, gentle, and bring tranquility wherever you go.",
        image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=400&fit=crop",
        traits: { boldness: 0, softness: 3, playfulness: 0, elegance: 2 }
    },
    {
        name: "Wiggly Squid",
        emoji: "🦑",
        description: "Bold, adventurous, and always up for something new! You have that energetic, go-getter spirit and aren't afraid to try anything. Life's an adventure with you!",
        image: "https://images.unsplash.com/photo-1568152950566-c1bf43f0a86f?w=400&h=400&fit=crop",
        traits: { boldness: 3, softness: 0, playfulness: 2, elegance: 0 }
    },
    {
        name: "Jellycat Dragon",
        emoji: "🐉",
        description: "Brave and spirited with a touch of magic! You're confident, daring, and have a legendary personality. You inspire others with your boldness and charm.",
        image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=400&h=400&fit=crop",
        traits: { boldness: 3, softness: 1, playfulness: 2, elegance: 1 }
    },
    {
        name: "Smudge Snail",
        emoji: "🐌",
        description: "Slow-paced, thoughtful, and wonderfully wise. You take time to appreciate the little things and move through life with grace and intention. Quality over quantity!",
        image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=400&h=400&fit=crop",
        traits: { boldness: 0, softness: 2, playfulness: 0, elegance: 3 }
    },
    {
        name: "Fuddlewuddle Lion",
        emoji: "🦁",
        description: "Regal, confident, and naturally commanding! You have a strong presence but a gentle heart. You're the natural leader who everyone wants to follow.",
        image: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=400&h=400&fit=crop",
        traits: { boldness: 2, softness: 2, playfulness: 1, elegance: 3 }
    },
    {
        name: "Willow Lamb",
        emoji: "🐑",
        description: "Gentle, tender, and full of grace. You're like a soft breeze - calming and beautiful. You prefer a quiet life with meaningful moments and close connections.",
        image: "https://images.unsplash.com/photo-1601826212624-481b22af6286?w=400&h=400&fit=crop",
        traits: { boldness: 0, softness: 3, playfulness: 0, elegance: 2 }
    },
    {
        name: "Meadow Hedgehog",
        emoji: "🦔",
        description: "Small but mighty! You're cute, quirky, and full of personality. You might seem shy at first, but you're surprisingly fun and adventurous underneath.",
        image: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=400&h=400&fit=crop",
        traits: { boldness: 2, softness: 2, playfulness: 2, elegance: 1 }
    },
    {
        name: "Clover Kitten",
        emoji: "🐱",
        description: "Playful, graceful, and mysteriously charming. You have an elegant yet fun-loving nature. You're the perfect balance of sophistication and silliness.",
        image: "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=400&fit=crop",
        traits: { boldness: 1, softness: 1, playfulness: 2, elegance: 3 }
    },
    {
        name: "Bashful Deer",
        emoji: "🦌",
        description: "Gentle, graceful, and naturally elegant. You have a delicate beauty and kind eyes that make everyone feel welcomed. You're shy but deeply loved.",
        image: "https://images.unsplash.com/photo-1484406566174-9da000fda645?w=400&h=400&fit=crop",
        traits: { boldness: 0, softness: 3, playfulness: 0, elegance: 3 }
    },
    {
        name: "Amuseable Pear",
        emoji: "🍐",
        description: "Quirky, sweet, and uniquely charming! You're one of a kind with a fun personality. You bring unexpected joy and laughter to everyone around you.",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=400&fit=crop",
        traits: { boldness: 1, softness: 1, playfulness: 3, elegance: 1 }
    },
    {
        name: "Cheeky Crab",
        emoji: "🦀",
        description: "Playful, sassy, and full of personality! You've got attitude and charm in equal measure. You're the life of the party with a witty sense of humor.",
        image: "https://images.unsplash.com/photo-1568152950566-c1bf43f0a86f?w=400&h=400&fit=crop",
        traits: { boldness: 2, softness: 0, playfulness: 3, elegance: 1 }
    },
    {
        name: "Jellycat Swan",
        emoji: "🦢",
        description: "Elegant, graceful, and poised. You move through life with sophistication and beauty. You're thoughtful, refined, and naturally captivating.",
        image: "https://images.unsplash.com/photo-1568156410328-804ab1baf969?w=400&h=400&fit=crop",
        traits: { boldness: 1, softness: 2, playfulness: 0, elegance: 3 }
    },
    {
        name: "Cosmo Fox",
        emoji: "🦊",
        description: "Clever, bold, and wonderfully mischievous! You've got intelligence paired with an adventurous spirit. You're cunning but lovable.",
        image: "https://images.unsplash.com/photo-1567270671170-fdc10a5bf831?w=400&h=400&fit=crop",
        traits: { boldness: 3, softness: 0, playfulness: 2, elegance: 1 }
    },
    {
        name: "Cortunix Quail",
        emoji: "🐦",
        description: "Small, cheerful, and full of spirit! You're energetic and optimistic, bringing brightness wherever you go. You might be tiny, but your personality is mighty!",
        image: "https://images.unsplash.com/photo-1444464666175-1ca127d30175?w=400&h=400&fit=crop",
        traits: { boldness: 2, softness: 1, playfulness: 3, elegance: 0 }
    },
    {
        name: "Bashful Pig",
        emoji: "🐷",
        description: "Adorably chubby and full of love! You're soft-hearted, sweet, and probably love good snacks and cozy times. You're everyone's favorite cuddle buddy.",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
        traits: { boldness: 0, softness: 3, playfulness: 2, elegance: 0 }
    },
    {
        name: "Jellycat Phoenix",
        emoji: "🔥",
        description: "Fiery, bold, and reborn with every challenge! You have incredible courage and an unshakeable spirit. You inspire others with your strength and resilience.",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=400&fit=crop",
        traits: { boldness: 3, softness: 0, playfulness: 1, elegance: 2 },
        price: 64
    }
];

const shopItems = characters.map((character, index) => ({
    id: index,
    name: character.name,
    image: character.image,
    price: character.price || 39,
    description: character.description
}));

let cart = [];
let currentQuestion = 0;
let scores = { boldness: 0, softness: 0, playfulness: 0, elegance: 0 };

function startQuiz() {
    currentQuestion = 0;
    scores = { boldness: 0, softness: 0, playfulness: 0, elegance: 0 };
    showScreen('quiz-screen');
    loadQuestion();
}

function loadQuestion() {
    const question = quizData[currentQuestion];
    
    document.getElementById('current-question').textContent = currentQuestion + 1;
    document.getElementById('total-questions').textContent = quizData.length;
    
    const progressPercent = ((currentQuestion + 1) / quizData.length) * 100;
    document.getElementById('progress-fill').style.width = progressPercent + '%';
    
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option.text;
        button.onclick = () => selectAnswer(option.traits);
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedTraits) {
    scores.boldness += selectedTraits.boldness || 0;
    scores.softness += selectedTraits.softness || 0;
    scores.playfulness += selectedTraits.playfulness || 0;
    scores.elegance += selectedTraits.elegance || 0;
    
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.disabled = true);
    
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

function getCharacter() {
    // Find closest matching character based on trait differences
    let closestCharacter = characters[0];
    let smallestDifference = Infinity;
    let closeMatches = [];
    
    characters.forEach((character) => {
        const difference = Math.abs(character.traits.boldness - scores.boldness) +
                         Math.abs(character.traits.softness - scores.softness) +
                         Math.abs(character.traits.playfulness - scores.playfulness) +
                         Math.abs(character.traits.elegance - scores.elegance);
        
        if (difference < smallestDifference) {
            smallestDifference = difference;
            closeMatches = [character];
        } else if (difference === smallestDifference) {
            closeMatches.push(character);
        }
    });
    
    // If multiple characters match equally, pick one randomly for variety
    if (closeMatches.length > 1) {
        return closeMatches[Math.floor(Math.random() * closeMatches.length)];
    }
    
    return closestCharacter;
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function showResults() {
    const character = getCharacter();
    
    document.getElementById('character-emoji').textContent = character.emoji;
    document.getElementById('character-name').textContent = "You are... " + character.name;
    document.getElementById('character-description').textContent = character.description;
    document.getElementById('character-image').src = character.image;
    
    showScreen('results-screen');
}

function restartQuiz() {
    showScreen('welcome-screen');
}

function openShop() {
    renderShop();
    renderCart();
    showScreen('shop-screen');
}

function renderShop() {
    const productsList = document.getElementById('products-list');
    productsList.innerHTML = '';

    shopItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="product-footer">
                <span class="product-price">€${item.price.toFixed(2)}</span>
                <button class="btn btn-primary" onclick="addToCart(${item.id})">Add to cart</button>
            </div>
        `;
        productsList.appendChild(card);
    });
}

function addToCart(itemId) {
    const cartItem = cart.find(item => item.id === itemId);
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ id: itemId, quantity: 1 });
    }
    renderCart();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    renderCart();
}

function renderCart() {
    const cartItemsElement = document.getElementById('cart-items');
    cartItemsElement.innerHTML = '';

    let total = 0;
    let count = 0;

    cart.forEach(cartItem => {
        const product = shopItems.find(item => item.id === cartItem.id);
        const itemTotal = product.price * cartItem.quantity;
        total += itemTotal;
        count += cartItem.quantity;

        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div class="item-info">
                <strong>${product.name}</strong>
                <span>€${product.price.toFixed(2)} x ${cartItem.quantity}</span>
                <span>€${itemTotal.toFixed(2)}</span>
            </div>
            <button onclick="removeFromCart(${product.id})">Remove</button>
        `;
        cartItemsElement.appendChild(itemElement);
    });

    if (cart.length === 0) {
        cartItemsElement.innerHTML = '<p>Your cart is empty. Add some Jellycats!</p>';
    }

    document.getElementById('cart-count').textContent = count;
    document.getElementById('cart-total').textContent = `€${total.toFixed(2)}`;
    document.getElementById('delivery-estimate').textContent = `${calculateDeliveryDays(count)} days`;
}

function calculateDeliveryDays(quantity) {
    if (quantity === 0) return '0';
    if (quantity === 1) return 2;
    if (quantity <= 3) return 3;
    if (quantity <= 6) return 4;
    return 5;
}

function checkoutCart() {
    const name = document.getElementById('card-name').value.trim();
    const number = document.getElementById('card-number').value.trim();
    const expiry = document.getElementById('card-expiry').value.trim();
    const cvc = document.getElementById('card-cvc').value.trim();

    if (cart.length === 0) {
        alert('Your cart is empty. Add some Jellycats first!');
        return;
    }
    if (!name || !number || !expiry || !cvc) {
        alert('Please fill in all card fields to complete the purchase.');
        return;
    }

    alert(`Thank you, ${name}! Your order is confirmed. Estimated delivery in ${calculateDeliveryDays(cart.reduce((sum, item) => sum + item.quantity, 0))} days.`);
    cart = [];
    document.getElementById('card-name').value = '';
    document.getElementById('card-number').value = '';
    document.getElementById('card-expiry').value = '';
    document.getElementById('card-cvc').value = '';
    renderCart();
}

window.addEventListener('DOMContentLoaded', () => {
    showScreen('welcome-screen');
});
