/* =========================================
   USER AUTHENTICATION
========================================= */

async function hashPassword(password) {
    if (!window.crypto || !window.crypto.subtle) {
        throw new Error("Please open this website using localhost or HTTPS to use password hashing.");
    }
    const iterations = 210000;
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations, hash: "SHA-256" }, key, 256);
    const toHex = bytes => Array.from(new Uint8Array(bytes)).map(byte => byte.toString(16).padStart(2, "0")).join("");
    return `pbkdf2$${iterations}$${toHex(salt)}$${toHex(bits)}`;
}

async function verifyPassword(password, storedHash) {
    // Backward compatibility for accounts created by the earlier demo build.
    if (typeof storedHash === "string" && !storedHash.startsWith("pbkdf2$")) {
        const encoded = new TextEncoder().encode(password);
        const oldHash = await crypto.subtle.digest("SHA-256", encoded);
        const hex = Array.from(new Uint8Array(oldHash)).map(byte => byte.toString(16).padStart(2, "0")).join("");
        return hex === storedHash;
    }
    const [, rounds, saltHex, expected] = String(storedHash || "").split("$");
    if (!rounds || !saltHex || !expected) return false;
    const salt = new Uint8Array(saltHex.match(/.{2}/g).map(byte => parseInt(byte, 16)));
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: Number(rounds), hash: "SHA-256" }, key, 256);
    const actual = Array.from(new Uint8Array(bits)).map(byte => byte.toString(16).padStart(2, "0")).join("");
    return actual === expected;
}

function showPassword(inputId, button) {
    const input = document.getElementById(inputId);

    if (!input || !button) return;

    const isVisible = input.type === "password";
    input.type = isVisible ? "text" : "password";

    const label = isVisible ? "Hide password" : "Show password";
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
    button.setAttribute("aria-pressed", String(isVisible));

    // A quiet, lightweight line icon keeps the control present without
    // competing with the form or drawing too much attention.
    button.innerHTML = isVisible
        ? `
            <svg class="password-eye-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M3 3l18 18"></path>
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"></path>
                <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a14.8 14.8 0 0 1-3.1 3.8"></path>
                <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.5 0 2.8-.3 4-.9"></path>
            </svg>
        `
        : `
            <svg class="password-eye-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"></path>
                <path d="M9.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 0 0-5 0Z"></path>
                <path d="M12 8.8v.2"></path>
            </svg>
        `;
}

function loginPage() {
    return `
        <section class="auth-page auth-login-page">
            <div class="auth-layout">

                <div class="auth-welcome">
                    <div class="auth-welcome-copy">
                        <span class="auth-kicker">BLUSH &amp; BLOOM · BEAUTY STORE</span>
                        <h1>Welcome Back</h1>

                    <p>
                        Your beauty favorites are waiting for you.
                        Sign in and continue your Blush &amp; Bloom journey.
                        </p>
                        <span class="auth-caption">A little beauty, a lot of confidence.</span>
                    </div>
                </div>

                <div class="auth-form-side">
                    <h2>Log In</h2>

                    <p class="auth-subtitle">
                        Enter your account details to continue.
                    </p>

                    <div id="form-message" class="form-message"></div>

                    <form onsubmit="loginUser(event)">
                        <div class="form-group">
                            <label for="login-email">Email Address</label>

                            <input
                                type="email"
                                id="login-email"
                                placeholder="Enter your email"
                                autocomplete="email"
                                required
                            >
                        </div>

                        <div class="form-group">
                            <label for="login-password">Password</label>

                            <div class="password-wrapper">
                                <input
                                    type="password"
                                    id="login-password"
                                    placeholder="Enter your password"
                                    autocomplete="current-password"
                                    required
                                >

                                <button
                                    type="button"
                                    class="password-toggle"
                                    onclick="showPassword('login-password', this)"
                                    aria-label="Show password"
                                    aria-pressed="false"
                                    title="Show password"
                                >
                                    <svg class="password-eye-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"></path>
                                        <circle cx="12" cy="12" r="3"></circle>
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div class="auth-options">
                            <label class="check-label">
                                <input type="checkbox" id="remember-me">
                                Remember me
                            </label>

                            <a
                                href="#login"
                                class="text-link"
                                onclick="showToast('Please contact customer support for password assistance.');return false;"
                            >
                                Forgot Password?
                            </a>
                        </div>

                        <button type="submit" class="auth-submit">
                            LOG IN
                        </button>
                    </form>

                    <p class="auth-switch">
                        Don't have an account?
                        <a href="#register" class="text-link">Create one</a>
                    </p>
                    <p class="auth-switch admin-setup-link">
                        Store owner? <a href="#admin-setup" class="text-link">Set up store administrator</a>
                    </p>
                </div>

            </div>
        </section>
    `;
}

function registerPage() {
    return `
        <section class="auth-page auth-register-page">
            <div class="auth-layout">
                <div class="auth-welcome">
                    <div class="auth-welcome-copy">
                        <span class="auth-kicker">BLUSH &amp; BLOOM · BEAUTY STORE</span>
                        <h1>Your Beauty Story Starts Here</h1>
                        <p>Find your favorites, explore new looks, and enjoy every little moment of self-care.</p>
                        <span class="auth-caption">Feel beautiful. Bloom confidently.</span>
                    </div>
                </div>

                <div class="auth-form-side register-form-side">
                    <h2 id="register-heading">Create Your Account</h2>
                    <p class="auth-subtitle" id="register-subtitle">First, tell us a little about yourself.</p>
                    <div id="form-message" class="form-message" role="alert" aria-live="polite"></div>

                    <form id="register-form" novalidate onsubmit="registerUser(event)">
                        <div id="register-step-one" class="register-step-panel">
                            <div class="register-fields register-personal-fields">
                                <div class="form-group">
                                    <label for="first-name">First Name</label>
                                    <input id="first-name" type="text" placeholder="Enter your first name" autocomplete="given-name" required>
                                </div>
                                <div class="form-group">
                                    <label for="last-name">Last Name</label>
                                    <input id="last-name" type="text" placeholder="Enter your last name" autocomplete="family-name" required>
                                </div>
                                <div class="form-group full-width">
                                    <label for="register-email">Email Address</label>
                                    <input id="register-email" type="email" placeholder="you@example.com" autocomplete="email" required>
                                </div>
                                <div class="form-group full-width">
                                    <label for="mobile-number">Mobile Number</label>
                                    <input id="mobile-number" type="tel" placeholder="09XXXXXXXXX" pattern="09[0-9]{9}" maxlength="11" inputmode="numeric" autocomplete="tel" required>
                                </div>
                                <div class="form-group full-width">
                                    <label for="complete-address">Complete Address</label>
                                    <textarea id="complete-address" placeholder="House/Unit No., Street, Barangay, City/Municipality, Province" autocomplete="street-address" rows="2" required></textarea>
                                </div>
                            </div>
                            <button type="button" class="auth-submit register-next-btn" onclick="goToRegisterStepTwo()">NEXT</button>
                            <p class="register-login-switch">Already have an account? <a href="#login" class="register-text-link">Log in</a></p>
                        </div>

                        <div id="register-step-two" class="register-step-panel" hidden>
                            <div class="form-group">
                                <label for="register-username">Username</label>
                                <input id="register-username" type="text" placeholder="Choose a username" autocomplete="username" minlength="3" required>
                            </div>
                            <div class="form-group">
                                <label for="register-password">Password</label>
                                <div class="password-wrapper">
                                    <input id="register-password" type="password" placeholder="Create a password" autocomplete="new-password" minlength="8" oninput="checkPasswordStrength()" required>
                                    <button type="button" class="password-toggle" onclick="showPassword('register-password', this)" aria-label="Show password" aria-pressed="false" title="Show password">
                                        <svg class="password-eye-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                    </button>
                                </div>
                                <div class="password-strength"><span id="strength-label">Password strength</span><div class="strength-track"><div id="strength-fill" class="strength-fill"></div></div></div>
                            </div>
                            <div class="form-group">
                                <label for="confirm-password">Confirm Password</label>
                                <div class="password-wrapper">
                                    <input id="confirm-password" type="password" placeholder="Enter your password again" autocomplete="new-password" required>
                                    <button type="button" class="password-toggle" onclick="showPassword('confirm-password', this)" aria-label="Show password" aria-pressed="false" title="Show password">
                                        <svg class="password-eye-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                    </button>
                                </div>
                            </div>
                            <label class="check-label register-terms-label">
                                <input type="checkbox" id="terms">
                                <span>I agree to the <a href="#terms-and-conditions" class="text-link terms-link" onclick="openTermsModal(event)">Terms and Conditions</a>.</span>
                            </label>
                            <div class="register-step-actions">
                                <button type="submit" class="auth-submit">CREATE ACCOUNT</button>
                                <button type="button" class="register-back-text" onclick="goToRegisterStepOne()">back</button>
                            </div>
                        </div>
                    </form>

                </div>
            </div>
            <div class="terms-modal" id="terms-modal" hidden role="dialog" aria-modal="true" aria-labelledby="terms-modal-title">
                <div class="terms-modal-backdrop" onclick="closeTermsModal()"></div>
                <div class="terms-modal-card">
                    <button type="button" class="terms-modal-close" onclick="closeTermsModal()" aria-label="Close terms and conditions">&times;</button>
                    <span class="auth-kicker">BLUSH &amp; BLOOM</span>
                    <h2 id="terms-modal-title">Terms and Conditions</h2>
                    <p>By creating a Blush &amp; Bloom account, you agree to the following terms:</p>
                    <ol>
                        <li><strong>Accurate information:</strong> You agree to provide complete, accurate, and current personal and contact information and to update it when necessary.</li>
                        <li><strong>Account eligibility and security:</strong> You are responsible for maintaining the confidentiality of your username and password and for all activity carried out through your account. Notify the website administrator if you believe your account has been accessed without permission.</li>
                        <li><strong>Acceptable use:</strong> You agree to use Blush &amp; Bloom for lawful purposes, provide truthful information, and refrain from attempting to disrupt, misuse, or gain unauthorized access to the website.</li>
                        <li><strong>Orders and product information:</strong> Product descriptions, prices, availability, and order details may change. Orders are subject to the information and availability confirmed by the website at the time of purchase.</li>
                        <li><strong>Personal information and privacy:</strong> The information you provide may be used to operate your account, process orders, provide customer support, and improve your shopping experience. Your information should be handled responsibly and should not be shared by you unless you have permission to do so.</li>
                        <li><strong>Account accuracy and activity:</strong> You agree not to impersonate another person or create an account using another person's contact details without authorization.</li>
                        <li><strong>Updates to these terms:</strong> These terms may be updated when website features or operating requirements change. Continued use of the account after an update constitutes acceptance of the revised terms.</li>
                    </ol>
                    <button type="button" class="auth-submit" onclick="closeTermsModal()">I UNDERSTAND</button>
                </div>
            </div>
        </section>
    `;
}

function goToRegisterStepTwo() {
    const fields = ["first-name", "last-name", "register-email", "mobile-number", "complete-address"];
    for (const id of fields) {
        const field = document.getElementById(id);
        if (!field) continue;
        if (id === "first-name" || id === "last-name") {
            if (field.value.trim().length < 2) {
                showFormMessage("Please enter your first and last name.", "error");
                field.focus();
                return;
            }
        } else if (id === "register-email") {
            field.value = field.value.trim();
            if (!field.value || !field.checkValidity()) {
                showFormMessage("Please enter a valid email address.", "error");
                field.focus();
                return;
            }
        } else if (id === "mobile-number") {
            if (!/^09\d{9}$/.test(field.value.trim())) {
                showFormMessage("Please enter a valid 11-digit Philippine mobile number.", "error");
                field.focus();
                return;
            }
        } else if (!field.value.trim()) {
            showFormMessage("Please complete your address before continuing.", "error");
            field.focus();
            return;
        }
    }
    document.getElementById("register-step-one").hidden = true;
    document.getElementById("register-step-two").hidden = false;
    document.getElementById("register-heading").textContent = "Set Up Your Account";
    document.getElementById("register-subtitle").textContent = "Choose a username and create a secure password.";
    showFormMessage("", "");
    document.getElementById("register-username").focus();
}

function goToRegisterStepOne() {
    document.getElementById("register-step-two").hidden = true;
    document.getElementById("register-step-one").hidden = false;
    document.getElementById("register-heading").textContent = "Create Your Account";
    document.getElementById("register-subtitle").textContent = "First, tell us a little about yourself.";
    showFormMessage("", "");
    document.getElementById("first-name").focus();
}

function openTermsModal(event) {
    if (event) event.preventDefault();
    const modal = document.getElementById("terms-modal");
    if (modal) {
        modal.hidden = false;
        document.body.classList.add("modal-open");
        const closeButton = modal.querySelector(".terms-modal-close");
        if (closeButton) closeButton.focus();
    }
}

function closeTermsModal() {
    const modal = document.getElementById("terms-modal");
    if (modal) modal.hidden = true;
    document.body.classList.remove("modal-open");
}

async function loginUser(event) {
    event.preventDefault();
    const submitButton = event.currentTarget.querySelector('button[type="submit"]');
    if (submitButton?.disabled) return;
    if (submitButton) { submitButton.disabled = true; submitButton.textContent = "SIGNING IN..."; }

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    const user = database.users.find(account => account.email === email);

    if (!user) {
        showFormMessage("No account was found with that email address.", "error");
        if (submitButton) { submitButton.disabled = false; submitButton.textContent = "LOG IN"; }
        return;
    }

    try {
        const passwordMatches = await verifyPassword(password, user.password);

        if (!passwordMatches) {
            showFormMessage("Incorrect password. Please try again.", "error");
            if (submitButton) { submitButton.disabled = false; submitButton.textContent = "LOG IN"; }
            return;
        }

        database.currentUser = user.id;
        if (!String(user.password || "").startsWith("pbkdf2$")) {
            user.password = await hashPassword(password);
        }

        if (!saveDatabase()) {
            database.currentUser = null;
            showFormMessage("Unable to save your login. Please try again.", "error");
            if (submitButton) { submitButton.disabled = false; submitButton.textContent = "LOG IN"; }
            return;
        }

        showToast("Welcome back, " + user.firstName + "!");
        const destination = authReturnPage || "home";
        authReturnPage = "home";
        navigate(destination);

    } catch (error) {
        showFormMessage(error.message, "error");
        if (submitButton) { submitButton.disabled = false; submitButton.textContent = "LOG IN"; }
    }
}

async function registerUser(event) {
    event.preventDefault();

    const firstName = document.getElementById("first-name").value.trim();
    const lastName = document.getElementById("last-name").value.trim();
    const email = document.getElementById("register-email").value.trim().toLowerCase();
    const mobile = document.getElementById("mobile-number").value.trim();
    const address = document.getElementById("complete-address").value.trim();
    const username = document.getElementById("register-username").value.trim();
    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    const terms = document.getElementById("terms").checked;

    if (firstName.length < 2 || lastName.length < 2) {
        showFormMessage("Please enter your first and last name.", "error");
        return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        goToRegisterStepOne();
        showFormMessage("Please enter a valid email address.", "error");
        return;
    }

    if (!/^09\d{9}$/.test(mobile)) {
        showFormMessage("Please enter a valid 11-digit Philippine mobile number.", "error");
        return;
    }

    if (!address) {
        goToRegisterStepOne();
        showFormMessage("Please enter your complete address.", "error");
        return;
    }

    if (username.length < 3) {
        showFormMessage("Your username must contain at least 3 characters.", "error");
        return;
    }

    if (password.length < 8) {
        showFormMessage("Your password must contain at least 8 characters.", "error");
        return;
    }

    if (password !== confirmPassword) {
        showFormMessage("Your passwords do not match.", "error");
        return;
    }

    if (!terms) {
        showFormMessage("Please agree to the Terms and Conditions.", "error");
        return;
    }

    const existingUser = database.users.find(user => user.email === email);

    if (existingUser) {
        showFormMessage("An account with this email already exists.", "error");
        return;
    }

    const existingUsername = database.users.find(user => (user.username || "").toLowerCase() === username.toLowerCase());
    if (existingUsername) {
        showFormMessage("That username is already taken. Please choose another.", "error");
        return;
    }

    const registerButton = event.currentTarget.querySelector('button[type="submit"]');
    if (registerButton?.disabled) return;
    if (registerButton) { registerButton.disabled = true; registerButton.textContent = "CREATING ACCOUNT..."; }

    try {
        const passwordHash = await hashPassword(password);

        const newUser = {
            id: Date.now().toString(),
            firstName,
            lastName,
            email,
            mobile,
            address,
            username,
            password: passwordHash,
            role: "customer",
            cart: [],
            wishlist: [],
            orders: [],
            addresses: []
        };

        database.users.push(newUser);
        database.currentUser = newUser.id;

        if (!saveDatabase()) {
            database.users = database.users.filter(user => user.id !== newUser.id);
            database.currentUser = null;
            showFormMessage("Unable to create your account. Please try again.", "error");
            return;
        }

        showToast("Your account has been created!");
        const destination = authReturnPage || "home";
        authReturnPage = "home";
        navigate(destination);

    } catch (error) {
        showFormMessage(error.message, "error");
    } finally {
        if (registerButton) { registerButton.disabled = false; registerButton.textContent = "CREATE ACCOUNT"; }
    }
}

function checkPasswordStrength() {
    const input = document.getElementById("register-password");
    const label = document.getElementById("strength-label");
    const fill = document.getElementById("strength-fill");

    if (!input || !label || !fill) return;

    const password = input.value;

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const levels = [
        { text: "Password strength", width: "0%" },
        { text: "Weak password", width: "25%" },
        { text: "Fair password", width: "50%" },
        { text: "Good password", width: "75%" },
        { text: "Strong password", width: "100%" }
    ];

    label.textContent = levels[score].text;
    fill.style.width = levels[score].width;
}

