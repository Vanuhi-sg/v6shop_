let cart = [];

function addToCart(name, price){
    cart.push({name, price});
    alert(name + " ավելացվեց զամբյուղ");
    saveCart();
}

function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart(){
    let data = JSON.parse(localStorage.getItem("cart")) || [];
    cart = data;

    let container = document.getElementById("cart-items");
    let total = 0;

    if(container){
        container.innerHTML = "";

        cart.forEach(item => {
            container.innerHTML += `
                <div class="cart-item">
                    <h3>${item.name}</h3>
                    <p>${item.price} AMD</p>
                </div>
            `;
            total += item.price;
        });

        document.getElementById("total").innerText =
        "Ընդհանուր՝ " + total + " AMD";
    }
}

window.onload = loadCart;

// REGISTER

function register(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password =
    document.getElementById("password").value;

    // EMAIL CHECK
    let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        alert("Մուտքագրեք ճիշտ email");
        return;
    }

    // PASSWORD CHECK
    if(password.length < 8){
        alert("Գաղտնաբառը պետք է լինի առնվազն 8 նիշ");
        return;
    }

    // SAVE USER
    let user = {
        name,
        email,
        password
    };

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

    alert("Գրանցումը հաջողվեց");

    window.location.href = "login.html";
}


// LOGIN

function login(){

    let email =
    document.getElementById("loginEmail").value;

    let password =
    document.getElementById("loginPassword").value;

    let savedUser =
    JSON.parse(localStorage.getItem("user"));

    if(savedUser == null){
        alert("Օգտատեր գոյություն չունի");
        return;
    }

    if(
        email == savedUser.email &&
        password == savedUser.password
    ){

        localStorage.setItem("loggedIn", "true");

        alert("Բարի գալուստ");

        window.location.href = "index.html";
    }
    else{
        alert("Սխալ email կամ գաղտնաբառ");
    }
}


// CHECK LOGIN

function checkLogin(){

    let loggedIn =
    localStorage.getItem("loggedIn");

    let headerButtons =
    document.querySelector(".header-buttons");

    if(loggedIn == "true"){

        headerButtons.innerHTML = `
            <a href="#" onclick="logout()">
            Դուրս գալ
            </a>

            <a href="cart.html">
            🛒 Զամբյուղ
            </a>
        `;
    }
}


// LOGOUT

function logout(){

    localStorage.removeItem("loggedIn");

    window.location.href = "login.html";
}


checkLogin();

function searchProducts(){

    let input =
    document.getElementById("searchInput")
    .value.toLowerCase();

    let cards =
    document.querySelectorAll(".card");

    cards.forEach(card => {

        let title =
        card.querySelector("h2")
        .innerText.toLowerCase();

        if(title.includes(input)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

}