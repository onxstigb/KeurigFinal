import { auth } from "../lib/firebase.js";
import {
    signInWithEmailAndPassword
} from "firebase/auth";

export default function login() {
    return `
        <main class="login-page">

            <header class="login-header">
                <a href="#home">
                    <img src="../../public/images/logo.png" alt="Keurig">
                </a>
            </header>

            <section class="login-main">

                <div class="login-form-container">

                    <h1>Sign In</h1>

                    <form id="login-form">

                        <div class="login-input-group">
                            <label for="login-email">
                                Enter email address*
                            </label>

                            <input
                                type="email"
                                id="login-email"
                                required
                            >
                        </div>

                        <div
                            class="login-input-group password-group"
                            id="password-group"
                            hidden
                        >
                            <label for="login-password">
                                Enter password*
                            </label>

                            <input
                                type="password"
                                id="login-password"
                            >
                        </div>

                        <p id="login-error" class="login-error"></p>

                        <button
                            type="submit"
                            class="login-submit"
                            id="login-submit"
                        >
                            CONTINUE
                        </button>

                    </form>

                    <p class="login-create-account">
                        Don't have an account?
                        <a href="#signup">Create an account</a>
                    </p>

                </div>

                <div class="login-promotion">

                    <div class="login-promotion-content">
                        <img
                            src="../../public/images/coupon.jpg"
                            alt="Keurig promotional offer"
                        >

                    </div>

                </div>

            </section>

            <footer class="login-footer">

                <p>
                    © 2026 Keurig Green Mountain Inc.-All Rights Reserved
                </p>

                <nav>
                    <a href="#home">Terms of Use</a>
                    <span>•</span>
                    <a href="#home">Privacy Policy</a>
                    <span>•</span>
                    <a href="#home">Modern Slavery Act</a>
                </nav>

            </footer>

        </main>
    `;
}


export function init() {

    const loginForm = document.querySelector("#login-form");
    const emailInput = document.querySelector("#login-email");
    const passwordInput = document.querySelector("#login-password");
    const passwordGroup = document.querySelector("#password-group");
    const submitButton = document.querySelector("#login-submit");
    const errorMessage = document.querySelector("#login-error");

    if (!loginForm) return;

    let passwordStep = false;

    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        errorMessage.textContent = "";

        if (!passwordStep) {

            if (!emailInput.checkValidity()) {
                emailInput.reportValidity();
                return;
            }

            passwordStep = true;

            passwordGroup.hidden = false;
            passwordInput.required = true;
            submitButton.textContent = "SIGN IN";

            passwordInput.focus();

            return;
        }

        try {

            await signInWithEmailAndPassword(
                auth,
                emailInput.value,
                passwordInput.value
            );

            window.location.hash = "home";

        } catch (error) {

            console.error("Login error:", error);

            errorMessage.textContent =
                "We couldn't sign you in. Please check your email and password.";

        }
    });

}
