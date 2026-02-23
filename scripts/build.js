var AdmZip = require('adm-zip');

// creating archives
var zip = new AdmZip();

zip.addLocalFolder("./META-INF/", "/META-INF/");
zip.addLocalFolder("./dist/servoy/svyturnstile/", "/dist/servoy/svyturnstile/");
zip.addLocalFolder("./turnstile/", "/turnstile/");

zip.writeZip("svyturnstile.zip");