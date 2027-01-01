const test = require("node:test");
const assert = require("node:assert");
const O = require("../document.js");
const sample = { lastName: "Namunayev", firstName: "Namuna", jobs: [{ from: "2015", to: "2020", place: "Namuna tashkiloti" }] };

test("required names are validated", () => assert.deepStrictEqual(O.validate({}), ["lastName", "firstName"]));
test("end year before start year is rejected", () =>
  assert.deepStrictEqual(O.validate({ ...sample, jobs: [{ from: "2021", to: "2020", place: "x" }] }), ["jobs.0"]));
test("both scripts define the same labels", () =>
  assert.deepStrictEqual(Object.keys(O.LABELS.latin), Object.keys(O.LABELS.cyrillic)));
for (const script of ["latin", "cyrillic"]) test("builds a docx: " + script, async () => {
  const buffer = await O.toBuffer(O.build(sample, script));
  assert.strictEqual(buffer.subarray(0, 2).toString(), "PK");
});
