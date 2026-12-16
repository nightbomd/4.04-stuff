// 4.04 Post a Review
// Juniper & Grain reviews: show them (4.03) and post new ones (today).

// Step 1: paste your Project URL and publishable key from Supabase (Connect button).
const SUPABASE_URL = "https://ycvbydlxehdscikasjej.supabase.co";
const SUPABASE_KEY = "sb_publishable_rFq_y5vxsRln5rHNHGNNpw_8CYQyziP";


// ----- Show the reviews (finished in 4.03) -----

async function loadReviews() {
  const list = document.getElementById("review-list");

  const response = await fetch(SUPABASE_URL + "/rest/v1/reviews?select=*", {
    headers: {
      apikey: SUPABASE_KEY
    }
  });

  if (!response.ok) {
    list.textContent = "Could not load reviews. Check your URL and key.";
    console.log("Error " + response.status);
    return;
  }

  const reviews = await response.json();
  console.log(reviews);

  list.textContent = "";

  if (reviews.length === 0) {
    list.textContent = "No reviews yet.";
    return;
  }

  for (let i = 0; i < reviews.length; i++) {
    const review = reviews[i];

    const card = document.createElement("div");
    card.className = "card mb-3";

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h3");
    title.className = "h5";
    title.textContent = review.menu_item + ": " + review.rating + " out of 5";

    const comment = document.createElement("p");
    comment.textContent = review.comment;

    const name = document.createElement("p");
    name.className = "text-muted mb-0";
    name.textContent = "- " + review.name;
    const date = document.createElement("p");
    date.className = "text-muted mb-0";
    date.textContent = review.date;
    const again = document.createElement("p");
    again.className = "text-muted mb-0";
    again.textContent = "Would you eat this again? " + (review.again ? "Yes" : "No");
    const location = document.createElement("p");
    location.className = "text-muted mb-0";
    location.textContent = "Location: " + review.location;
    body.appendChild(title);
    body.appendChild(comment);
    body.appendChild(name);
    body.appendChild(date);
    body.appendChild(again);
    body.appendChild(location);

    // Only show the owner's reply if there is one.
    if (review.owner_reply) {
      const reply = document.createElement("p");
      reply.className = "owner-reply";
      reply.textContent = "Juniper & Grain: " +
        review.owner_reply;
      body.appendChild(reply);
    }

    card.appendChild(body);
    list.appendChild(card);
  }
}

loadReviews();


// ----- Post a review (today) -----

const form = document.getElementById("review-form");
const button = document.getElementById("review-button");
const message = document.getElementById("review-message");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  // Step 5: lock the button so the review only posts once.

  button.disabled = true;
  message.textContent = "Sending...";
  // Step 2: put the form values in an object and send it to Supabase.
  //anything but using fromData lmao
  const newReview = {
    name: document.getElementById("review-name").value,
    menu_item: document.getElementById("review-item").value,
    rating: Number(document.getElementById("review-rating").value),
    comment: document.getElementById("review-comment").value,
    location: document.getElementById("location").value,
    date: document.getElementById("review-date").value,
    again: document.getElementById("again").value === "yes",
    approved: false,
    owner_reply: null
  };
  console.log(newReview);

  const response = await fetch(SUPABASE_URL + "/rest/v1/reviews", {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newReview)
  });

  console.log("Status " + response.status);
  if (response.ok) {
    message.textContent = "Thanks! Your review will show after the owner approves it.";
    form.reset();
  } else {
    const error = await response.json();
    console.log(error);
    message.textContent = "Sorry, your review did not post. Try again.";
  }



  // Step 5: unlock the button.

  button.disabled = false;



});
