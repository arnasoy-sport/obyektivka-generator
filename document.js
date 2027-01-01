// Builds the "Ma'lumotnoma" (obyektivka) Word document. Works in browsers and Node.js.
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./vendor/docx.js"));
  else root.Obyektivka = factory(root.docx);
})(typeof self !== "undefined" ? self : this, function (d) {
  "use strict";
  const LABELS = {
    latin: {
      title: "MA’LUMOTNOMA", since: "dan:", none: "yo‘q", now: "h.v.", y: "yy.", career: "MEHNAT FAOLIYATI",
      relTitle: "yaqin qarindoshlari haqida", relWord: "MA’LUMOT",
      birthDate: "Tug‘ilgan yili", birthPlace: "Tug‘ilgan joyi", nationality: "Millati", party: "Partiyaviyligi",
      education: "Ma’lumoti", graduated: "Tamomlagan", speciality: "Ma’lumoti bo‘yicha mutaxassisligi",
      degree: "Ilmiy darajasi", academicTitle: "Ilmiy unvoni", languages: "Qaysi chet tillarini biladi",
      rank: "Harbiy (maxsus) unvoni", awards: "Davlat mukofotlari bilan taqdirlanganmi (qanaqa)",
      elected: "Xalq deputatlari, respublika, viloyat, shahar va tuman Kengashi deputatimi yoki boshqa saylanadigan organlarning a’zosimi",
      cols: ["Qarindosh-ligi", "Familiyasi, ismi va otasining ismi", "Tug‘ilgan yili va joyi", "Ish joyi va lavozimi", "Turar joyi"]
    },
    cyrillic: {
      title: "МАЪЛУМОТНОМА", since: "дан:", none: "йўқ", now: "ҳ.в.", y: "йй.", career: "МЕҲНАТ ФАОЛИЯТИ",
      relTitle: "яқин қариндошлари ҳақида", relWord: "МАЪЛУМОТ",
      birthDate: "Туғилган йили", birthPlace: "Туғилган жойи", nationality: "Миллати", party: "Партиявийлиги",
      education: "Маълумоти", graduated: "Тамомлаган", speciality: "Маълумоти бўйича мутахассислиги",
      degree: "Илмий даражаси", academicTitle: "Илмий унвони", languages: "Қайси чет тилларини билади",
      rank: "Ҳарбий (махсус) унвони", awards: "Давлат мукофотлари билан тақдирланганми (қанақа)",
      elected: "Халқ депутатлари, республика, вилоят, шаҳар ва туман Кенгаши депутатими ёки бошқа сайланадиган органларнинг аъзосими",
      cols: ["Қариндош-лиги", "Фамилияси, исми ва отасининг исми", "Туғилган йили ва жойи", "Иш жойи ва лавозими", "Турар жойи"]
    }
  };
  const clean = (v) => String(v == null ? "" : v).trim();
  const fullName = (x) => [x.lastName, x.firstName, x.middleName].map(clean).filter(Boolean).join(" ");

  function validate(x) {
    const errors = [];
    if (!clean(x.lastName)) errors.push("lastName");
    if (!clean(x.firstName)) errors.push("firstName");
    (x.jobs || []).forEach((j, i) => {
      if (clean(j.from) && clean(j.to) && Number(j.from) > Number(j.to)) errors.push("jobs." + i);
    });
    return errors;
  }

  function build(x, script) {
    const L = LABELS[script] || LABELS.latin;
    const val = (v) => clean(v) || L.none;
    const run = (text, o) => new d.TextRun(Object.assign({ text, font: "Times New Roman", size: 24 }, o));
    const para = (children, o) => new d.Paragraph(Object.assign({ children: [].concat(children) }, o));
    const C = { alignment: d.AlignmentType.CENTER };
    const nil = { style: d.BorderStyle.NONE, size: 0, color: "FFFFFF" };
    const none = { top: nil, bottom: nil, left: nil, right: nil, insideHorizontal: nil, insideVertical: nil };
    const field = (k) => [para(run(L[k] + ":", { bold: true })), para(run(val(x[k])), { spacing: { after: 80 } })];
    const cell = (children, w, o) => new d.TableCell(Object.assign({ children, width: { size: w, type: d.WidthType.DXA } }, o));
    const table = (rows, widths, borders) => new d.Table({
      rows, columnWidths: widths, borders, layout: d.TableLayoutType.FIXED,
      width: { size: widths.reduce((a, b) => a + b, 0), type: d.WidthType.DXA }
    });
    const pair = (a, b) => new d.TableRow({ cantSplit: true, children: [cell(field(a), 4800), cell(field(b), 4800)] });

    const job = [];
    if (clean(x.positionSince)) job.push(para(run(clean(x.positionSince) + " " + L.since)));
    if (clean(x.position)) job.push(para(run(clean(x.position), { bold: true })));
    if (!job.length) job.push(para(run("")));
    const photo = x.photo
      ? para(new d.ImageRun({ type: x.photo.type, data: x.photo.data, transformation: { width: 113, height: 151 } }), { alignment: d.AlignmentType.RIGHT })
      : para(run(""));
    const jobs = (x.jobs || []).filter((j) => clean(j.place)).map((j) => para(
      run([clean(j.from), clean(j.to) || L.now].filter(Boolean).join("–") + (clean(j.to) ? " " + L.y : "") + " – " + clean(j.place)),
      { spacing: { after: 60 }, indent: { left: 1700, hanging: 1700 } }));

    const body = [
      para(run(L.title, { bold: true, size: 28 }), C),
      para(run(fullName(x), { bold: true, size: 28 }), Object.assign({ spacing: { after: 160 } }, C)),
      table([new d.TableRow({ children: [cell(job, 7600), cell([photo], 2000)] })], [7600, 2000], none),
      table([pair("birthDate", "birthPlace"), pair("nationality", "party"), pair("education", "graduated")], [4800, 4800], none),
      ...field("speciality"),
      table([pair("degree", "academicTitle"), pair("languages", "rank")], [4800, 4800], none),
      ...field("awards"), ...field("elected"),
      para(run(L.career, { bold: true }), Object.assign({ spacing: { before: 200, after: 120 }, keepNext: true }, C)),
      ...(jobs.length ? jobs : [para(run(L.none))])
    ];
    const rel = (x.relatives || []).filter((r) => clean(r.name));
    if (rel.length) {
      const W = [1300, 2200, 2000, 2200, 1900];
      const row = (cells, head) => new d.TableRow({ tableHeader: head, cantSplit: true, children: cells.map((t, i) =>
        cell([para(run(t, { bold: head, size: 22 }), C)], W[i], { verticalAlign: d.VerticalAlign.CENTER, margins: { left: 60, right: 60 } })) });
      body.push(
        para(run(fullName(x) + (script === "cyrillic" ? "нинг " : "ning ") + L.relTitle, { bold: true }), Object.assign({ pageBreakBefore: true }, C)),
        para(run(L.relWord, { bold: true }), Object.assign({ spacing: { after: 160 } }, C)),
        table([row(L.cols, true), ...rel.map((r) => row([r.kin, r.name, r.birth, r.work, r.address].map(clean), false))], W));
    }
    return new d.Document({
      creator: "obyektivka-generator", title: L.title,
      sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1400, right: 850 } } }, children: body }]
    });
  }
  return { build, validate, fullName, LABELS, toBlob: (doc) => d.Packer.toBlob(doc), toBuffer: (doc) => d.Packer.toBuffer(doc) };
});
