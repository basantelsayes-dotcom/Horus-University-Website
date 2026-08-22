document.addEventListener('DOMContentLoaded', () => {
    // ------------------------------------
    // 2. SCROLL ANIMATION (INTERSECTION OBSERVER API)
    // ------------------------------------
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {

                const delay = parseFloat(entry.target.getAttribute('data-delay')) || 0;

                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay * 1000);

                observer.unobserve(entry.target);
            }
        });
    }, {

        threshold: 0.1
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });

    setTimeout(() => {
        document.querySelector('.fade-in-title').classList.add('visible');
    }, 500);
    setTimeout(() => {
        document.querySelector('.fade-in-text').classList.add('visible');
    }, 800);
    setTimeout(() => {
        document.querySelector('.fade-in-button').classList.add('visible');
    }, 1100);

    // ------------------------------------
    // 4. CONTACT FORM SUBMISSION (Conceptual)
    // ------------------------------------
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', function (event) {
        event.preventDefault(); // منع إعادة تحميل الصفحة

        const formData = new FormData(this);

        // تجهيز البيانات على شكل JSON
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message')
        };

        // إرسال البيانات للسيرفر
        fetch('http://localhost:3000/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
            .then(response => response.json())
            .then(resData => {
                // رسالة نجاح للمستخدم
                alert(`Thank you, ${data.name}! Your inquiry has been received. We will be in touch shortly.`);
                this.reset(); // مسح بيانات الفورم
            })
            .catch(error => {
                console.error('Submission error:', error);
                alert('There was an error submitting your form. Please try again.');
            });
    });

});
// ====== SHOW FACULTY VIDEO ======
function showFaculty(faculty) {
    const video = document.getElementById("facultyVideo");
    const source = document.getElementById("videoSource");
    const name = document.getElementById("facultyName");

    if (faculty === "medicine") {
        source.src = "Medicine.mp4";
        name.innerText = "Faculty of Medicine - Horus University";
    }
    else if (faculty === "dentistry") {
        source.src = "Dentistry.mp4";
        name.innerText = "Faculty of Dentistry - Horus University";
    }
    else if (faculty === "pharmacy") {
        source.src = "Pharmaacy.mp4";
        name.innerText = "Faculty of Pharmacy - Horus University";
    }
    else if (faculty === "physiotherapy") {
        source.src = "Physical Therapy.mp4";
        name.innerText = "Faculty of Physiotherapy - Horus University";
    }
    else if (faculty === "engineering") {
        source.src = "Engineering.mp4";
        name.innerText = "Faculty of Engineering - Horus University";
    }
    else if (faculty === "ai") {
        source.src = "AI.mp4";
        name.innerText = "Faculty of Artificial Intelligence - Horus University";
    }
    else if (faculty === "arts") {
        source.src = "Arts & Design.mp4";
        name.innerText = "Faculty of Arts - Horus University";
    }
    else if (faculty === "languages") {
        source.src = "Alsun & Translation.mp4";
        name.innerText = "Faculty of Al-Alsun - Horus University";
    }
    else if (faculty === "business") {
        source.src = "Business.mp4";
        name.innerText = "Faculty of Business Administration - Horus University";
    }
    else if (faculty === "health") {
        source.src = "Applied Health Science Technology.mp4";
        name.innerText = "Faculty of Health Sciences - Horus University";
    }

    video.load();
    video.play();
}