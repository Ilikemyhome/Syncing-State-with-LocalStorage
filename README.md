# Syncing State with LocalStorage

This project implements a custom React hook called useLocalStorage.
The hook works like useState but automatically saves its value to localStorage so it persists after page refreshes.
A simple Theme Toggle component is included to demonstrate how the hook is used.


## How to Run

        npm install
        npm run dev
## Test Cases
### Normal Test Cases
1. Loads default value when no saved data exists
Input: key = "theme", initialValue = "light"

LocalStorage: empty

Expected Output: hook returns "light"

2. Loads saved value from localStorage
Input: key = "theme", initialValue = "light"

LocalStorage: { theme: "dark" }

Expected Output: hook returns "dark"

3. Saves updated value to localStorage
Input: setValue("dark")

Expected Behavior:

React state updates to "dark"

localStorage now contains { theme: "dark" }

### Edge Test Cases
1. Stored value is invalid JSON
LocalStorage: { theme: "not-valid-json" }

Expected Behavior:

Hook catches the JSON error

Falls back to initialValue

Does NOT crash the app

2. localStorage is full or throws an error
Simulated Behavior: localStorage.setItem throws an exception

Expected Behavior:

Hook logs an error

App continues running normally

State still updates (even if storage fails)

3. Initial value is a function
Input: useLocalStorage("count", () => expensiveCalculation())

Expected Behavior:

Function runs only once

Value is stored and reused on refresh

Does not re-run the initializer on every render