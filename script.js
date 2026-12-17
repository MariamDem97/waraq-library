const ticker = document.getElementById("ticker");
if (ticker) {
    const items = [
        "وصلت مجموعة جديدة من الروايات العالمية",
        "جلسة نادي القراءة كل يوم خميس مساءً",
        "استعارة الكتب متاحة للطلبة طوال الأسبوع",
        "قاعة الدراسة الهادئة مفتوحة يومياً"
    ];
    const html = items.map(function (text) {
        return "<span><i>❧</i> " + text + "</span>";
    }).join("");
    ticker.innerHTML = html + html;
}

const form = document.getElementById("contactForm");
if (form) {
    const resultMessage = document.getElementById("formMessage");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || subject === "" || message === "") {
            resultMessage.textContent = "يرجى ملء جميع الحقول المطلوبة.";
            resultMessage.className = "error-msg";
            return;
        }

        resultMessage.textContent = "شكراً لك " + name + "، تم استلام رسالتك بنجاح!";
        resultMessage.className = "success-msg";
        form.reset();
    });
}

function createLeaf() {
    const leaf = document.createElement("span");
    leaf.className = "falling-leaf";
    
    const icons = ["🍂", "🍁", "🍃"];
    leaf.textContent = icons[Math.floor(Math.random() * icons.length)];

    leaf.style.left = Math.random() * 100 + "vw";
    
    leaf.style.fontSize = (16 + Math.random() * 18) + "px";
    leaf.style.animationDuration = (6 + Math.random() * 6) + "s";

    document.body.appendChild(leaf);

    setTimeout(function () {
        leaf.remove();
    }, 12000);
}

setInterval(createLeaf, 1500);