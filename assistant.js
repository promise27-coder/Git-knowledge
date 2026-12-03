const conversation = document.querySelector("#conversation");
const form = document.querySelector("#assistant-form");
const questionInput = document.querySelector("#question");

const answers = [
    {
        matches: /\bbranch(?:es)?\b/i,
        text: "A branch is an independent line of work. Create one with `git switch -c my-feature`, then switch back with `git switch main`."
    },
    {
        matches: /\bcommit(?:s|ting)?\b/i,
        text: "A commit is a saved snapshot of your changes. Stage a specific file with `git add <file>`, then save it with `git commit -m \"Describe the change\"`."
    },
    {
        matches: /\b(?:merge|merging)\b/i,
        text: "Merging brings changes from one branch into another. Switch to the branch that should receive the changes, then run `git merge other-branch`."
    },
    {
        matches: /\bpush(?:ing)?\b/i,
        text: "`git push` uploads your local commits to a remote repository. For example: `git push -u origin my-feature`."
    },
    {
        matches: /\bpull(?:ing)?\b/i,
        text: "`git pull` downloads changes from a remote branch and integrates them into your current branch. Check `git status` first so you know where you are."
    }
];

function addMessage(text, className) {
    const message = document.createElement("div");
    const paragraph = document.createElement("p");
    message.className = `message ${className}`;
    paragraph.textContent = text;
    message.append(paragraph);
    conversation.append(message);
    conversation.scrollTop = conversation.scrollHeight;
}

function answerQuestion(question) {
    const answer = answers.find((item) => item.matches.test(question));
    return answer
        ? answer.text
        : "This demo has prepared answers about branches, commits, merging, pushing, and pulling. Try asking about one of those topics.";
}

function submitQuestion(question) {
    const normalizedQuestion = question.trim();
    if (!normalizedQuestion) {
        return;
    }

    addMessage(normalizedQuestion, "user-message");
    addMessage(answerQuestion(normalizedQuestion), "assistant-message");
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    submitQuestion(questionInput.value);
    questionInput.value = "";
    questionInput.focus();
});

document.querySelectorAll(".suggestion").forEach((button) => {
    button.addEventListener("click", () => {
        submitQuestion(button.dataset.prompt);
        questionInput.focus();
    });
});
