// عناصر الصفحة
const wrapper = document.querySelector('.wrapper');
const yesBtn = document.querySelector('.yes-btn');
const noBtn = document.querySelector('.no-btn');
const audio = document.getElementById('birthday-audio');

audio.volume = 0.8; // ضبط الصوت على 80%

let stage = 0; // 0 = الصفحة الأولى, 1 = Are you sure?, 2 = صفحة التهنئة النهائية

// دالة لإعادة تفعيل الأحداث على الأزرار بعد تغيير المحتوى
function attachButtonEvents() {
  const yes = document.querySelector('.yes-btn');
  const no = document.querySelector('.no-btn');

  // زر YES
  yes.addEventListener('click', () => {
    if (stage === 1) {
      // تشغيل الصوت مباشرة قبل تغيير المحتوى
      audio.currentTime = 0;
      audio.play().catch(err => console.log("Audio play blocked:", err));

      // الانتقال إلى صفحة التهنئة النهائية
      wrapper.innerHTML = `
        <h2>🎂 كل عام وانت بخير وصحة وسلامة وقوة وريتش وراحة نفسية  ربي يعطيك ما تتمني ويحققلك البركة والخير في الشيء اللي تتمنيه  ❤️</h2>
        <img class="gif" src="third.gif" alt="Birthday GIF">
      `;
      stage = 2;
    }
  });

  // زر NO يهرب عند الماوس
  no.addEventListener('mouseover', () => {
    const x = Math.floor(Math.random() * 300) - 150;
    const y = Math.floor(Math.random() * 300) - 150;
    no.style.transform = `translate(${x}px, ${y}px)`;
  });
}

// زر YES في الصفحة الأولى
yesBtn.addEventListener('click', () => {
  if (stage === 0) {
    // تشغيل الصوت عند الضغط لأول مرة (اختياري)
    audio.currentTime = 0;
    audio.play().catch(err => console.log("Audio play blocked:", err));

    // الانتقال إلى صفحة "Are you sure?"
    wrapper.innerHTML = `
      <h2 class="question">Are you sure? 🎉</h2>
      <img class="gif" src="first1.gif" alt="Birthday GIF">
      <div class="btn-group">
        <button class="yes-btn">Yes 🎉</button>
        <button class="no-btn">No 😢</button>
      </div>
    `;
    stage = 1;
    attachButtonEvents(); // إعادة تفعيل الأحداث للأزرار الجديدة
  }
});

// زر NO في الصفحة الأولى
noBtn.addEventListener('mouseover', () => {
  const x = Math.floor(Math.random() * 300) - 150;
  const y = Math.floor(Math.random() * 300) - 150;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});
