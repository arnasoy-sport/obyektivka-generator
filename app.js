"use strict";
const $ = (id) => document.getElementById(id);
const PERSONAL = [
  ["lastName", "Familiya *"], ["firstName", "Ism *"], ["middleName", "Otasining ismi"],
  ["positionSince", "Lavozimga tayinlangan sana"], ["position", "Ish joyi va lavozimi (to‘liq)"],
  ["birthDate", "Tug‘ilgan sana"], ["birthPlace", "Tug‘ilgan joyi"], ["nationality", "Millati"], ["party", "Partiyaviyligi"],
  ["education", "Ma’lumoti"], ["graduated", "Tamomlagan (yili, o‘quv yurti)"], ["speciality", "Mutaxassisligi"],
  ["degree", "Ilmiy darajasi"], ["academicTitle", "Ilmiy unvoni"], ["languages", "Chet tillari"],
  ["rank", "Harbiy (maxsus) unvoni"], ["awards", "Davlat mukofotlari"], ["elected", "Deputatligi yoki saylanadigan organ a’zoligi"]
];
const JOB = [["from", "Boshlangan yil"], ["to", "Tugagan yil (bo‘sh — hozirgacha)"], ["place", "Tashkilot va lavozim"]];
const RELATIVE = [["kin", "Qarindoshligi"], ["name", "F.I.Sh."], ["birth", "Tug‘ilgan yili va joyi"], ["work", "Ish joyi va lavozimi"], ["address", "Turar joyi"]];

function inputs(box, fields) {
  for (const [key, text] of fields) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    label.textContent = text;
    input.dataset.key = key;
    input.autocomplete = "off";
    if (key === "from" || key === "to") input.inputMode = "numeric";
    label.append(input);
    box.append(label);
  }
}
function addRow(box, fields) {
  const row = document.createElement("div");
  row.className = "row";
  inputs(row, fields);
  const remove = document.createElement("button");
  remove.type = "button";
  remove.textContent = "O‘chirish";
  remove.onclick = () => row.remove();
  row.append(remove);
  box.append(row);
}
const read = (box) => Object.fromEntries([...box.querySelectorAll("[data-key]")].map((i) => [i.dataset.key, i.value]));
const rows = (box) => [...box.children].map(read);

async function photo() {
  const file = $("photo").files[0];
  if (!file) return null;
  if (!["image/jpeg", "image/png"].includes(file.type)) throw new Error("Rasm JPG yoki PNG bo‘lishi kerak.");
  return { type: file.type === "image/png" ? "png" : "jpg", data: await file.arrayBuffer() };
}

inputs($("personal"), PERSONAL);
addRow($("jobs"), JOB);
addRow($("relatives"), RELATIVE);
$("addJob").onclick = () => addRow($("jobs"), JOB);
$("addRelative").onclick = () => addRow($("relatives"), RELATIVE);

$("form").onsubmit = async (event) => {
  event.preventDefault();
  const status = $("status");
  document.querySelectorAll("[aria-invalid]").forEach((i) => i.removeAttribute("aria-invalid"));
  const data = { ...read($("personal")), jobs: rows($("jobs")), relatives: rows($("relatives")) };
  const errors = Obyektivka.validate(data);
  if (errors.length) {
    const bad = errors.map((e) => e.startsWith("jobs.")
      ? $("jobs").children[Number(e.slice(5))].querySelector("[data-key=to]")
      : $("personal").querySelector(`[data-key=${e}]`));
    bad.forEach((i) => i.setAttribute("aria-invalid", "true"));
    bad[0].focus();
    status.textContent = "Belgilangan maydonlarni tekshiring.";
    return;
  }
  try {
    data.photo = await photo();
    const url = URL.createObjectURL(await Obyektivka.toBlob(Obyektivka.build(data, $("script").value)));
    const a = document.createElement("a");
    a.href = url;
    a.download = `Obyektivka ${data.lastName.trim()} ${data.firstName.trim()}.docx`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    status.textContent = "Fayl tayyor.";
  } catch (error) {
    status.textContent = "Fayl yaratilmadi: " + error.message;
  }
};
