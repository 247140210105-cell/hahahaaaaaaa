// Danh sách link ảnh PNG trong suốt (thay bằng link/file ảnh của bạn)
const giftImages = [
  "https://cdn-icons-png.flaticon.com/512/833/833472.png" // Trái tim
];

function createFloater() {
  if (!floatingEnabled) return;

  const floater = document.createElement("div");

  // Tạo thẻ img chứa hình ảnh quà/tim
  const img = document.createElement("img");
  img.src = giftImages[Math.floor(Math.random() * giftImages.length)];
  floater.appendChild(img);

  // 1. Vị trí xuất hiện ngang ngẫu nhiên (5% đến 85%)
  const randomX = Math.random() * 80 + 5;
  floater.style.left = `${randomX}vw`;

  // 2. Kích thước ngẫu nhiên (35px - 65px)
  const randomSize = Math.random() * 30 + 35;
  floater.style.width = `${randomSize}px`;
  floater.style.height = `${randomSize}px`;

  // 3. Thời gian bay & thời gian lắc sóng ngẫu nhiên cho tự nhiên
  const duration = Math.random() * 2 + 3.5; // 3.5s - 5.5s
  const swayDuration = Math.random() * 1.5 + 1.5; // 1.5s - 3s
  
  floater.style.setProperty("--duration", `${duration}s`);
  floater.style.setProperty("--sway-duration", `${swayDuration}s`);

  floatingLayer.appendChild(floater);

  // Tự xóa DOM sau khi hoàn thành animation
  setTimeout(() => {
    floater.remove();
  }, duration * 1000);
}