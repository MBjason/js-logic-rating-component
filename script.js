// ===== Element references =====
const dialGroup = document.getElementById("dial-group");
const dials = document.querySelectorAll(".dial");
const errorMsg = document.getElementById("error-msg");
const submitBtn = document.getElementById("submit-btn");
const resetBtn = document.getElementById("reset-btn");

const ratingCard = document.getElementById("rating-card");
const resultCard = document.getElementById("result-card");
const resultNumber = document.getElementById("result-number");
const resultText = document.getElementById("result-text");

// Holds the user's current selection. null = nothing picked yet.
let selectedRating = null;

// Copy shown back to the user, keyed by rating. Written once, reused
// with template literals so the wording only lives in one place.
const feedbackByScore = {
  1: "rough take — worth another pass",
  2: "close, but a few things need tuning",
  3: "solid mix, nothing to fix",
  4: "really strong — almost there",
  5: "on repeat — nailed it",
};

// ===== Selecting a rating =====
dials.forEach((dial) => {
  dial.addEventListener("click", () => {
    // Sanitize the visible label before trusting it: trim whitespace
    // and lowercase it so comparisons downstream are predictable,
    // then convert to a number for the actual logic.
    const rawLabel = dial.textContent;
    const cleanLabel = rawLabel.trim().toLowerCase();
    const numericRating = Number(cleanLabel);

    console.log(`dial clicked -> raw: "${rawLabel}", cleaned: "${cleanLabel}", numeric: ${numericRating}`);

    selectedRating = numericRating;

    // Reset every dial, then mark only the matching one active.
    // Strict equality (===) is what decides the match — no coercion.
    dials.forEach((btn) => {
      const isMatch = Number(btn.dataset.rating) === selectedRating;
      btn.setAttribute("aria-pressed", isMatch === true ? "true" : "false");
    });

    // A valid selection clears any previous error state.
    if (selectedRating !== null) {
      errorMsg.classList.remove("is-visible");
      dialGroup.classList.remove("has-error");
    }

    console.log(`selectedRating is now: ${selectedRating} (truthy check: ${Boolean(selectedRating)})`);
  });
});

// ===== Submitting =====
submitBtn.addEventListener("click", () => {
  // Conditional gate: block submission until a rating exists.
  // selectedRating is either a number 1-5 or null, so a plain
  // truthy/falsy check is enough here alongside the === checks above.
  const hasSelection = selectedRating !== null && selectedRating !== undefined;

  console.log(`submit pressed -> hasSelection: ${hasSelection}, selectedRating: ${selectedRating}`);

  if (!hasSelection) {
    errorMsg.classList.add("is-visible");
    dialGroup.classList.add("has-error");
    console.log("blocked: no rating selected, error state triggered");
    return;
  }

  showResult(selectedRating);
});

// ===== Result rendering =====
function showResult(rating) {
  // Explicit strict-equality switch over the score, rather than
  // trusting the object lookup silently — keeps the branching visible.
  let note;
  if (rating === 1) {
    note = feedbackByScore[1];
  } else if (rating === 2) {
    note = feedbackByScore[2];
  } else if (rating === 3) {
    note = feedbackByScore[3];
  } else if (rating === 4) {
    note = feedbackByScore[4];
  } else if (rating === 5) {
    note = feedbackByScore[5];
  } else {
    note = "score out of range";
  }

  // Template literals for every dynamic string, per spec.
  resultNumber.textContent = `${rating}`;
  resultText.textContent = `You selected ${rating} out of 5 — ${note}.`;

  console.log(`rendering result -> You selected ${rating} out of 5 (${note})`);

  ratingCard.classList.add("is-hidden");
  resultCard.classList.remove("is-hidden");
}

// ===== Reset back to rating state =====
resetBtn.addEventListener("click", () => {
  selectedRating = null;
  dials.forEach((btn) => btn.setAttribute("aria-pressed", "false"));
  errorMsg.classList.remove("is-visible");
  dialGroup.classList.remove("has-error");

  resultCard.classList.add("is-hidden");
  ratingCard.classList.remove("is-hidden");

  console.log(`reset -> selectedRating: ${selectedRating}`);
});
