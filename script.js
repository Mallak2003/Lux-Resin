const frameSelect = document.getElementById('frameColor');
const handColorInput = document.getElementById('handColor');
const sizeSlider = document.getElementById('sizeRange');
const watchPreview = document.getElementById('mainWatch');
const handPreview = document.getElementById('mainHand');

// 1. تغيير الإطار
frameSelect.addEventListener('change', () => {
    watchPreview.style.borderColor = frameSelect.value;
});

// 2. تغيير لون العقرب
handColorInput.addEventListener('input', () => {
    handPreview.style.background = handColorInput.value;
});

// 3. تغيير الحجم
sizeSlider.addEventListener('input', () => {
    const val = sizeSlider.value;
    watchPreview.style.width = val + "px";
    watchPreview.style.height = val + "px";
});