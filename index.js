let patiens = [
   {
      stt: 1,
      name: "Lê Văn A",
      sđt: "0878767651",
      bloodPressure: 140,
      Evaluate: "Huyết áp cao"
   },
   {
      stt: 2,
      name: "Nguyễn Minh Đức",
      sđt: "0876790123",
      bloodPressure: 140,
      Evaluate: "Huyết áp ca0"
   },
   {
      stt: 3,
      name: "lưu Đức Anh",
      sđt: "0878597651",
      bloodPressure: 60,
      Evaluate: "Huyết áp thấp"
   },
   {
      stt: 4,
      name: "Hoàng Thái Tú",
      sđt: "0878467348",
      bloodPressure: 70,
      Evaluate: "Huyết áp thấp"
   },
   {
      stt: 5,
      name: "Trịnh Hoàng Văn",
      sđt: "0874681651",
      bloodPressure: 100,
      Evaluate: "Huyết áp cao"
   },
];

let showPatiens = document.getElementById("listPatient");
let namePatiens = document.getElementById("patientName");
let phonePatiens = document.getElementById("patientPhone");
let bloodPressurePatiens = document.getElementById("blood-pressure");


function renderAllPatiensList() {
   let showAll = patiens.map(p => {
      return `<tr id="patiensList">
                  <th>${p.stt}</th>
                  <th>${p.name}</th>
                  <th>${p.sđt}</th>
                  <th>${p.bloodPressure} (mmHg)</th>
                  <th>Đánh giá: ${p.Evaluate}</th>
               </tr>`
   }).join("");

   showPatiens.innerHTML = showAll;
}

renderAllPatiensList(patiens);

function creatNewPatiens(e) {
   e.preventDefault();

   let newName = namePatiens.value.trim();
   let newPhone = phonePatiens.value.trim();
   let bpRawValue = bloodPressurePatiens.value.trim();

   let newNameExits = patiens.some(p => p.name.toLowerCase() === newName.toLowerCase());
   if (newName === "") {
      alert(`Tên bệnh nhân Không được để trống`);
      return;
   }

   if (newNameExits) {
      alert(`Tên bệnh nhân bị trùng lặp: ${newName}`);
      return;
   }

   let newPhoneExits = patiens.some(p => p.sđt === newPhone);
   if (newNameExits) {
      alert(`Số điện thoại bệnh nhân bị trùng lặp ${newPhone}`);
      return;
   }

   if (newPhone === "") {
      alert("Số điện thoại bệnh nhân không được để trống");
      return;
   }

   let newBloodPressure = parseInt(bpRawValue);
   if (newBloodPressure === "") {
      alert("Huyết áp của bệnh nhân không được để trống");
      return;
   }

   if (isNaN(newBloodPressure) || newBloodPressure < 0) {
      alert("Huyết áp của bệnh nhân phải lớn hơn 0");
      return;
   }

   let newEvaluate = "";
   if (newBloodPressure >= 140) {
      newEvaluate = "Huyết áp cao";
   } else if (newBloodPressure >= 90 && newBloodPressure <= 139) {
      newEvaluate = "Huyết áp ổn định";
   } else {
      newEvaluate = "Huyết áp thấp";
   }

   let newStt = patiens.length > 0 ? patiens[patiens.length - 1].stt + 1 : 1;

   let newPatiens = {
      stt: newStt,
      name: newName,
      sđt: newPhone,
      bloodPressure: newBloodPressure,
      Evaluate: newEvaluate
   }

   patiens.push(newPatiens);
   renderAllPatiensList(patiens);

   namePatiens.value = "";
   phonePatiens.value = "";
   bloodPressurePatiens.value = "";

}