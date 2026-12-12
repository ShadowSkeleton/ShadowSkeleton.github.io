import { readFileSync, statSync } from "node:fs";
import { strict as assert } from "node:assert";

const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const data = name => JSON.parse(read("src/data/" + name + ".json"));
const { person, education, skills, certifications, featuredProject } = data("profile");
const html = read("dist/index.html");
const body = html.split("<main")[1].split("</main>")[0];
const text = body.replace(/<[^>]*>/g, " ").replaceAll("&amp;", "&").replaceAll("&#x27;", "'")
    .replaceAll("&quot;", '"').replace(/\s+/g, " ");
const includes = value => assert.ok(text.includes(value), "Missing in pre-rendered HTML: " + value);

assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
assert.equal((html.match(/<h2[ >]/g) || []).length, 8);
[person.name, person.headline, person.status, ...Object.values(skills).flat()].forEach(includes);
assert.ok(!text.includes(person.email), "Email should not be displayed in page text.");
assert.ok(body.includes('href="mailto:' + person.email + '"'));
assert.equal((body.match(/class="skill-item"/g) || []).length, Object.values(skills).flat().length);
for (const { school, degree, dates } of education) [school, degree, dates].forEach(includes);
for (const cert of certifications) [cert.name, cert.issuer].forEach(includes);
for (const job of data("experience")) {
    [job.organization, job.role, job.date, job.location, ...job.details].forEach(includes);
}
for (const item of [featuredProject, ...data("projects")]) {
    [item.title ?? item.name, item.role, ...item.details, ...item.tech].forEach(includes);
}
const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
assert.equal(schema["@type"], "Person");
assert.equal(schema.name, person.name);
assert.equal(schema.email, person.email);
assert.deepEqual(schema.knowsAbout, [...new Set(Object.values(skills).flat())]);
assert.equal(html.split('href="' + person.resumePdf + '" download').length - 1, 2);
assert.equal(read("dist/CNAME").trim(), new URL(person.links.website).hostname);
for (const [, href] of html.matchAll(/(?:src|href|poster)="([/#][^"]*)"/g)) {
    if (href.startsWith("#")) assert.ok(html.includes('id="' + href.slice(1) + '"'), href);
    else assert.ok(statSync(new URL("../dist" + href, import.meta.url)).size > 0, href);
}
console.log("Verified static resume content, Person data, anchors, downloads, assets and domain.");
