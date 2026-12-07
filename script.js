
const pages = [
    {
        title: "A little reminder...",
        message: "You make ordinary moments feel special. I hope you never forget how appreciated you are. ❤️"
    },
    {
        title: "Something I want you to know...",
        message: "You deserve kindness, happiness, patience and all the beautiful things life has to offer. 🌷"
    },
    {
        title: "My favourite thing...",
        message: "It's the little things about you that make you so special. Never stop being yourself. 🦋"
    },
    {
        title: "On difficult days...",
        message: "Remember that you are valued, appreciated and worthy of all the good things coming your way. 💗"
    },
    {
        title: "A little thank you...",
        message: "Thank you for being part of my story. I'm grateful for the memories we continue to create. ✨"
    },
    {
        title: "One last thing...",
        message: "No matter how many pages this little book has, there will always be more lovely things to say about you. ❤️"
    }
];

let currentPage = 0;

function openBook() {
    document.getElementById("cover").style.display = "none";
    document.getElementById("book").style.display = "block";
    showPage();
}

function showPage() {
    const page = pages[currentPage];

    document.getElementById("page-title").textContent = page.title;
    document.getElementById("page-message").textContent = page.message;
    document.getElementById("page-number").textContent =
        String(currentPage + 1).padStart(2, "0");
}

function nextPage() {
    if (currentPage < pages.length - 1) {
        currentPage++;
        showPage();
    } else {
        alert("You've reached the last page. Sending you lots of love! ❤️");
    }
}

function previousPage() {
    if (currentPage > 0) {
        currentPage--;
        showPage();
    }
}

// PHOTO UPLOAD

const photoUpload = document.getElementById("photo-upload");
const photoGallery = document.getElementById("photo-gallery");

let savedPhotos = JSON.parse(
    localStorage.getItem("littleLadyPhotos") || "[]"
);

function displayPhotos() {
    photoGallery.innerHTML = "";

    savedPhotos.forEach((photo, index) => {
        const wrapper = document.createElement("div");
        wrapper.style.position = "relative";

        const image = document.createElement("img");
        image.src = photo;

        const removeButton = document.createElement("button");
        removeButton.textContent = "✕";
        removeButton.style.cssText =
            "position:absolute;top:-8px;right:-8px;background:#a35270;color:white;border-radius:50%;width:28px;height:28px;";

        removeButton.addEventListener("click", () => {
            savedPhotos.splice(index, 1);
            localStorage.setItem(
                "littleLadyPhotos",
                JSON.stringify(savedPhotos)
            );
            displayPhotos();
        });

        wrapper.appendChild(image);
        wrapper.appendChild(removeButton);
        photoGallery.appendChild(wrapper);
    });
}

photoUpload.addEventListener("change", function () {
    const files = Array.from(this.files);

    files.forEach(file => {
        if (!file.type.startsWith("image/")) return;

        const reader = new FileReader();

        reader.onload = function (event) {
            savedPhotos.push(event.target.result);

            try {
                localStorage.setItem(
                    "littleLadyPhotos",
                    JSON.stringify(savedPhotos)
                );
                displayPhotos();
            } catch (error) {
                alert("Storage is full. Please remove some photos and try again.");
                savedPhotos.pop();
            }
        };

        reader.readAsDataURL(file);
    });

    this.value = "";
});

displayPhotos();
