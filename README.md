# Clean Code – Reading Summary (Chapters 2, 3, 4 & 6)

**Student:** Hakim Athamnia · GitHub: [hakimathamnia](https://github.com/hakimathamnia)
**Course:** Introduction to Computer Programming – Part 1: ES6
**Checkpoint:** Reading – *Bible for Software Engineers: Clean Code*

---

## 1. Reference

| | |
|---|---|
| **Title** | *Clean Code: A Handbook of Agile Software Craftsmanship* |
| **Author** | Robert C. Martin ("Uncle Bob") |
| **Publisher / Year** | Prentice Hall, 2008 |
| **ISBN** | 978-0132350884 |
| **Link** | [Clean Code on Amazon](https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882) |

The book's main idea is simple: code is read far more often than it is written, so it must be written for the next person who reads it (often ourselves, a few months later). Clean code is code that is easy to read, easy to change and that clearly shows the intention of its author.

The chapters below were studied with the ES6 course in mind, so every principle is illustrated with a small **JavaScript (ES6)** "before / after" example in the [`examples/`](./examples) folder.

---

## 2. Chapter 2 – Meaningful Names

### Explanation
Names are everywhere in a program: variables, functions, classes, files, modules. A good name answers three questions without needing a comment: **why it exists, what it does and how it is used**. If a name needs a comment to be understood, the name is not good enough.

### Key points
- **Reveal intention:** `elapsedTimeInDays` is better than `d`.
- **Avoid disinformation:** do not call something `userList` if it is not a list (e.g. a `Set` or an object).
- **Make meaningful distinctions:** `a1`, `a2` or `productData` vs `productInfo` tell the reader nothing about the difference.
- **Use pronounceable and searchable names:** `generationTimestamp` instead of `genymdhms`; a constant like `MAX_LOGIN_ATTEMPTS` is easy to find, the number `5` is not.
- **Avoid encodings and mental mapping:** no type prefixes (`strName`, `m_name`), no single letters except short loop counters.
- **Classes = nouns** (`Customer`, `Invoice`), **functions/methods = verbs** (`calculateTotal`, `sendEmail`).
- **One word per concept:** choose `get` *or* `fetch` *or* `retrieve` and use it consistently across the project.
- **Add meaningful context, not gratuitous context:** `address.city` is clear; prefixing every variable with the app name is noise.

### Learning outcome
Good names reduce the need for comments and make teamwork easier: a colleague can understand the code just by reading it, without asking the author.
➡️ Example: [`examples/02-meaningful-names.js`](./examples/02-meaningful-names.js)

---

## 3. Chapter 3 – Functions

### Explanation
Functions are the first level of organization in any program. Martin's rule is that a function should be **small** and should **do one thing, do it well, and do it only**. Code should read from top to bottom like a story, each function leading to the next level of detail ("stepdown rule").

### Key points
- **Small:** a function should rarely be longer than a few lines; blocks inside `if`/`for` should ideally be a single function call.
- **Do one thing:** if you can extract another function with a meaningful name from it, it is doing more than one thing.
- **One level of abstraction per function:** do not mix high-level logic (`processOrder`) with low-level details (string concatenation, loops on indexes).
- **Descriptive names:** a long clear name is better than a short confusing one.
- **Few arguments:** 0 is ideal, 1–2 is fine, 3+ should be avoided. Group related arguments into an object (ES6 destructuring makes this natural).
- **No flag arguments:** `render(true)` hides two behaviours; create `renderForPrint()` and `renderForScreen()` instead.
- **No hidden side effects:** a function called `checkPassword` should not also start a session.
- **Command–Query Separation:** a function either *does* something or *answers* something, not both.
- **Prefer exceptions to error codes**, and keep error handling in its own function.
- **DRY (Don't Repeat Yourself):** duplication is a main source of bugs.

### Learning outcome
Being able to split a long "do-everything" function into small, well-named functions that are easier to test, reuse and modify.
➡️ Example: [`examples/03-functions.js`](./examples/03-functions.js)

---

## 4. Chapter 4 – Comments

### Explanation
For Martin, a comment is often a sign that the code failed to explain itself. Comments are not maintained like code: they get old, become wrong and end up misleading the reader. The best approach is to **express the intention in the code first**, and only write a comment when the code cannot say it.

### Good comments
- **Legal** comments (license, copyright header).
- **Informative** comments, e.g. explaining the format matched by a regular expression.
- **Explanation of intent:** *why* a decision was taken.
- **Warning of consequences:** "this test takes several minutes to run".
- **TODO** comments (to be cleaned regularly).
- **Documentation of public APIs** (JSDoc for a library used by other developers).

### Bad comments
- **Redundant** comments that repeat what the code already says (`// increment i`).
- **Misleading** or outdated comments.
- **Mandated / noise** comments (a JSDoc on every trivial getter).
- **Journal comments** (change history) → this is the job of Git.
- **Commented-out code** → delete it, Git keeps the history.
- **Position markers and closing-brace comments** (`// end if`) → a sign the function is too long.

### Learning outcome
Knowing when a comment adds real value, and preferring to rename a variable or extract a function rather than explaining bad code with a comment.
➡️ Example: [`examples/04-comments.js`](./examples/04-comments.js)

---

## 5. Chapter 6 – Objects and Data Structures

### Explanation
This chapter explains the difference between two ways of organizing data:

| | **Objects** | **Data structures** |
|---|---|---|
| Data | Hidden (private) | Exposed (public) |
| Behaviour | Expose methods that work on the data | No meaningful behaviour |
| Easy to add | New types (classes) | New functions |
| Hard to add | New functions (all classes must change) | New types (all functions must change) |

Neither approach is "always better": this is the **data/object anti-symmetry**. A good developer chooses depending on what is most likely to change.

### Key points
- **Data abstraction:** hiding data is not just adding getters and setters for every field; it means exposing an interface that hides *how* data is stored (e.g. `getFuelPercentage()` instead of `getTankCapacity()` + `getLitersLeft()`).
- **Law of Demeter:** a method should only talk to its "close friends" (its own object, its parameters, objects it creates), not to the internals of other objects.
- **Avoid "train wrecks"** such as `order.getCustomer().getAddress().getCity()`; instead, ask the object to do the work (*tell, don't ask*).
- **Avoid hybrids** (half object, half data structure): they combine the disadvantages of both.
- **Data Transfer Objects (DTOs):** simple structures without behaviour, useful to exchange data (APIs, databases, JSON).

### Learning outcome
Understanding how to structure data and how classes and methods interact, and being able to choose between an object (ES6 `class` with private fields `#`) and a plain data structure (object literal / DTO).
➡️ Example: [`examples/06-objects-and-data-structures.js`](./examples/06-objects-and-data-structures.js)

---

## 6. Personal Takeaways

1. **Naming is design.** Taking 30 seconds to find the right name saves minutes to every future reader.
2. **Small functions = easier debugging.** When a function does one thing, a bug is easier to locate and to test.
3. **Code first, comments second.** Before writing a comment, I now ask myself: *can I rename or extract something instead?*
4. **Encapsulation is about hiding decisions,** not about adding getters and setters everywhere.
5. In my professional work (ERP integration and business-application development at Actiom Group), these rules are directly useful: clear names for business concepts (customer, invoice, item) and small functions make code much easier to hand over to a colleague or a client's support team.

---

## 7. How to Run the Examples

Requirements: [Node.js](https://nodejs.org/) 14+ (ES6 classes, private fields and destructuring).

```bash
git clone https://github.com/hakimathamnia/clean-code-summary.git
cd clean-code-summary
node examples/02-meaningful-names.js
node examples/03-functions.js
node examples/04-comments.js
node examples/06-objects-and-data-structures.js
```

Each file prints the result of the "before" version and the "after" version to show that the behaviour is the same, only the readability changes.

---

## 8. Repository Structure

```
clean-code-summary/
├── README.md                              # This summary
└── examples/
    ├── 02-meaningful-names.js
    ├── 03-functions.js
    ├── 04-comments.js
    └── 06-objects-and-data-structures.js
```

---
*Summary written by Hakim Athamnia as part of the GOMYCODE "Introduction to Computer Programming – ES6" track.*
