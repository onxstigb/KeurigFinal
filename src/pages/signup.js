import { auth } from "../lib/firebase";
import {
    createUserWithEmailAndPassword
} from "firebase/auth";

export default function signup() {
    return `
        <main class="login-page">

            <header class="login-header">
                <a href="#home">
                    <img src="../../public/images/logo.png" alt="Keurig">
                </a>
            </header>

            <section class="login-main">

                <div class="login-form-container">

                    <h1>Sign Up</h1>

                    <form id="signup-form">

                        <div class="login-input-group">
                            <label for="signup-email">
                                Enter email address*
                            </label>

                            <input
                                type="email"
                                id="signup-email"
                                required
                            >
                        </div>

                        <div
                            class="login-input-group"
                            id="signup-password-group"
                            hidden
                        >
                            <label for="signup-password">
                                Create password*
                            </label>

                            <input
                                type="password"
                                id="signup-password"
                                minlength="6"
                            >
                        </div>

                        <div
                            class="login-input-group"
                            id="signup-confirm-group"
                            hidden
                        >
                            <label for="signup-confirm">
                                Confirm password*
                            </label>

                            <input
                                type="password"
                                id="signup-confirm"
                                minlength="6"
                            >
                        </div>

                        <p id="signup-error" class="login-error"></p>

                        <button
                            type="submit"
                            class="login-submit"
                            id="signup-submit"
                        >
                            SIGN UP
                        </button>

                    </form>

                    <p class="login-create-account">
                        Already have an account?
                        <a href="#login">Sign In</a>
                    </p>

                    <p class="signup-terms">
                        By clicking "Sign Up", I accept Keurig
                        <a href="#home">Terms of Use</a> and
                        <a href="#home">Privacy Policy</a>.
                    </p>

                </div>

                <div class="login-promotion">

                    <div class="login-promotion-content">

                        <img
                            src="/images/coupon.jpg"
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

    const signupForm = document.querySelector("#signup-form");
    const emailInput = document.querySelector("#signup-email");
    const passwordInput = document.querySelector("#signup-password");
    const confirmInput = document.querySelector("#signup-confirm");

    const passwordGroup = document.querySelector("#signup-password-group");
    const confirmGroup = document.querySelector("#signup-confirm-group");

    const submitButton = document.querySelector("#signup-submit");
    const errorMessage = document.querySelector("#signup-error");

    if (!signupForm) return;

    let passwordStep = false;

    signupForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        errorMessage.textContent = "";

        if (!passwordStep) {

            if (!emailInput.checkValidity()) {
                emailInput.reportValidity();
                return;
            }

            passwordStep = true;

            passwordGroup.hidden = false;
            confirmGroup.hidden = false;

            passwordInput.required = true;
            confirmInput.required = true;

            passwordInput.focus();

            return;
        }

        if (passwordInput.value.length < 6) {
            errorMessage.textContent =
                "Password must be at least 6 characters.";
            return;
        }

        if (passwordInput.value !== confirmInput.value) {
            errorMessage.textContent =
                "Your passwords do not match.";
            return;
        }

        try {

            await createUserWithEmailAndPassword(
                auth,
                emailInput.value,
                passwordInput.value
            );

            window.location.hash = "home";

        } catch (error) {

            console.error("Signup error:", error);

            if (error.code === "auth/email-already-in-use") {
                errorMessage.textContent =
                    "An account already exists with this email.";
            } else if (error.code === "auth/invalid-email") {
                errorMessage.textContent =
                    "Please enter a valid email address.";
            } else if (error.code === "auth/weak-password") {
                errorMessage.textContent =
                    "Please choose a stronger password.";
            } else {
                errorMessage.textContent =
                    "Unable to create your account. Please try again.";
            }

        }
    });

}
