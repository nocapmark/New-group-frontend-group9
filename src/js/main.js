console.log("TripBoard JavaScript is connected!");

// TRIP BASICS
const tripForm = document.getElementById("tripForm");

if (tripForm) {

    // TRIP NAME LIVE PREVIEW
    const tripNameInput = document.getElementById("tripName");
    const previewTripName = document.getElementById("previewTripName");

    tripNameInput.addEventListener("input", function () {
        previewTripName.textContent =
            tripNameInput.value || "Your trip name";
    });

// DESTINATION AND DATE LIVE PREVIEW
 const destinationInput = document.getElementById("destination");
 const previewTripDetails = document.getElementById("previewTripDetails");

 const startDateInput = document.getElementById("startDate");
 const endDateInput = document.getElementById("endDate");

    function updateTripDetails() {

        const destination = destinationInput.value || "Your destination";

        const formattedStartDate = startDateInput.value
            ? new Date(startDateInput.value + "T00:00:00").toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short"
            })
            : "Start date";

        const formattedEndDate = endDateInput.value
            ? new Date(endDateInput.value + "T00:00:00").toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short"
            })
            : "End date";

        previewTripDetails.textContent =
            `${formattedStartDate} – ${formattedEndDate} · ${destination}`;
    }

    destinationInput.addEventListener("input", updateTripDetails);
    startDateInput.addEventListener("input", updateTripDetails);
    endDateInput.addEventListener("input", updateTripDetails);

    // COVER PHOTO LIVE PREVIEW AND SAVE

const coverPhotoInput = document.getElementById("coverPhoto");
const coverPreview = document.getElementById("coverPreview");

coverPhotoInput.addEventListener("change", function () {
    const file = coverPhotoInput.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function () {
            const imageURL = reader.result;

            coverPreview.style.backgroundImage = `url('${imageURL}')`;
            coverPreview.style.backgroundSize = "cover";
            coverPreview.style.backgroundPosition = "center";

            sessionStorage.setItem("tripCoverPhoto", imageURL);
        };

        reader.readAsDataURL(file);
    }
});

 // DATE VALIDATION
    startDateInput.addEventListener("change", function () {
        endDateInput.min = startDateInput.value;
    });

    function validateTripDates() {

        const startDate = startDateInput.value;
        const endDate = endDateInput.value;

        if (!startDate || !endDate) {
            return false;
        }

        if (endDate < startDate) {
            alert("End date cannot be before the start date.");
            return false;
        }

        return true;
    }

    // SAVE TRIP DETAILS AND CONTINUE
    tripForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!tripForm.checkValidity()) {
            tripForm.reportValidity();
            return;
        }

        if (!validateTripDates()) {
            return;
        }

        const tripDetails = {
            tripName: tripNameInput.value,
            destination: destinationInput.value,
            startDate: startDateInput.value,
            endDate: endDateInput.value,
            notes: document.getElementById("tripNotes").value
        };

        sessionStorage.setItem("tripDetails", JSON.stringify(tripDetails));

        window.location.href = "invite-members.html";
    });

}

// COPY INVITATION LINK
const copyLinkBtn = document.getElementById("copyLinkBtn");
const inviteLink = document.getElementById("inviteLink");

if (copyLinkBtn && inviteLink) {

    copyLinkBtn.addEventListener("click", async function () {

        try {

            await navigator.clipboard.writeText(
                inviteLink.textContent.trim()
            );

            copyLinkBtn.textContent = "Copied!";

            setTimeout(function () {
                copyLinkBtn.textContent = "Copy";
            }, 2000);

        } catch (error) {

            console.error("Clipboard error:", error);
            alert("Unable to copy the invitation link.");

        }

    });

}

// SHARE INVITATION ON WHATSAPP
const whatsappBtn = document.getElementById("whatsappBtn");

if (whatsappBtn && inviteLink) {

    whatsappBtn.addEventListener("click", function () {

        const link = inviteLink.textContent.trim();

        const message = `Join my trip on TripBoard! ${link}`;

        const whatsappURL =
            `https://wa.me/?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

    });
};

//APPROVAL SETTINGS
const approveMembers = document.getElementById("approveMembers");
const approvalBadge = document.getElementById("approvalBadge");
const approvalText = document.querySelector(".preview-settings span:first-child");

if (approveMembers && approvalBadge && approvalText) {

    function updateApprovalPreview() {

        if (approveMembers.checked) {
            approvalText.textContent = "Organizer approves";
        } else {
            approvalText.textContent = "Anyone can join";
        }

        // Save the approval preference
        sessionStorage.setItem(
            "approveMembers",
            approveMembers.checked
        );
    }

    approveMembers.addEventListener("change", updateApprovalPreview);

    updateApprovalPreview();
}

// MEMBER INVITATION SETTING
const membersCanInvite = document.getElementById("membersCanInvite");

if (membersCanInvite) {

    membersCanInvite.addEventListener("change", function () {

        sessionStorage.setItem(
            "membersCanInvite",
            membersCanInvite.checked
        );

        console.log(
            "Members can invite others:",
            membersCanInvite.checked
        );

    });

}

/// DISPLAY SAVED TRIP DETAILS

const savedTrip = JSON.parse(sessionStorage.getItem("tripDetails"));

// STEP 2 PREVIEW
const invitePreviewName = document.getElementById("invitePreviewName");
const invitePreviewDetails = document.getElementById("invitePreviewDetails");

if (savedTrip && invitePreviewName && invitePreviewDetails) {

    invitePreviewName.textContent =
        savedTrip.tripName || "Your trip name";

    invitePreviewDetails.textContent =
        `${savedTrip.startDate} – ${savedTrip.endDate} · ${savedTrip.destination}`;
}

//STEP 3 PREVIEW
const budgetPreviewName = document.getElementById("budgetPreviewName");
const budgetPreviewDetails = document.getElementById("budgetPreviewDetails");

if (savedTrip && budgetPreviewName && budgetPreviewDetails) {

    budgetPreviewName.textContent =
        savedTrip.tripName || "Your trip name";

    budgetPreviewDetails.textContent =
        `${savedTrip.startDate} – ${savedTrip.endDate} · ${savedTrip.destination}`;
}

// DISPLAY SAVED COVER PHOTO
const savedCoverPhoto = sessionStorage.getItem("tripCoverPhoto");
const inviteCoverPreview = document.getElementById("inviteCoverPreview");

if (savedCoverPhoto && inviteCoverPreview) {
    inviteCoverPreview.style.backgroundImage = `url('${savedCoverPhoto}')`;
    inviteCoverPreview.style.backgroundSize = "cover";
    inviteCoverPreview.style.backgroundPosition = "center";
}

//BACK TO TRIP BASICS
const backBtn = document.getElementById("backBtn");

if (backBtn) {
    backBtn.addEventListener("click", function () {
        window.location.href = "create-trip.html";
    });
}

//GO TO TRIP BUDGET
const nextBudgetBtn = document.getElementById("nextBudgetBtn");

if (nextBudgetBtn) {
    nextBudgetBtn.addEventListener("click", function () {
        window.location.href = "trip-budget.html";
    });
}

// BUDGET PREVIEW
const budgetForm = document.getElementById("budgetForm");

if (budgetForm) {

    const tripBudgetInput = document.getElementById("tripBudget");
    const travellersInput = document.getElementById("travellers");

    const previewTotalBudget = document.getElementById("previewTotalBudget");
    const previewPerPerson = document.getElementById("previewPerPerson");
    const splitPreviewLabel = document.getElementById("splitPreviewLabel");
    const budgetPreviewName = document.getElementById("budgetPreviewName");
    const budgetPreviewDetails = document.getElementById("budgetPreviewDetails");

    // LOAD SAVED TRIP DETAILS
    const savedTrip = JSON.parse(sessionStorage.getItem("tripDetails"));

    if (savedTrip) {
        budgetPreviewName.textContent =
            savedTrip.tripName || "Your trip name";

        const startDate = savedTrip.startDate
            ? new Date(savedTrip.startDate + "T00:00:00").toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric"
            })
            : "Start date";

        const endDate = savedTrip.endDate
            ? new Date(savedTrip.endDate + "T00:00:00").toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric"
            })
            : "End date";

        budgetPreviewDetails.textContent =
            `${startDate} – ${endDate} · ${savedTrip.destination}`;
        
        // Handle split option selection
        const splitOptions = document.querySelectorAll(".split-option");
        const splitRadios = document.querySelectorAll('input[name="splitType"]');

        splitRadios.forEach(radio => {
            radio.addEventListener("change", function () {
                splitOptions.forEach(option => {
                    option.classList.remove("active");
                });

                this.closest(".split-option").classList.add("active");

                if (this.value === "equal") {
                    splitPreviewLabel.textContent = "Per person (equal)";
                } else if (this.value === "custom") {
                    splitPreviewLabel.textContent = "Per person (custom)";
                } else if (this.value === "percent") {
                    splitPreviewLabel.textContent = "Per person (percent)";
                }
            });
            updateBudgetPreview();
    });

       // CREATE TRIP
    budgetForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!budgetForm.checkValidity()) {
        budgetForm.reportValidity();
        return;
    }

    const selectedSplit = document.querySelector(
        'input[name="splitType"]:checked'
    ).value;

    const budgetDetails = {
        targetBudget: Number(tripBudgetInput.value),
        travellers: Number(travellersInput.value),
        splitType: selectedSplit
    };

    // Save the budget details
    sessionStorage.setItem(
        "budgetDetails",
        JSON.stringify(budgetDetails)
    );

    // Retrieve details from the earlier steps
    const savedTrip = JSON.parse(
        sessionStorage.getItem("tripDetails")
    );

    const createdTrip = {
        ...savedTrip,
        ...budgetDetails,
        coverPhoto: sessionStorage.getItem("tripCoverPhoto"),
        approveMembers: sessionStorage.getItem("approveMembers"),
        membersCanInvite: sessionStorage.getItem("membersCanInvite")
    };

    // Save the complete trip information
    sessionStorage.setItem(
        "createdTrip",
        JSON.stringify(createdTrip)
    );

    alert("Your trip has been created successfully!");
});
}

    // LOAD SAVED COVER PHOTO
    const savedCoverPhoto = sessionStorage.getItem("tripCoverPhoto");
    const budgetCoverPreview = document.getElementById("budgetCoverPreview");

    if (savedCoverPhoto && budgetCoverPreview) {
        budgetCoverPreview.style.backgroundImage =
            `url('${savedCoverPhoto}')`;

        budgetCoverPreview.style.backgroundSize = "cover";
        budgetCoverPreview.style.backgroundPosition = "center";
    }

    // FORMAT AND UPDATE BUDGET
   function updateBudgetPreview() {
    const budget = Number(tripBudgetInput.value) || 0;
    const travellers = Number(travellersInput.value) || 1;

    const selectedSplit = document.querySelector(
        'input[name="splitType"]:checked'
    ).value;

    previewTotalBudget.textContent =
        "₦" + budget.toLocaleString("en-NG");

    if (selectedSplit === "equal") {
        const perPerson = budget / travellers;

        previewPerPerson.textContent =
            "₦" + perPerson.toLocaleString("en-NG", {
                maximumFractionDigits: 2
            });
    } else {
        previewPerPerson.textContent = "—";
    }
}

    tripBudgetInput.addEventListener("input", updateBudgetPreview);
    travellersInput.addEventListener("input", updateBudgetPreview);

    updateBudgetPreview();
}

// BACK TO INVITE MEMBERS
const budgetBackBtn = document.getElementById("budgetBackBtn");

if (budgetBackBtn) {
    budgetBackBtn.addEventListener("click", function () {
        window.location.href = "invite-members.html";
    });
}

// JOIN A TRIP PAGE
const joinTripName = document.getElementById("joinTripName");

if (joinTripName) {
    const joinTripDetails = document.getElementById("joinTripDetails");
    const joinTripCover = document.getElementById("joinTripCover");

    // Retrieve saved trip information
    const savedTrip = JSON.parse(
        sessionStorage.getItem("tripDetails")
    );

    if (savedTrip) {
        joinTripName.textContent =
            savedTrip.tripName || "Trip name";

        const startDate = savedTrip.startDate
            ? new Date(savedTrip.startDate).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric"
            })
            : "Start date";

        const endDate = savedTrip.endDate
            ? new Date(savedTrip.endDate).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric"
            })
            : "End date";

        joinTripDetails.textContent =
            `${startDate} – ${endDate} · ${savedTrip.destination || "Destination"}`;
    }

    // Retrieve saved cover photo
    const savedCoverPhoto = sessionStorage.getItem("tripCoverPhoto");

    if (savedCoverPhoto) {
        joinTripCover.innerHTML = "";
        joinTripCover.style.backgroundImage = `url("${savedCoverPhoto}")`;
        joinTripCover.style.backgroundSize = "cover";
        joinTripCover.style.backgroundPosition = "center";
    }

    // ORGANISER INFORMATION
    const organiserAvatar = document.getElementById("organiserAvatar");
    const organiserName = document.getElementById("organiserName");

    // Temporary organiser data for testing
    const organiser = {
       name: "Organiser name",
       avatar: ""
    };

    organiserName.textContent = organiser.name;

    if (organiser.avatar) {
        organiserAvatar.textContent = "";
        organiserAvatar.style.backgroundImage = `url("${organiser.avatar}")`;
        organiserAvatar.style.backgroundSize = "cover";
        organiserAvatar.style.backgroundPosition = "center";
    } else {
        organiserAvatar.textContent = organiser.name.charAt(0).toUpperCase();
    }

    // TRIP MEMBERS
    const memberCount = document.getElementById("memberCount");
    const memberAvatars = document.getElementById("memberAvatars");

    // Temporary member data for testing
    const tripMembers = [];

    memberCount.textContent = `${tripMembers.length} members so far`;

    memberAvatars.innerHTML = "";

    tripMembers.forEach(member => {
        const avatar = document.createElement("span");

        if (member.avatar) {
            avatar.style.backgroundImage = `url("${member.avatar}")`;
            avatar.style.backgroundSize = "cover";
            avatar.style.backgroundPosition = "center";
            avatar.textContent = "";
        } else {
            avatar.textContent = member.name.charAt(0).toUpperCase();
        }

        memberAvatars.appendChild(avatar);
    });
}

// REQUEST TO JOIN A TRIP

const joinTripForm = document.getElementById("joinTripForm");

if (joinTripForm) {
    const memberNameInput = document.getElementById("memberName");
    const notNowBtn = document.querySelector(".not-now-btn");

    joinTripForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const memberName = memberNameInput.value.trim();

        if (!memberName) {
            alert("Please enter your name before requesting to join.");
            return;
        }

        const joinRequest = {
            memberName: memberName,
            tripName: document.getElementById("joinTripName").textContent,
            status: "pending",
            requestedAt: new Date().toISOString()
        };

        sessionStorage.setItem(
            "joinRequest",
            JSON.stringify(joinRequest)
        );

        alert("Your request to join this trip has been submitted!");
        joinTripForm.reset();
    });

    notNowBtn.addEventListener("click", function () {
        memberNameInput.value = "";
    });
}

// BUDGET SPLIT OPTION SELECTION
const splitOptions = document.querySelectorAll(".split-option");

splitOptions.forEach(option => {
    option.addEventListener("click", function () {
        splitOptions.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});