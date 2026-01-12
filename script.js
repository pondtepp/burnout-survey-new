const SHEET_URL =
  "https://script.google.com/macros/s/AKfycbyPL0InmMmkdo3rjQWIWz7USVIEBTj9WQrpXme8t8lOqBMg4UdeO61bN5WHDiLTAj_U/exec";

const questionsList = [
  "คุณรู้สึกเหนื่อยล้าหรือหมดแรงอย่างต่อเนื่องหรือไม่",
  "คุณมีอาการปวดศีรษะ วิงเวียนศีรษะหรือไมเกรนบ่อยครั้งหรือไม่",
  "คุณมีปัญหาการนอนหลับหรือไม่",
  "คุณรู้สึกเฉยชาต่อสิ่งรอบตัวหรืองานที่ทำหรือไม่",
  "คุณมองงานหรือเพื่อนร่วมงานในแง่ร้ายหรือไม่",
  "คุณหงุดหงิดหรือฉุนเฉียวง่ายกว่าปกติหรือไม่",
  "คุณรู้สึกอยากแยกตัวจากเพื่อนร่วมงานหรือไม่",
  "คุณยังพึงพอใจกับงานปัจจุบันอยู่หรือไม่",
  "คุณรู้สึกไม่มีสมาธิระหว่างทำงานหรือไม่",
  "คุณมองตนเองในแง่ลบหรือไม่",
  "คุณรู้สึกควบคุมสถานการณ์งานไม่ได้หรือไม่",
  "คุณทำงานไม่ทันตามกำหนดเวลาหรือไม่",
  "คุณมีความคิดอยากลางานหรือหลีกเลี่ยงการทำงานหรือไม่",
  "คุณพึ่งคาเฟอีนหรือแอลกอฮอล์มากขึ้นหรือไม่",
  "ประสิทธิภาพในการทำงานของคุณลดลงหรือไม่",
  "คุณละเลยการกินอาหารหรือโภชนาการหรือไม่",
  "คุณหลงลืมบ่อยขึ้นหรือไม่",
  "คุณเหนื่อยล้ากับการตัดสินใจแม้เรื่องเล็กน้อยหรือไม่",
  "ความคิดสร้างสรรค์ของคุณลดลงหรือไม่",
  "ความสามารถในการแก้ปัญหาลดลงหรือไม่",
];

let qIndex = 0;
let total = 0;
const UID = "U-" + Math.random().toString(36).slice(2, 10);

function start() {
  const name = document.getElementById("user_name").value.trim();
  const age = document.getElementById("user_age").value.trim();
  const job = document.getElementById("user_job").value.trim();
  const status = document.getElementById("user_status").value;

  if (!name || !age || !job) {
    alert("กรุณากรอกข้อมูลให้ครบ");
    return;
  }

  localStorage.setItem(
    "burnout_user",
    JSON.stringify({ user_id: UID, name, age, job, status })
  );
  document.getElementById("form").style.display = "none";
  document.getElementById("quiz").style.display = "block"; // แสดงคำถาม
  document.getElementById("quiz").style.flexDirection = "column";
  render();
}

function render() {
  document.getElementById("progress").textContent = `ข้อ ${qIndex + 1} จาก 20`;
  document.getElementById("bar").style.width =
    (qIndex / questionsList.length) * 100 + "%";
  document.getElementById("question-box").textContent = questionsList[qIndex];
  enableButtons();
}

function disableButtons() {
  document.getElementById("yesBtn").disabled = true;
  document.getElementById("noBtn").disabled = true;
}

function enableButtons() {
  document.getElementById("yesBtn").disabled = false;
  document.getElementById("noBtn").disabled = false;
}

function enableButtons() {
  yesBtn.disabled = false;
  noBtn.disabled = false;
}

function disableButtons() {
  yesBtn.disabled = true;
  noBtn.disabled = true;
}

function enableButtons() {
  yesBtn.disabled = false;
  noBtn.disabled = false;
}

function enableButtons() {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  yesBtn.disabled = false;
  noBtn.disabled = false;
}

function disableButtons() {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  yesBtn.disabled = true;
  noBtn.disabled = true;
}

function slideOut(nextCallback, point) {
  const box = document.getElementById("question-box");
  box.style.opacity = "0";
  box.style.transform = "translateX(-30px)";
  setTimeout(() => {
    nextCallback(point);
  }, 320);
}

function collect(point) {
  disableButtons();
  if ("vibrate" in navigator) navigator.vibrate(40);
  slideOut(nextQuestion, point);
}

function nextQuestion(point) {
  total += point;
  qIndex++;
  const box = document.getElementById("question-box");
  box.style.opacity = "1";
  box.style.transform = "translateX(0)";

  if (qIndex < questionsList.length) {
    render();
  } else {
    finish();
  }
}

async function finish() {
  const user = JSON.parse(localStorage.getItem("burnout_user"));
  if (!user) return;

  document.getElementById("quiz").style.display = "none";
  document.getElementById("result").style.display = "block";

  let level = "",
    category = "";
  const s = total;

  if (s <= 22) {
    level = "ระดับ 1 — พลังงานและแรงจูงใจ";
    category = "Energy and Motivation";
    smell = "กะจิตกะใจ";
    description =
      " ผู้ที่มีภาวะ Burnout มักรู้สึกอ่อนเพลีย เหนื่อยล้า แม้ไม่ได้ใช้พลังงานทางกายมากนัก ขาดแรงจูงใจในการเริ่มต้นกิจกรรม รู้สึกหมดไฟ หมดแรงบันดาลใจ และไม่เห็นคุณค่าในสิ่งที่ทำ ส่งผลให้ประสิทธิภาพในการทำงานและความกระตือรือร้นลดลงอย่างชัดเจน";
  } else if (s <= 25) {
    level = "ระดับ 2 — การนอนหลับและการผ่อนคลาย";
    smell = "จันทน์เทศ";
    category = "Sleep and Relaxation";
    description =
      "ปัญหาด้านการนอนหลับเป็นอาการที่พบบ่อย เช่น นอนไม่หลับ หลับไม่สนิท หรือหลับมากเกินไปแต่ยังรู้สึกไม่สดชื่น ร่างกายไม่สามารถเข้าสู่ภาวะผ่อนคลายได้อย่างแท้จริง ทำให้การฟื้นฟูพลังงานทั้งทางกายและจิตใจไม่เพียงพอ";
  } else if (s <= 28) {
    level = "ระดับ 3 — อารมณ์และความแปรปรวนทางอารมณ์";
    smell = "พลู";
    category = "Mental Well-being";
    description =
      " บุคคลที่มีภาวะ Burnout มักมีอารมณ์แปรปรวน หงุดหงิดง่าย เศร้า เบื่อหน่าย รู้สึกสิ้นหวัง หรือเกิดภาวะเฉยชาต่อสิ่งรอบตัว อาจสูญเสียความสุขหรือความสนใจในกิจกรรมที่เคยชื่นชอบ";
  } else if (s <= 30) {
    level = "ระดับ 4 — อาการปวดศีรษะและวิงเวียน";
    smell = "มะแขว่น";
    category = "Headaches";
    description =
      "  อาการปวดศีรษะ โดยเฉพาะปวดศีรษะจากความเครียดหรือไมเกรน เป็นอาการที่พบได้บ่อย อันเนื่องมาจากความตึงเครียดที่สะสมทั้งทางร่างกายและจิตใจ";
  } else if (s <= 32) {
    level = "ระดับ 5 — การขาดความสมดุลและการเชื่อมโยงกับตนเอง";
    smell = "เทพทาโร";
    category = "Non-Grounding / Non-Balance";
    description =
      "  ภาวะ Burnout มักนำไปสู่การละเลยการดูแลตนเอง เช่น ไม่ออกกำลังกาย รับประทานอาหารไม่เป็นเวลา ไม่ใส่ใจสุขอนามัย หรือไม่ให้ความสำคัญกับการพักผ่อนและความต้องการพื้นฐานของร่างกาย ส่งผลให้เกิดความไม่สมดุลทั้งทางกายและใจ";
  } else if (s <= 34) {
    level = "ระดับ 6 — สมาธิและการจดจ่อ";
    smell = "Memories";
    category = "Focus and Concentration";
    description =
      "   ความสามารถในการคิด วิเคราะห์ และจดจ่อลดลง ผู้ที่มีภาวะ Burnout อาจหลงลืมง่าย ทำงานผิดพลาดบ่อย ตัดสินใจได้ยาก และรู้สึกว่าสมองทำงานช้าลงหรือไม่เฉียบคมเหมือนเดิม";
  } else if (s <= 36) {
    level = "ระดับ 7 — ความวิตกกังวลและอาการตื่นตระหนก";
    smell = "คลายจิตคลายใจ";
    category = "Anxiety and Panic";
    description =
      "    Burnout สามารถเชื่อมโยงกับความวิตกกังวลเรื้อรัง ความรู้สึกกดดันตลอดเวลา หรือแม้กระทั่งอาการแพนิก เช่น ใจสั่น หายใจไม่อิ่ม เหงื่อออก หรือรู้สึกควบคุมตนเองไม่ได้ในบางสถานการณ์";
  } else {
    level = "ระดับ 8 — คุณค่าในตนเอง ความรักตนเอง และความมั่นใจ";
    smell = "Geranium";
    category = "Self-esteem, Self-love and Confidence";
    description =
      " ภาวะ Burnout ส่งผลกระทบต่อภาพลักษณ์และคุณค่าในตนเอง ทำให้ความมั่นใจลดลง เกิดการตั้งคำถามกับความสามารถของตนเอง";
  }

  document.getElementById("score").innerHTML = `คะแนนรวม: <b>${s}</b>`;
  document.getElementById("level").innerHTML = level;
  document.getElementById(
    "category"
  ).innerHTML = `หมวดหมู่ที่ได้: <b>${category}</b>`;
  document.getElementById("description").innerHTML = description;
  document.getElementById("smell").innerHTML = `กลิ่นที่ได้: <b>${smell}</b>`;

  await fetch(SHEET_URL, {
    method: "POST",
    body: JSON.stringify({
      user_id: user.user_id,
      name: user.name,
      age: user.age,
      job: user.job,
      status: user.status,
      total_score: s,
      smell: smell,
      category: category,
    }),
  });

  localStorage.clear();

  const shareText = () => {
    const s = document.getElementById("score").textContent;
    const c = document.getElementById("category").textContent;
    return `ผลประเมินภาวะหมดไฟจากการทำงาน\n${s}\n${c}`;
  };
}
function shareFB() {
  const url =
    "https://www.facebook.com/sharer/sharer.php?u=" +
    encodeURIComponent(location.href) +
    "&quote=" +
    encodeURIComponent(shareText());
  window.open(url, "_blank");
}

function shareLine() {
  const url =
    "https://social-plugins.line.me/lineit/share?url=" +
    encodeURIComponent(location.href);
  window.open(url, "_blank");
}

function shareX() {
  const url =
    "https://twitter.com/intent/tweet?text=" + encodeURIComponent(shareText());
  window.open(url, "_blank");
}

function shareIG() {
  navigator.clipboard.writeText(shareText());
  alert("คัดลอกผลลัพธ์แล้ว! เปิด Instagram แล้ววางลง Story ได้เลย");
}
function go() {
  window.location.href = "survey.html";
}

fetch("inc/header.html")
  .then((res) => res.text())
  .then((html) => (document.getElementById("include-header").innerHTML = html));

fetch("inc/footer.html")
  .then((res) => res.text())
  .then((html) => (document.getElementById("include-footer").innerHTML = html));
