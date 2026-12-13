import { test } from "node:test";
import assert from "node:assert/strict";
import { validateEnquiry } from "../src/routes/contact.js";

const demo = { source: "respondralert-demo", companyName: "Bodija Estate", sector: "Estate", fullName: "Ada Obi", teamSize: "51 to 200" };

test("respondRalert demo: phone or email is enough", () => {
  const byPhone = validateEnquiry({ ...demo, phoneNumber: "0803 123 4567" });
  assert.equal(byPhone.error, undefined);
  assert.equal(byPhone.data.workEmail, undefined);
  assert.equal(byPhone.data.projectType, "respondRalert demo");
  assert.equal(byPhone.data.message, "Sector: Estate\nTeam size: 51 to 200");
  const byEmail = validateEnquiry({ ...demo, workEmail: "Ada@Example.com", message: "Two gates" });
  assert.equal(byEmail.data.workEmail, "ada@example.com");
  assert.match(byEmail.data.message, /Note: Two gates/);
});

test("respondRalert demo: required fields", () => {
  assert.match(validateEnquiry({ ...demo }).error, /phone number or an email/);
  assert.match(validateEnquiry({ ...demo, companyName: "", phoneNumber: "08031234567" }).error, /organisation/);
  assert.match(validateEnquiry({ ...demo, sector: "Bank", phoneNumber: "08031234567" }).error, /sector/);
  assert.match(validateEnquiry({ ...demo, teamSize: "", phoneNumber: "08031234567" }).error, /team size/);
  assert.match(validateEnquiry({ ...demo, phoneNumber: "123" }).error, /valid phone/);
  assert.match(validateEnquiry({ ...demo, workEmail: "nope" }).error, /valid email/);
});

test("Contact Us form unchanged: name, email and message required", () => {
  assert.match(validateEnquiry({ fullName: "A", message: "Hi" }).error, /name and email/);
  assert.equal(validateEnquiry({ fullName: "A", workEmail: "a@b.co", message: "Hi" }).error, undefined);
});
